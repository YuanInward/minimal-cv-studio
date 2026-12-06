(function (CVApp) {
  'use strict';

  var ICONS = {
    phone: '<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    email: '<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    location: '<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    website: '<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    extra: '<svg class="cv-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  CVApp.escapeHtml = function (str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  CVApp.formatInlineRichText = function (str) {
    var escaped = CVApp.escapeHtml(str);
    return escaped.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  };

  CVApp.parseBullets = function (text) {
    if (!text || !text.trim()) return [];
    return text
      .split(/\r?\n/)
      .map(function (line) {
        return line.trim().replace(/^[•·▪\-*]\s+/, '').trim();
      })
      .filter(Boolean)
      .map(function (line) {
        return CVApp.formatInlineRichText(line);
      });
  };

  CVApp.hexToRgba = function (hex, alpha) {
    var clean = (hex || '#1E3A8A').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var r = parseInt(clean.slice(0, 2), 16);
    var g = parseInt(clean.slice(2, 4), 16);
    var b = parseInt(clean.slice(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      return 'rgba(30, 58, 138, ' + alpha + ')';
    }
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  };

  function renderContactsHtml(basics) {
    var items = [];
    if (basics.phone && basics.phone.trim()) {
      items.push({ icon: ICONS.phone, text: basics.phone.trim() });
    }
    if (basics.email && basics.email.trim()) {
      items.push({ icon: ICONS.email, text: basics.email.trim() });
    }
    if (basics.location && basics.location.trim()) {
      items.push({ icon: ICONS.location, text: basics.location.trim() });
    }
    if (basics.website && basics.website.trim()) {
      items.push({ icon: ICONS.website, text: basics.website.trim() });
    }
    if (basics.extra && basics.extra.trim()) {
      items.push({ icon: ICONS.extra, text: basics.extra.trim() });
    }
    if (!items.length) return '';

    return '<div class="cv-contacts">' + items.map(function (it, idx) {
      var sep = idx > 0 ? '<span class="cv-contact-sep" aria-hidden="true">|</span>' : '';
      return sep + '<span class="cv-contact-item">' + it.icon + '<span>' + CVApp.escapeHtml(it.text) + '</span></span>';
    }).join('') + '</div>';
  }

  function renderAvatarHtml(resume) {
    if (!resume.settings.showAvatar || !resume.basics.avatar) return '';
    return '<div class="cv-avatar-box"><img src="' + resume.basics.avatar + '" alt="ID Photo" /></div>';
  }

  function renderHeaderHtml(resume) {
    var b = resume.basics;
    var tpl = resume.settings.template;
    var hasAvatar = Boolean(resume.settings.showAvatar && b.avatar);
    var avatarHtml = renderAvatarHtml(resume);
    var nameHtml = '<h1 class="cv-name">' + CVApp.escapeHtml(b.name || (resume.settings.language === 'en' ? 'Your Name' : '你的姓名')) + '</h1>';
    var roleHtml = b.title && b.title.trim() ? '<div class="cv-role">' + CVApp.escapeHtml(b.title.trim()) + '</div>' : '';
    var contactsHtml = renderContactsHtml(b);

    if (tpl === 'editorial') {
      return (
        '<header class="cv-header' + (hasAvatar ? ' has-avatar' : '') + '">' +
          '<div class="cv-header-left">' + nameHtml + roleHtml + '</div>' +
          '<div class="cv-header-right">' + contactsHtml + avatarHtml + '</div>' +
        '</header>'
      );
    }

    if (tpl === 'classic') {
      return (
        '<header class="cv-header' + (hasAvatar ? ' has-avatar' : '') + '">' +
          nameHtml + roleHtml + contactsHtml + avatarHtml +
        '</header>'
      );
    }

    if (tpl === 'modern') {
      return (
        '<header class="cv-header' + (hasAvatar ? ' has-avatar' : '') + '">' +
          '<div class="cv-header-main">' +
            '<div class="cv-name-row">' + nameHtml + roleHtml + '</div>' +
            contactsHtml +
          '</div>' +
          avatarHtml +
        '</header>'
      );
    }

    /* ribbon & accent */
    return (
      '<header class="cv-header' + (hasAvatar ? ' has-avatar' : '') + '">' +
        '<div class="cv-header-main">' +
          nameHtml + roleHtml + contactsHtml +
        '</div>' +
        avatarHtml +
      '</header>'
    );
  }

  function renderBulletsHtml(text) {
    var bullets = CVApp.parseBullets(text);
    if (!bullets.length) return '';
    return '<ul class="cv-bullets">' + bullets.map(function (b) {
      return '<li class="cv-bullet-item">' + b + '</li>';
    }).join('') + '</ul>';
  }

  function renderSectionBody(sec, lang) {
    var colon = lang === 'en' ? ': ' : '：';

    if (sec.type === 'summary') {
      if (!sec.content || !sec.content.trim()) return '';
      var lines = sec.content.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      return lines.map(function (line) {
        return '<p class="cv-summary-text">' + CVApp.formatInlineRichText(line) + '</p>';
      }).join('');
    }

    if (sec.type === 'custom-text') {
      if (!sec.content || !sec.content.trim()) return '';
      var rawLines = sec.content.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      if (rawLines.length > 1) {
        return renderBulletsHtml(sec.content);
      }
      return '<p class="cv-summary-text">' + CVApp.formatInlineRichText(rawLines[0]) + '</p>';
    }

    if (sec.type === 'education') {
      var eduItems = (sec.items || []).filter(function (it) {
        return (it.school || it.degree || it.date || it.gpa || it.highlights || '').trim();
      });
      if (!eduItems.length) return '';
      return '<div class="cv-entries">' + eduItems.map(function (it) {
        var subLeft = [it.degree, it.gpa].map(function (v) { return (v || '').trim(); }).filter(Boolean).join(' · ');
        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-row">' +
              '<span class="cv-entry-primary">' + CVApp.escapeHtml(it.school || '') + '</span>' +
              '<span class="cv-entry-date">' + CVApp.escapeHtml(it.date || '') + '</span>' +
            '</div>' +
            ((subLeft || (it.location && it.location.trim()))
              ? '<div class="cv-entry-subrow">' +
                  '<span class="cv-entry-subtitle">' + CVApp.escapeHtml(subLeft) + '</span>' +
                  '<span class="cv-entry-meta">' + CVApp.escapeHtml(it.location || '') + '</span>' +
                '</div>'
              : '') +
            renderBulletsHtml(it.highlights) +
          '</div>'
        );
      }).join('') + '</div>';
    }

    if (sec.type === 'experience') {
      var expItems = (sec.items || []).filter(function (it) {
        return (it.company || it.role || it.date || it.highlights || '').trim();
      });
      if (!expItems.length) return '';
      return '<div class="cv-entries">' + expItems.map(function (it) {
        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-row">' +
              '<span class="cv-entry-primary">' + CVApp.escapeHtml(it.company || '') + '</span>' +
              '<span class="cv-entry-date">' + CVApp.escapeHtml(it.date || '') + '</span>' +
            '</div>' +
            (((it.role && it.role.trim()) || (it.location && it.location.trim()))
              ? '<div class="cv-entry-subrow">' +
                  '<span class="cv-entry-subtitle">' + CVApp.escapeHtml(it.role || '') + '</span>' +
                  '<span class="cv-entry-meta">' + CVApp.escapeHtml(it.location || '') + '</span>' +
                '</div>'
              : '') +
            renderBulletsHtml(it.highlights) +
          '</div>'
        );
      }).join('') + '</div>';
    }

    if (sec.type === 'projects') {
      var prjItems = (sec.items || []).filter(function (it) {
        return (it.name || it.role || it.date || it.link || it.highlights || '').trim();
      });
      if (!prjItems.length) return '';
      return '<div class="cv-entries">' + prjItems.map(function (it) {
        var hasSub = (it.role && it.role.trim()) || (it.link && it.link.trim());
        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-row">' +
              '<span class="cv-entry-primary">' + CVApp.escapeHtml(it.name || '') + '</span>' +
              '<span class="cv-entry-date">' + CVApp.escapeHtml(it.date || '') + '</span>' +
            '</div>' +
            (hasSub
              ? '<div class="cv-entry-subrow">' +
                  '<span class="cv-entry-subtitle">' + CVApp.escapeHtml(it.role || '') + '</span>' +
                  '<span class="cv-entry-meta">' + CVApp.escapeHtml(it.link || '') + '</span>' +
                '</div>'
              : '') +
            renderBulletsHtml(it.highlights) +
          '</div>'
        );
      }).join('') + '</div>';
    }

    if (sec.type === 'skills') {
      var skillItems = (sec.items || []).filter(function (it) {
        return (it.category || it.details || '').trim();
      });
      if (!skillItems.length) return '';
      return '<div class="cv-skills-list">' + skillItems.map(function (it) {
        var cat = (it.category || '').trim();
        var details = (it.details || '').trim();
        return (
          '<div class="cv-skill-row">' +
            (cat ? '<span class="cv-skill-cat">' + CVApp.escapeHtml(cat) + colon + '</span>' : '') +
            '<span class="cv-skill-details">' + CVApp.formatInlineRichText(details) + '</span>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    if (sec.type === 'awards') {
      var awdItems = (sec.items || []).filter(function (it) {
        return (it.title || it.issuer || it.date || '').trim();
      });
      if (!awdItems.length) return '';
      return '<div class="cv-awards-list">' + awdItems.map(function (it) {
        var issuer = (it.issuer || '').trim();
        return (
          '<div class="cv-award-row">' +
            '<span class="cv-award-main">' +
              '<span class="cv-award-title">' + CVApp.escapeHtml(it.title || '') + '</span>' +
              (issuer ? '<span class="cv-award-issuer"> · ' + CVApp.escapeHtml(issuer) + '</span>' : '') +
            '</span>' +
            '<span class="cv-entry-date">' + CVApp.escapeHtml(it.date || '') + '</span>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    if (sec.type === 'custom-entries') {
      var customItems = (sec.items || []).filter(function (it) {
        return (it.title || it.subtitle || it.date || it.location || it.highlights || '').trim();
      });
      if (!customItems.length) return '';
      return '<div class="cv-entries">' + customItems.map(function (it) {
        var hasSub = (it.subtitle && it.subtitle.trim()) || (it.location && it.location.trim());
        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-row">' +
              '<span class="cv-entry-primary">' + CVApp.escapeHtml(it.title || '') + '</span>' +
              '<span class="cv-entry-date">' + CVApp.escapeHtml(it.date || '') + '</span>' +
            '</div>' +
            (hasSub
              ? '<div class="cv-entry-subrow">' +
                  '<span class="cv-entry-subtitle">' + CVApp.escapeHtml(it.subtitle || '') + '</span>' +
                  '<span class="cv-entry-meta">' + CVApp.escapeHtml(it.location || '') + '</span>' +
                '</div>'
              : '') +
            renderBulletsHtml(it.highlights) +
          '</div>'
        );
      }).join('') + '</div>';
    }

    return '';
  }

  CVApp.updatePaginationMetrics = function () {
    window.requestAnimationFrame(function () {
      var sheet = document.getElementById('cvSheet');
      var ruler = document.getElementById('mmRuler');
      var breakLayer = document.getElementById('pageBreakLayer');
      var badge = document.getElementById('pageFitBadge');
      if (!sheet || !ruler || !breakLayer || !badge) return;

      var pageHeightPx = ruler.offsetHeight || 1122.5;
      var sheetHeightPx = sheet.scrollHeight;
      var ratio = sheetHeightPx / pageHeightPx;
      var pages = Math.max(1, Math.ceil((sheetHeightPx - 4) / pageHeightPx));

      var markersHtml = '';
      for (var p = 1; p < pages; p++) {
        var topPx = Math.round(p * pageHeightPx);
        markersHtml += (
          '<div class="page-break-marker" style="top:' + topPx + 'px">' +
            '<span class="page-break-label">A4 第 ' + p + ' 页 / 第 ' + (p + 1) + ' 页分界参考线（打印时隐藏）</span>' +
          '</div>'
        );
      }
      breakLayer.innerHTML = markersHtml;

      if (pages === 1) {
        badge.className = 'page-fit-badge is-ok';
        badge.textContent = '1 页 A4 · 篇幅理想';
      } else {
        badge.className = 'page-fit-badge is-warn';
        badge.textContent = '共 ' + pages + ' 页 A4 · 可切紧凑';
      }

      if (CVApp.updatePreviewScale) {
        CVApp.updatePreviewScale();
      }
    });
  };

  CVApp.renderPreview = function () {
    var sheet = document.getElementById('cvSheet');
    if (!sheet) return;
    var resume = CVApp.getActiveResume();
    var s = resume.settings;

    sheet.className = 'cv-sheet tpl-' + s.template + ' density-' + s.density + ' font-' + s.fontStyle;
    sheet.style.setProperty('--cv-accent', s.accentColor);
    sheet.style.setProperty('--cv-accent-soft', CVApp.hexToRgba(s.accentColor, 0.075));
    sheet.style.setProperty('--cv-accent-border', CVApp.hexToRgba(s.accentColor, 0.28));

    var sectionsHtml = resume.sections
      .filter(function (sec) { return sec.visible !== false; })
      .map(function (sec) {
        var bodyHtml = renderSectionBody(sec, s.language);
        if (!bodyHtml) return '';
        var title = CVApp.getSectionDisplayTitle(sec, s.language);
        return (
          '<section class="cv-section cv-sec-' + CVApp.escapeHtml(sec.type) + '">' +
            '<div class="cv-section-header">' +
              '<h2 class="cv-section-title">' + CVApp.escapeHtml(title) + '</h2>' +
            '</div>' +
            bodyHtml +
          '</section>'
        );
      })
      .filter(Boolean)
      .join('');

    sheet.innerHTML = renderHeaderHtml(resume) + '<div class="cv-body">' + sectionsHtml + '</div>';
    CVApp.updatePaginationMetrics();
  };
})(window.CVApp = window.CVApp || {});
