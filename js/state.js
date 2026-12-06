(function (CVApp) {
  'use strict';

  var saveTimer = null;

  function setSaveStatus(text, isSaving) {
    var el = document.getElementById('saveStatus');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-saving', Boolean(isSaving));
  }

  function normalizeResume(raw) {
    if (!raw || typeof raw !== 'object') return CVApp.createBlankResume('zh');
    var fallback = CVApp.createBlankResume(raw.settings && raw.settings.language === 'en' ? 'en' : 'zh');
    var resume = {
      id: typeof raw.id === 'string' && raw.id ? raw.id : CVApp.uid('res'),
      name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : fallback.name,
      updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : Date.now(),
      settings: Object.assign({}, fallback.settings, raw.settings || {}),
      basics: Object.assign({}, fallback.basics, raw.basics || {}),
      sections: Array.isArray(raw.sections) && raw.sections.length > 0 ? raw.sections : fallback.sections
    };

    var validTemplates = CVApp.TEMPLATES.map(function (t) { return t.id; });
    if (validTemplates.indexOf(resume.settings.template) === -1) {
      resume.settings.template = 'modern';
    }
    if (['zh', 'en'].indexOf(resume.settings.language) === -1) {
      resume.settings.language = 'zh';
    }
    if (['compact', 'standard', 'relaxed'].indexOf(resume.settings.density) === -1) {
      resume.settings.density = 'standard';
    }
    if (['sans', 'serif'].indexOf(resume.settings.fontStyle) === -1) {
      resume.settings.fontStyle = 'sans';
    }

    resume.sections = resume.sections.map(function (sec) {
      var copy = Object.assign({
        id: CVApp.uid('sec'),
        type: 'custom-text',
        visible: true,
        titleZh: '未命名板块',
        titleEn: 'UNTITLED'
      }, sec);
      if (copy.type === 'summary' || copy.type === 'custom-text') {
        copy.content = typeof copy.content === 'string' ? copy.content : '';
      } else {
        copy.items = Array.isArray(copy.items) ? copy.items.map(function (it) {
          return Object.assign({ id: CVApp.uid('itm') }, it || {});
        }) : [];
      }
      return copy;
    });

    return resume;
  }

  CVApp.loadStore = function () {
    try {
      var raw = window.localStorage.getItem(CVApp.STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.resumes) && parsed.resumes.length > 0) {
          var normalized = parsed.resumes.map(normalizeResume);
          var hasActive = normalized.some(function (r) { return r.id === parsed.activeResumeId; });
          CVApp.store = {
            activeResumeId: hasActive ? parsed.activeResumeId : normalized[0].id,
            resumes: normalized
          };
          return CVApp.store;
        }
      }
    } catch (err) {
      // Fallback safely if localStorage is unavailable or malformed
    }
    CVApp.store = CVApp.createDefaultStore();
    CVApp.saveStoreImmediate();
    return CVApp.store;
  };

  CVApp.saveStoreImmediate = function () {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    try {
      var active = CVApp.getActiveResume();
      if (active) active.updatedAt = Date.now();
      window.localStorage.setItem(CVApp.STORAGE_KEY, JSON.stringify(CVApp.store));
      setSaveStatus('已自动保存', false);
      return true;
    } catch (err) {
      setSaveStatus('本地存储空间不足', false);
      if (CVApp.showToast) {
        CVApp.showToast('自动保存失败：浏览器存储空间已满，请压缩照片或备份 JSON。', true);
      }
      return false;
    }
  };

  CVApp.saveStoreDebounced = function () {
    setSaveStatus('正在保存...', true);
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      CVApp.saveStoreImmediate();
    }, 220);
  };

  CVApp.getActiveResume = function () {
    if (!CVApp.store || !CVApp.store.resumes.length) {
      CVApp.loadStore();
    }
    var found = CVApp.store.resumes.find(function (r) {
      return r.id === CVApp.store.activeResumeId;
    });
    if (!found) {
      found = CVApp.store.resumes[0];
      CVApp.store.activeResumeId = found.id;
    }
    return found;
  };

  CVApp.getSectionById = function (sectionId) {
    var resume = CVApp.getActiveResume();
    return resume.sections.find(function (s) { return s.id === sectionId; }) || null;
  };

  CVApp.getSectionDisplayTitle = function (section, lang) {
    var language = lang || CVApp.getActiveResume().settings.language;
    if (language === 'en') {
      return section.titleEn || section.titleZh || 'SECTION';
    }
    return section.titleZh || section.titleEn || '板块';
  };

  /* Resume Operations */
  CVApp.setActiveResume = function (resumeId) {
    var exists = CVApp.store.resumes.some(function (r) { return r.id === resumeId; });
    if (!exists) return;
    CVApp.store.activeResumeId = resumeId;
    CVApp.saveStoreImmediate();
  };

  CVApp.addNewResume = function (lang, name) {
    var resume = CVApp.createBlankResume(lang, name);
    CVApp.store.resumes.unshift(resume);
    CVApp.store.activeResumeId = resume.id;
    CVApp.saveStoreImmediate();
    return resume;
  };

  CVApp.duplicateActiveResume = function () {
    var current = CVApp.getActiveResume();
    var copy = CVApp.deepClone(current);
    copy.id = CVApp.uid('res');
    copy.name = current.name + ' (副本)';
    copy.updatedAt = Date.now();
    CVApp.store.resumes.unshift(copy);
    CVApp.store.activeResumeId = copy.id;
    CVApp.saveStoreImmediate();
    return copy;
  };

  CVApp.renameActiveResume = function (newName) {
    var clean = (newName || '').trim();
    if (!clean) return false;
    var current = CVApp.getActiveResume();
    current.name = clean;
    CVApp.saveStoreImmediate();
    return true;
  };

  CVApp.deleteActiveResume = function () {
    if (CVApp.store.resumes.length <= 1) {
      return false;
    }
    var activeId = CVApp.store.activeResumeId;
    CVApp.store.resumes = CVApp.store.resumes.filter(function (r) { return r.id !== activeId; });
    CVApp.store.activeResumeId = CVApp.store.resumes[0].id;
    CVApp.saveStoreImmediate();
    return true;
  };

  CVApp.resetToDefaultSamples = function () {
    CVApp.store = CVApp.createDefaultStore();
    CVApp.saveStoreImmediate();
  };

  CVApp.exportActiveResumeJson = function () {
    var resume = CVApp.getActiveResume();
    var payload = {
      schema: 'minimal-cv-studio-v1',
      exportedAt: new Date().toISOString(),
      resume: resume
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var safeName = (resume.basics.name || resume.name || 'resume').replace(/[\\/:*?"<>|]/g, '_');
    a.href = url;
    a.download = safeName + '_CV_backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };

  CVApp.importResumeFromJson = function (parsed) {
    var candidate = null;
    if (parsed && parsed.resume && typeof parsed.resume === 'object') {
      candidate = parsed.resume;
    } else if (parsed && parsed.basics && Array.isArray(parsed.sections)) {
      candidate = parsed;
    } else {
      throw new Error('JSON 文件格式不正确，未找到有效的简历结构。');
    }
    var normalized = normalizeResume(candidate);
    normalized.id = CVApp.uid('res');
    normalized.updatedAt = Date.now();
    CVApp.store.resumes.unshift(normalized);
    CVApp.store.activeResumeId = normalized.id;
    CVApp.saveStoreImmediate();
    return normalized;
  };

  /* Settings & Basics */
  CVApp.updateSetting = function (key, value) {
    var resume = CVApp.getActiveResume();
    resume.settings[key] = value;
    CVApp.saveStoreImmediate();
  };

  CVApp.updateBasicField = function (field, value) {
    var resume = CVApp.getActiveResume();
    resume.basics[field] = value;
    CVApp.saveStoreDebounced();
  };

  /* Section Operations */
  CVApp.updateSectionTitle = function (sectionId, value) {
    var resume = CVApp.getActiveResume();
    var sec = CVApp.getSectionById(sectionId);
    if (!sec) return;
    if (resume.settings.language === 'en') {
      sec.titleEn = value;
    } else {
      sec.titleZh = value;
    }
    CVApp.saveStoreDebounced();
  };

  CVApp.updateSectionContent = function (sectionId, value) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec) return;
    sec.content = value;
    CVApp.saveStoreDebounced();
  };

  CVApp.toggleSectionVisible = function (sectionId) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec) return;
    sec.visible = !sec.visible;
    CVApp.saveStoreImmediate();
  };

  CVApp.moveSection = function (sectionId, delta) {
    var resume = CVApp.getActiveResume();
    var idx = resume.sections.findIndex(function (s) { return s.id === sectionId; });
    if (idx === -1) return false;
    var nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= resume.sections.length) return false;
    var temp = resume.sections[idx];
    resume.sections[idx] = resume.sections[nextIdx];
    resume.sections[nextIdx] = temp;
    CVApp.saveStoreImmediate();
    return true;
  };

  CVApp.addCustomSection = function (kind, title) {
    var resume = CVApp.getActiveResume();
    var sec = CVApp.createCustomSection(kind, title);
    resume.sections.push(sec);
    CVApp.saveStoreImmediate();
    return sec;
  };

  CVApp.deleteSection = function (sectionId) {
    var resume = CVApp.getActiveResume();
    var sec = CVApp.getSectionById(sectionId);
    if (!sec || !sec.isCustom) return false;
    resume.sections = resume.sections.filter(function (s) { return s.id !== sectionId; });
    CVApp.saveStoreImmediate();
    return true;
  };

  /* Section Item Operations */
  CVApp.addSectionItem = function (sectionId) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec || !Array.isArray(sec.items)) return null;
    var item = CVApp.createEmptyItem(sec.type);
    sec.items.push(item);
    CVApp.saveStoreImmediate();
    return item;
  };

  CVApp.updateSectionItemField = function (sectionId, itemId, field, value) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec || !Array.isArray(sec.items)) return;
    var item = sec.items.find(function (it) { return it.id === itemId; });
    if (!item) return;
    item[field] = value;
    CVApp.saveStoreDebounced();
  };

  CVApp.moveSectionItem = function (sectionId, itemId, delta) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec || !Array.isArray(sec.items)) return false;
    var idx = sec.items.findIndex(function (it) { return it.id === itemId; });
    if (idx === -1) return false;
    var nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= sec.items.length) return false;
    var temp = sec.items[idx];
    sec.items[idx] = sec.items[nextIdx];
    sec.items[nextIdx] = temp;
    CVApp.saveStoreImmediate();
    return true;
  };

  CVApp.deleteSectionItem = function (sectionId, itemId) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec || !Array.isArray(sec.items)) return false;
    sec.items = sec.items.filter(function (it) { return it.id !== itemId; });
    CVApp.saveStoreImmediate();
    return true;
  };
})(window.CVApp = window.CVApp || {});
