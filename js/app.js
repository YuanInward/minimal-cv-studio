(function (CVApp) {
  'use strict';

  var zoomMode = 'fit'; /* 'fit' | 'manual' */
  var manualScale = 0.85;

  /* =========================================================
     Toast & Modal Helpers
     ========================================================= */

  CVApp.showToast = function (message, isError) {
    var container = document.getElementById('toastContainer');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast' + (isError ? ' is-error' : '');
    el.textContent = message;
    container.appendChild(el);
    window.requestAnimationFrame(function () {
      el.classList.add('is-visible');
    });
    setTimeout(function () {
      el.classList.remove('is-visible');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, 2600);
  };

  function closeModal() {
    var backdrop = document.getElementById('modalBackdrop');
    if (backdrop) backdrop.classList.add('hidden');
  }

  function openModal(title, bodyHtml, footerButtons) {
    var backdrop = document.getElementById('modalBackdrop');
    var titleEl = document.getElementById('modalTitle');
    var bodyEl = document.getElementById('modalBody');
    var footerEl = document.getElementById('modalFooter');
    if (!backdrop || !titleEl || !bodyEl || !footerEl) return;

    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    footerEl.innerHTML = '';

    footerButtons.forEach(function (btnCfg) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = btnCfg.className || 'btn-secondary';
      btn.textContent = btnCfg.label;
      btn.addEventListener('click', function () {
        if (btnCfg.onClick) {
          var keepOpen = btnCfg.onClick() === false;
          if (!keepOpen) closeModal();
        } else {
          closeModal();
        }
      });
      footerEl.appendChild(btn);
    });

    backdrop.classList.remove('hidden');
  }

  CVApp.openConfirmModal = function (title, message, confirmLabel, isDanger, onConfirm) {
    openModal(
      title,
      '<p style="margin:0;line-height:1.6;color:#334155">' + CVApp.escapeHtml(message) + '</p>',
      [
        { label: '取消', className: 'btn-secondary' },
        {
          label: confirmLabel || '确认',
          className: isDanger ? 'btn-danger' : 'btn-primary',
          onClick: onConfirm
        }
      ]
    );
  };

  CVApp.openAddCustomSectionModal = function () {
    var selectedKind = 'custom-entries';
    var bodyHtml =
      '<div class="form-field">' +
        '<span class="form-label">板块名称</span>' +
        '<input id="customSecTitleInput" class="form-input" type="text" placeholder="如：科研经历 / 校园社团 / 论文发表 / 自我评价" />' +
      '</div>' +
      '<div class="form-field">' +
        '<span class="form-label">内容排版形式</span>' +
        '<div class="modal-option-grid">' +
          '<div class="modal-radio-card is-selected" data-kind="custom-entries">' +
            '<strong>经历条目列表</strong>' +
            '<span>含标题、角色、时间与分点描述，适合科研/校园/开源经历</span>' +
          '</div>' +
          '<div class="modal-radio-card" data-kind="custom-text">' +
            '<strong>自由文本 / 要点</strong>' +
            '<span>单段文字或多行圆点列表，适合附加信息/兴趣爱好/论文清单</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    openModal('新增自定义板块', bodyHtml, [
      { label: '取消', className: 'btn-secondary' },
      {
        label: '添加板块',
        className: 'btn-primary',
        onClick: function () {
          var input = document.getElementById('customSecTitleInput');
          var title = input ? input.value.trim() : '';
          if (!title) {
            CVApp.showToast('请输入自定义板块名称', true);
            if (input) input.focus();
            return false;
          }
          var sec = CVApp.addCustomSection(selectedKind, title);
          CVApp.expandSectionAndItem(sec.id, sec.items && sec.items[0] ? sec.items[0].id : null);
          CVApp.renderEditor();
          CVApp.renderPreview();
          CVApp.showToast('已新增板块「' + title + '」');
          var scroll = document.getElementById('editorContainer');
          if (scroll) {
            setTimeout(function () { scroll.scrollTop = scroll.scrollHeight; }, 30);
          }
        }
      }
    ]);

    var cards = document.querySelectorAll('.modal-radio-card');
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectedKind = card.getAttribute('data-kind');
        cards.forEach(function (c) { c.classList.toggle('is-selected', c === card); });
      });
    });

    var inputEl = document.getElementById('customSecTitleInput');
    if (inputEl) setTimeout(function () { inputEl.focus(); }, 30);
  };

  function openNewResumeModal() {
    var selectedLang = 'zh';
    var bodyHtml =
      '<div class="form-field">' +
        '<span class="form-label">简历版本名称（仅用于列表管理，不会打印在简历上）</span>' +
        '<input id="newResumeNameInput" class="form-input" type="text" placeholder="如：前端开发岗 - 2026 校招" />' +
      '</div>' +
      '<div class="form-field">' +
        '<span class="form-label">初始简历语言</span>' +
        '<div class="modal-option-grid">' +
          '<div class="modal-radio-card is-selected" data-new-lang="zh">' +
            '<strong>中文简历</strong>' +
            '<span>默认中文板块标题与中文提示</span>' +
          '</div>' +
          '<div class="modal-radio-card" data-new-lang="en">' +
            '<strong>English CV</strong>' +
            '<span>ATS 标准英文板块标题</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    openModal('新建空白简历', bodyHtml, [
      { label: '取消', className: 'btn-secondary' },
      {
        label: '立即创建',
        className: 'btn-primary',
        onClick: function () {
          var input = document.getElementById('newResumeNameInput');
          var name = input ? input.value.trim() : '';
          var created = CVApp.addNewResume(selectedLang, name);
          CVApp.expandSectionAndItem('__basics__', created.sections[1] && created.sections[1].items[0] ? created.sections[1].items[0].id : null);
          refreshAll();
          CVApp.showToast('已创建新简历「' + created.name + '」');
        }
      }
    ]);

    var cards = document.querySelectorAll('[data-new-lang]');
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectedLang = card.getAttribute('data-new-lang');
        cards.forEach(function (c) { c.classList.toggle('is-selected', c === card); });
      });
    });

    var inputEl = document.getElementById('newResumeNameInput');
    if (inputEl) setTimeout(function () { inputEl.focus(); }, 30);
  }

  function openRenameResumeModal() {
    var current = CVApp.getActiveResume();
    var bodyHtml =
      '<div class="form-field">' +
        '<span class="form-label">简历名称</span>' +
        '<input id="renameResumeInput" class="form-input" type="text" value="' + CVApp.escapeHtml(current.name) + '" />' +
      '</div>';

    openModal('重命名简历', bodyHtml, [
      { label: '取消', className: 'btn-secondary' },
      {
        label: '保存名称',
        className: 'btn-primary',
        onClick: function () {
          var input = document.getElementById('renameResumeInput');
          var nextName = input ? input.value.trim() : '';
          if (!nextName) {
            CVApp.showToast('名称不能为空', true);
            return false;
          }
          CVApp.renameActiveResume(nextName);
          CVApp.syncToolbarUI();
          CVApp.showToast('已重命名');
        }
      }
    ]);

    var inputEl = document.getElementById('renameResumeInput');
    if (inputEl) {
      setTimeout(function () {
        inputEl.focus();
        inputEl.select();
      }, 30);
    }
  }

  function triggerNativePrint() {
    var resume = CVApp.getActiveResume();
    var prevTitle = document.title;
    var safeTitle = (resume.basics.name || resume.name || 'CV').trim();
    document.title = safeTitle + ' - CV';
    window.print();
    setTimeout(function () {
      document.title = prevTitle;
    }, 600);
  }

  function handleExportPdfClick() {
    var hideTip = false;
    try {
      hideTip = window.localStorage.getItem(CVApp.PRINT_TIP_KEY) === '1';
    } catch (e) {
      hideTip = false;
    }

    if (hideTip) {
      triggerNativePrint();
      return;
    }

    var bodyHtml =
      '<p style="margin:0;color:#475569;line-height:1.55">即将调用浏览器原生矢量打印引擎生成<strong>文字可选中、100% 兼容 ATS 解析</strong>的高清 PDF。请在打印窗口核对以下 3 项设置：</p>' +
      '<ol class="print-tips-list">' +
        '<li><strong>目标打印机</strong>：选择「另存为 PDF / Save as PDF」</li>' +
        '<li><strong>纸张尺寸</strong>：确认选择 <strong>A4</strong>，边距保持「默认」</li>' +
        '<li><strong>更多设置</strong>：<strong>取消勾选</strong>「页眉和页脚」，<strong>勾选</strong>「背景图形」（确保浅灰通栏与主题色完整保留）</li>' +
      '</ol>' +
      '<label class="print-tips-check"><input type="checkbox" id="chkHidePrintTip" /> 下次导出直接打开打印，不再提示</label>';

    openModal('导出高清矢量 PDF 提示', bodyHtml, [
      { label: '取消', className: 'btn-secondary' },
      {
        label: '立即导出 PDF',
        className: 'btn-primary',
        onClick: function () {
          var chk = document.getElementById('chkHidePrintTip');
          if (chk && chk.checked) {
            try { window.localStorage.setItem(CVApp.PRINT_TIP_KEY, '1'); } catch (e) {}
          }
          setTimeout(triggerNativePrint, 120);
        }
      }
    ]);
  }

  /* =========================================================
     Preview Zoom & Auto-Fit Engine
     ========================================================= */

  CVApp.updatePreviewScale = function () {
    var stage = document.getElementById('previewStage');
    var outer = document.getElementById('cvScaleOuter');
    var wrapper = document.getElementById('cvScaleWrapper');
    var sheet = document.getElementById('cvSheet');
    var ruler = document.getElementById('mmRuler');
    var zoomLabel = document.getElementById('btnZoomFit');
    if (!stage || !outer || !wrapper || !sheet || !ruler) return;

    var sheetWidthPx = ruler.offsetWidth || 793.7;
    var sheetHeightPx = Math.max(sheet.scrollHeight, ruler.offsetHeight || 1122.5);
    var availW = Math.max(320, stage.clientWidth - 48);

    var scale = manualScale;
    if (zoomMode === 'fit') {
      scale = Math.min(1, availW / sheetWidthPx);
      scale = Math.max(0.45, Math.round(scale * 100) / 100);
    }

    wrapper.style.transform = 'scale(' + scale + ')';
    outer.style.width = Math.round(sheetWidthPx * scale) + 'px';
    outer.style.height = Math.round(sheetHeightPx * scale) + 'px';

    if (zoomLabel) {
      zoomLabel.textContent = zoomMode === 'fit'
        ? '自适应 ' + Math.round(scale * 100) + '%'
        : Math.round(scale * 100) + '%';
    }
  };

  /* =========================================================
     Toolbar Rendering & Sync
     ========================================================= */

  function buildStaticToolbarItems() {
    var tplContainer = document.getElementById('templateSwitcher');
    if (tplContainer) {
      tplContainer.innerHTML = CVApp.TEMPLATES.map(function (t) {
        return (
          '<button type="button" class="tpl-card-btn" data-template="' + t.id + '" role="radio" aria-checked="false">' +
            '<span class="tpl-mini ' + t.miniClass + '" aria-hidden="true">' + t.miniHtml + '</span>' +
            '<span class="tpl-card-label">' +
              '<span class="tpl-card-name">' + t.name + '</span>' +
              '<span class="tpl-card-sub">' + t.sub + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');
    }

    var colorContainer = document.getElementById('colorSwatches');
    if (colorContainer) {
      colorContainer.innerHTML = CVApp.ACCENT_COLORS.map(function (c) {
        return (
          '<button type="button" class="swatch-btn" data-color="' + c.value + '" style="background:' + c.value + '" title="' + c.name + '" aria-label="' + c.name + '" role="radio" aria-checked="false"></button>'
        );
      }).join('');
    }
  }

  CVApp.syncToolbarUI = function () {
    var resume = CVApp.getActiveResume();
    var s = resume.settings;

    /* Resume Selector */
    var select = document.getElementById('resumeSelect');
    if (select) {
      select.innerHTML = CVApp.store.resumes.map(function (r) {
        return '<option value="' + CVApp.escapeHtml(r.id) + '"' + (r.id === resume.id ? ' selected' : '') + '>' + CVApp.escapeHtml(r.name) + '</option>';
      }).join('');
    }

    var delBtn = document.getElementById('btnDeleteResume');
    if (delBtn) {
      delBtn.disabled = CVApp.store.resumes.length <= 1;
    }

    /* Templates */
    document.querySelectorAll('.tpl-card-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-template') === s.template;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });

    /* Language */
    document.querySelectorAll('#langSwitcher .seg-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === s.language);
    });

    /* Colors */
    document.querySelectorAll('.swatch-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-color').toLowerCase() === (s.accentColor || '').toLowerCase();
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });

    /* Density */
    document.querySelectorAll('#densitySwitcher .seg-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-density') === s.density);
    });

    /* Font */
    document.querySelectorAll('#fontSwitcher .seg-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-font') === s.fontStyle);
    });
  };

  function refreshAll() {
    CVApp.syncToolbarUI();
    CVApp.renderEditor();
    CVApp.renderPreview();
  }

  /* =========================================================
     Event Binding & Initialization
     ========================================================= */

  function bindGlobalEvents() {
    /* Resume Manager */
    var resumeSelect = document.getElementById('resumeSelect');
    if (resumeSelect) {
      resumeSelect.addEventListener('change', function () {
        CVApp.setActiveResume(resumeSelect.value);
        refreshAll();
      });
    }

    document.getElementById('btnNewResume').addEventListener('click', openNewResumeModal);

    document.getElementById('btnDuplicateResume').addEventListener('click', function () {
      var copy = CVApp.duplicateActiveResume();
      refreshAll();
      CVApp.showToast('已复制为「' + copy.name + '」');
    });

    document.getElementById('btnRenameResume').addEventListener('click', openRenameResumeModal);

    document.getElementById('btnDeleteResume').addEventListener('click', function () {
      if (CVApp.store.resumes.length <= 1) {
        CVApp.showToast('至少需要保留一份简历', true);
        return;
      }
      var current = CVApp.getActiveResume();
      CVApp.openConfirmModal(
        '删除当前简历',
        '确定要删除「' + current.name + '」吗？建议删除前先点击右上角「备份」保存 JSON 文件。',
        '确认删除',
        true,
        function () {
          CVApp.deleteActiveResume();
          refreshAll();
          CVApp.showToast('已删除简历');
        }
      );
    });

    document.getElementById('btnResetSamples').addEventListener('click', function () {
      CVApp.openConfirmModal(
        '重置默认示例',
        '确定要重置为初始的「中文示例简历」和「English CV Sample」吗？当前本地保存的修改将会被覆盖。',
        '确认重置',
        true,
        function () {
          CVApp.resetToDefaultSamples();
          refreshAll();
          CVApp.showToast('已恢复默认中/英示例简历');
        }
      );
    });

    /* JSON Import / Export */
    var importInput = document.getElementById('jsonImportInput');
    document.getElementById('btnImportJson').addEventListener('click', function () {
      if (importInput) importInput.click();
    });

    importInput.addEventListener('change', function () {
      var file = importInput.files && importInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          var imported = CVApp.importResumeFromJson(parsed);
          refreshAll();
          CVApp.showToast('已成功导入简历「' + imported.name + '」');
        } catch (err) {
          CVApp.showToast(err.message || '导入失败：无效的 JSON 文件', true);
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });

    document.getElementById('btnExportJson').addEventListener('click', function () {
      CVApp.exportActiveResumeJson();
      CVApp.showToast('已导出 JSON 备份文件');
    });

    /* PDF Export */
    document.getElementById('btnExportPdf').addEventListener('click', handleExportPdfClick);

    /* Template Switcher */
    document.getElementById('templateSwitcher').addEventListener('click', function (e) {
      var btn = e.target.closest('.tpl-card-btn');
      if (!btn) return;
      CVApp.updateSetting('template', btn.getAttribute('data-template'));
      CVApp.syncToolbarUI();
      CVApp.renderPreview();
    });

    /* Language Switcher */
    document.getElementById('langSwitcher').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      CVApp.updateSetting('language', lang);
      CVApp.syncToolbarUI();
      CVApp.renderEditor();
      CVApp.renderPreview();
      CVApp.showToast(lang === 'en' ? '简历板块标题已切换为英文' : '简历板块标题已切换为中文');
    });

    /* Accent Colors */
    document.getElementById('colorSwatches').addEventListener('click', function (e) {
      var btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      CVApp.updateSetting('accentColor', btn.getAttribute('data-color'));
      CVApp.syncToolbarUI();
      CVApp.renderPreview();
    });

    /* Density */
    document.getElementById('densitySwitcher').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      CVApp.updateSetting('density', btn.getAttribute('data-density'));
      CVApp.syncToolbarUI();
      CVApp.renderPreview();
    });

    /* Font */
    document.getElementById('fontSwitcher').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      CVApp.updateSetting('fontStyle', btn.getAttribute('data-font'));
      CVApp.syncToolbarUI();
      CVApp.renderPreview();
    });

    /* Zoom Controls */
    document.getElementById('btnZoomOut').addEventListener('click', function () {
      if (zoomMode === 'fit') {
        var ruler = document.getElementById('mmRuler');
        var stage = document.getElementById('previewStage');
        manualScale = Math.min(1, (stage.clientWidth - 48) / (ruler.offsetWidth || 793.7));
      }
      zoomMode = 'manual';
      manualScale = Math.max(0.5, Math.round((manualScale - 0.1) * 100) / 100);
      CVApp.updatePreviewScale();
    });

    document.getElementById('btnZoomIn').addEventListener('click', function () {
      if (zoomMode === 'fit') {
        var ruler = document.getElementById('mmRuler');
        var stage = document.getElementById('previewStage');
        manualScale = Math.min(1, (stage.clientWidth - 48) / (ruler.offsetWidth || 793.7));
      }
      zoomMode = 'manual';
      manualScale = Math.min(1.3, Math.round((manualScale + 0.1) * 100) / 100);
      CVApp.updatePreviewScale();
    });

    document.getElementById('btnZoomFit').addEventListener('click', function () {
      zoomMode = 'fit';
      CVApp.updatePreviewScale();
    });

    /* Modal Backdrop Close */
    document.getElementById('btnModalClose').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', function (e) {
      if (e.target.id === 'modalBackdrop') closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    /* Window Resize */
    window.addEventListener('resize', function () {
      if (zoomMode === 'fit') {
        CVApp.updatePreviewScale();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    CVApp.loadStore();
    buildStaticToolbarItems();
    CVApp.initEditorEvents();
    bindGlobalEvents();
    refreshAll();
  });
})(window.CVApp = window.CVApp || {});
