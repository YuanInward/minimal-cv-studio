(function (CVApp) {
  'use strict';

  var expandedSections = new Set(['__basics__', 'sec_summary', 'sec_education', 'sec_internship']);
  var expandedItems = new Set(['edu_1', 'exp_1', 'edu_en_1', 'exp_en_1']);

  var ICON_CHEVRON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
  var ICON_UP = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
  var ICON_DOWN = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
  var ICON_EYE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_EYE_OFF = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
  var ICON_TRASH = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
  var ICON_PLUS = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';

  function esc(v) {
    return CVApp.escapeHtml(v || '');
  }

  function renderRichToolbar(targetId, isBullet) {
    return (
      '<div class="rich-toolbar">' +
        '<div class="rich-toolbar-left">' +
          '<button type="button" class="btn-bold-tool" data-action="bold-selection" data-target="' + targetId + '" title="选中文字点击加粗（快捷键 ⌘B / Ctrl+B）">B 加粗</button>' +
        '</div>' +
        '<span class="rich-hint">' + (isBullet ? '每行自动生成圆点 · ⌘B 局部加粗' : '支持 **文字** 或 ⌘B 局部加粗') + '</span>' +
      '</div>'
    );
  }

  function renderBasicsCard(resume) {
    var b = resume.basics;
    var isOpen = expandedSections.has('__basics__');
    var showAvatar = Boolean(resume.settings.showAvatar);

    return (
      '<section class="ed-card' + (isOpen ? ' is-open' : '') + '" data-section-card="__basics__">' +
        '<div class="ed-card-header">' +
          '<div class="ed-card-header-left">' +
            '<button type="button" class="ed-collapse-btn" data-action="toggle-section-open" data-section-id="__basics__" aria-label="展开或收起基本信息">' + ICON_CHEVRON + '</button>' +
            '<span class="ed-card-title-text" data-action="toggle-section-open" data-section-id="__basics__">基本信息</span>' +
            '<span class="ed-section-badge">顶部抬头</span>' +
          '</div>' +
        '</div>' +
        '<div class="ed-card-body">' +
          '<div class="form-grid">' +
            '<label class="form-field"><span class="form-label">姓名</span><input class="form-input" type="text" data-bind-type="basic" data-field="name" value="' + esc(b.name) + '" placeholder="如：林知远 / Alex Lin" /></label>' +
            '<label class="form-field"><span class="form-label">求职意向 / 头衔</span><input class="form-input" type="text" data-bind-type="basic" data-field="title" value="' + esc(b.title) + '" placeholder="如：前端开发工程师" /></label>' +
            '<label class="form-field"><span class="form-label">联系电话</span><input class="form-input" type="text" data-bind-type="basic" data-field="phone" value="' + esc(b.phone) + '" placeholder="138-0013-8000" /></label>' +
            '<label class="form-field"><span class="form-label">电子邮箱</span><input class="form-input" type="email" data-bind-type="basic" data-field="email" value="' + esc(b.email) + '" placeholder="name@example.com" /></label>' +
            '<label class="form-field"><span class="form-label">所在城市</span><input class="form-input" type="text" data-bind-type="basic" data-field="location" value="' + esc(b.location) + '" placeholder="上海 / San Francisco" /></label>' +
            '<label class="form-field"><span class="form-label">个人主页 / GitHub</span><input class="form-input" type="text" data-bind-type="basic" data-field="website" value="' + esc(b.website) + '" placeholder="github.com/username" /></label>' +
            '<label class="form-field col-span-2"><span class="form-label">补充信息（可选：到岗时间 / LinkedIn / 毕业年份等）</span><input class="form-input" type="text" data-bind-type="basic" data-field="extra" value="' + esc(b.extra) + '" placeholder="如：2026 届硕士 · 随时可到岗" /></label>' +
          '</div>' +
          '<div class="avatar-row">' +
            '<div class="avatar-row-left">' +
              '<div class="avatar-thumb">' +
                (b.avatar
                  ? '<img src="' + b.avatar + '" alt="证件照缩略图" />'
                  : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>') +
              '</div>' +
              '<div class="avatar-meta">' +
                '<label class="avatar-toggle-label">' +
                  '<input type="checkbox" id="toggleAvatarShow"' + (showAvatar ? ' checked' : '') + ' />' +
                  '<span>在简历中显示证件照</span>' +
                '</label>' +
                '<span class="avatar-subhint">自动压缩裁切为 3:4 寸照，不占用存储空间</span>' +
              '</div>' +
            '</div>' +
            '<div class="avatar-row-actions">' +
              '<input type="file" id="avatarFileInput" accept="image/*" hidden />' +
              '<button type="button" class="btn-icon-text" data-action="trigger-avatar-upload">' + (b.avatar ? '更换照片' : '上传照片') + '</button>' +
              (b.avatar ? '<button type="button" class="btn-icon btn-icon-danger" data-action="remove-avatar" title="移除照片">' + ICON_TRASH + '</button>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function getEntrySummary(type, it) {
    if (type === 'education') {
      return {
        title: it.school || '未填写学校',
        sub: [it.degree, it.date].filter(Boolean).join(' · ')
      };
    }
    if (type === 'experience') {
      return {
        title: it.company || '未填写公司 / 机构',
        sub: [it.role, it.date].filter(Boolean).join(' · ')
      };
    }
    if (type === 'projects') {
      return {
        title: it.name || '未填写项目名称',
        sub: [it.role, it.date].filter(Boolean).join(' · ')
      };
    }
    return {
      title: it.title || '未填写条目标题',
      sub: [it.subtitle, it.date].filter(Boolean).join(' · ')
    };
  }

  function renderEntryFields(sec, it) {
    var taId = 'ta_' + sec.id + '_' + it.id;

    if (sec.type === 'education') {
      return (
        '<div class="form-grid">' +
          '<label class="form-field"><span class="form-label">学校名称</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="school" value="' + esc(it.school) + '" placeholder="如：复旦大学" /></label>' +
          '<label class="form-field"><span class="form-label">学历与专业</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="degree" value="' + esc(it.degree) + '" placeholder="如：计算机技术 · 硕士" /></label>' +
          '<label class="form-field"><span class="form-label">起止时间</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="date" value="' + esc(it.date) + '" placeholder="2023.09 – 2026.06" /></label>' +
          '<label class="form-field"><span class="form-label">城市 / 地点</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="location" value="' + esc(it.location) + '" placeholder="上海" /></label>' +
          '<label class="form-field col-span-2"><span class="form-label">GPA / 排名（可选）</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="gpa" value="' + esc(it.gpa) + '" placeholder="如：GPA 3.88 / 4.0（前 8%）" /></label>' +
        '</div>' +
        '<div class="form-field">' +
          '<span class="form-label">主修课程 / 荣誉补充（可选，每行一条）</span>' +
          renderRichToolbar(taId, true) +
          '<textarea id="' + taId + '" class="form-textarea" rows="2" data-rich-bold="true" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="highlights" placeholder="如：获 **国家奖学金**，主修分布式系统、机器学习...">' + esc(it.highlights) + '</textarea>' +
        '</div>'
      );
    }

    if (sec.type === 'experience') {
      return (
        '<div class="form-grid">' +
          '<label class="form-field"><span class="form-label">公司 / 组织</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="company" value="' + esc(it.company) + '" placeholder="如：字节跳动" /></label>' +
          '<label class="form-field"><span class="form-label">职位 / 角色</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="role" value="' + esc(it.role) + '" placeholder="如：前端开发实习生" /></label>' +
          '<label class="form-field"><span class="form-label">起止时间</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="date" value="' + esc(it.date) + '" placeholder="2025.05 – 2025.10" /></label>' +
          '<label class="form-field"><span class="form-label">地点</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="location" value="' + esc(it.location) + '" placeholder="上海" /></label>' +
        '</div>' +
        '<div class="form-field">' +
          '<span class="form-label">核心职责与量化成果</span>' +
          renderRichToolbar(taId, true) +
          '<textarea id="' + taId + '" class="form-textarea" rows="4" data-rich-bold="true" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="highlights" placeholder="每行一条工作成果，使用 **加粗** 突出关键量化指标...">' + esc(it.highlights) + '</textarea>' +
        '</div>'
      );
    }

    if (sec.type === 'projects') {
      return (
        '<div class="form-grid">' +
          '<label class="form-field col-span-2"><span class="form-label">项目名称</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="name" value="' + esc(it.name) + '" placeholder="如：DocFlow 智能知识库检索平台" /></label>' +
          '<label class="form-field"><span class="form-label">担任角色 / 技术栈</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="role" value="' + esc(it.role) + '" placeholder="核心开发者 · React / Python" /></label>' +
          '<label class="form-field"><span class="form-label">起止时间</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="date" value="' + esc(it.date) + '" placeholder="2024.12 – 2025.04" /></label>' +
          '<label class="form-field col-span-2"><span class="form-label">项目链接（可选）</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="link" value="' + esc(it.link) + '" placeholder="github.com/..." /></label>' +
        '</div>' +
        '<div class="form-field">' +
          '<span class="form-label">项目亮点与成果</span>' +
          renderRichToolbar(taId, true) +
          '<textarea id="' + taId + '" class="form-textarea" rows="3" data-rich-bold="true" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="highlights" placeholder="描述解决的核心痛点、技术方案与量化结果...">' + esc(it.highlights) + '</textarea>' +
        '</div>'
      );
    }

    /* custom-entries */
    return (
      '<div class="form-grid">' +
        '<label class="form-field"><span class="form-label">主标题（机构 / 项目 / 活动）</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="title" value="' + esc(it.title) + '" placeholder="主标题" /></label>' +
        '<label class="form-field"><span class="form-label">副标题 / 角色</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="subtitle" value="' + esc(it.subtitle) + '" placeholder="角色或说明" /></label>' +
        '<label class="form-field"><span class="form-label">时间</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="date" value="' + esc(it.date) + '" placeholder="2024.09 – 2025.06" /></label>' +
        '<label class="form-field"><span class="form-label">地点 / 链接（可选）</span><input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="location" value="' + esc(it.location) + '" placeholder="可选" /></label>' +
      '</div>' +
      '<div class="form-field">' +
        '<span class="form-label">详细描述</span>' +
        renderRichToolbar(taId, true) +
        '<textarea id="' + taId + '" class="form-textarea" rows="3" data-rich-bold="true" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="highlights" placeholder="每行自动生成圆点列表...">' + esc(it.highlights) + '</textarea>' +
      '</div>'
    );
  }

  function renderSectionBodyEditor(sec) {
    if (sec.type === 'summary' || sec.type === 'custom-text') {
      var taId = 'ta_sec_' + sec.id;
      return (
        '<div class="form-field">' +
          renderRichToolbar(taId, sec.type === 'custom-text') +
          '<textarea id="' + taId + '" class="form-textarea" rows="4" data-rich-bold="true" data-bind-type="section-content" data-section-id="' + sec.id + '" placeholder="' +
            (sec.type === 'summary' ? '用 2~3 句话概括你的核心背景、擅长领域与量化优势...' : '输入内容（多行自动按圆点列表渲染）...') +
          '">' + esc(sec.content) + '</textarea>' +
        '</div>'
      );
    }

    if (sec.type === 'skills') {
      var skillRows = (sec.items || []).map(function (it, idx) {
        return (
          '<div class="compact-row-card" data-item-card="' + it.id + '">' +
            '<div class="compact-row-top">' +
              '<input class="form-input" style="max-width:130px;font-weight:600" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="category" value="' + esc(it.category) + '" placeholder="分类（如编程语言）" />' +
              '<div class="compact-row-actions">' +
                '<button type="button" class="btn-icon" data-action="move-item-up" data-section-id="' + sec.id + '" data-item-id="' + it.id + '"' + (idx === 0 ? ' disabled' : '') + ' title="上移">' + ICON_UP + '</button>' +
                '<button type="button" class="btn-icon" data-action="move-item-down" data-section-id="' + sec.id + '" data-item-id="' + it.id + '"' + (idx === sec.items.length - 1 ? ' disabled' : '') + ' title="下移">' + ICON_DOWN + '</button>' +
                '<button type="button" class="btn-icon btn-icon-danger" data-action="delete-item" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" title="删除">' + ICON_TRASH + '</button>' +
              '</div>' +
            '</div>' +
            '<input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="details" value="' + esc(it.details) + '" placeholder="具体技能内容，支持 **加粗**（如 Python, TypeScript, **雅思 7.5**）" />' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="entry-list">' + skillRows + '</div>' +
        '<button type="button" class="btn-add-item" data-action="add-item" data-section-id="' + sec.id + '">' + ICON_PLUS + '<span>添加技能分类</span></button>'
      );
    }

    if (sec.type === 'awards') {
      var awardRows = (sec.items || []).map(function (it, idx) {
        return (
          '<div class="compact-row-card" data-item-card="' + it.id + '">' +
            '<div class="compact-row-top">' +
              '<input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="title" value="' + esc(it.title) + '" placeholder="奖项 / 证书名称" />' +
              '<div class="compact-row-actions">' +
                '<button type="button" class="btn-icon" data-action="move-item-up" data-section-id="' + sec.id + '" data-item-id="' + it.id + '"' + (idx === 0 ? ' disabled' : '') + ' title="上移">' + ICON_UP + '</button>' +
                '<button type="button" class="btn-icon" data-action="move-item-down" data-section-id="' + sec.id + '" data-item-id="' + it.id + '"' + (idx === sec.items.length - 1 ? ' disabled' : '') + ' title="下移">' + ICON_DOWN + '</button>' +
                '<button type="button" class="btn-icon btn-icon-danger" data-action="delete-item" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" title="删除">' + ICON_TRASH + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="form-grid">' +
              '<input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="issuer" value="' + esc(it.issuer) + '" placeholder="颁发机构（可选）" />' +
              '<input class="form-input" type="text" data-bind-type="item-field" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" data-field="date" value="' + esc(it.date) + '" placeholder="时间（如 2024.11）" />' +
            '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="entry-list">' + awardRows + '</div>' +
        '<button type="button" class="btn-add-item" data-action="add-item" data-section-id="' + sec.id + '">' + ICON_PLUS + '<span>添加荣誉 / 证书</span></button>'
      );
    }

    /* education, experience, projects, custom-entries */
    var addLabelMap = {
      education: '添加教育经历',
      experience: '添加经历条目',
      projects: '添加项目经历',
      'custom-entries': '添加条目'
    };

    var cards = (sec.items || []).map(function (it, idx) {
      var isOpen = expandedItems.has(it.id);
      var summary = getEntrySummary(sec.type, it);
      return (
        '<div class="entry-card' + (isOpen ? ' is-open' : '') + '" data-entry-card="' + it.id + '">' +
          '<div class="entry-card-header" data-action="toggle-item-open" data-item-id="' + it.id + '">' +
            '<div class="entry-header-info">' +
              '<span class="entry-chevron">' + ICON_CHEVRON + '</span>' +
              '<span class="entry-summary-title" data-entry-title="' + it.id + '">' + esc(summary.title) + '</span>' +
              (summary.sub ? '<span class="entry-summary-sub" data-entry-sub="' + it.id + '">· ' + esc(summary.sub) + '</span>' : '<span class="entry-summary-sub" data-entry-sub="' + it.id + '"></span>') +
            '</div>' +
            '<div class="entry-card-actions">' +
              '<button type="button" class="btn-icon" data-action="move-item-up" data-section-id="' + sec.id + '" data-item-id="' + it.id + '"' + (idx === 0 ? ' disabled' : '') + ' title="上移条目">' + ICON_UP + '</button>' +
              '<button type="button" class="btn-icon" data-action="move-item-down" data-section-id="' + sec.id + '" data-item-id="' + it.id + '"' + (idx === sec.items.length - 1 ? ' disabled' : '') + ' title="下移条目">' + ICON_DOWN + '</button>' +
              '<button type="button" class="btn-icon btn-icon-danger" data-action="delete-item" data-section-id="' + sec.id + '" data-item-id="' + it.id + '" title="删除条目">' + ICON_TRASH + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="entry-card-body">' +
            renderEntryFields(sec, it) +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="entry-list">' + cards + '</div>' +
      '<button type="button" class="btn-add-item" data-action="add-item" data-section-id="' + sec.id + '">' + ICON_PLUS + '<span>' + (addLabelMap[sec.type] || '添加条目') + '</span></button>'
    );
  }

  function renderSectionCard(sec, idx, total, lang) {
    var isOpen = expandedSections.has(sec.id);
    var isVisible = sec.visible !== false;
    var titleValue = lang === 'en' ? (sec.titleEn || sec.titleZh || '') : (sec.titleZh || sec.titleEn || '');

    return (
      '<section class="ed-card' + (isOpen ? ' is-open' : '') + (isVisible ? '' : ' is-hidden-section') + '" data-section-card="' + sec.id + '">' +
        '<div class="ed-card-header">' +
          '<div class="ed-card-header-left">' +
            '<button type="button" class="ed-collapse-btn" data-action="toggle-section-open" data-section-id="' + sec.id + '" aria-label="展开或收起板块">' + ICON_CHEVRON + '</button>' +
            '<input class="ed-section-title-input" type="text" data-bind-type="section-title" data-section-id="' + sec.id + '" value="' + esc(titleValue) + '" title="点击可直接修改板块名称（如将实习经历改为工作经历）" aria-label="板块标题" />' +
          '</div>' +
          '<div class="ed-card-actions">' +
            '<button type="button" class="btn-icon" data-action="move-section-up" data-section-id="' + sec.id + '"' + (idx === 0 ? ' disabled' : '') + ' title="板块上移">' + ICON_UP + '</button>' +
            '<button type="button" class="btn-icon" data-action="move-section-down" data-section-id="' + sec.id + '"' + (idx === total - 1 ? ' disabled' : '') + ' title="板块下移">' + ICON_DOWN + '</button>' +
            '<button type="button" class="btn-icon btn-eye' + (isVisible ? '' : ' is-off') + '" data-action="toggle-section-visible" data-section-id="' + sec.id + '" title="' + (isVisible ? '隐藏此板块' : '显示此板块') + '">' + (isVisible ? ICON_EYE : ICON_EYE_OFF) + '</button>' +
            (sec.isCustom
              ? '<button type="button" class="btn-icon btn-icon-danger" data-action="delete-section" data-section-id="' + sec.id + '" title="删除自定义板块">' + ICON_TRASH + '</button>'
              : '') +
          '</div>' +
        '</div>' +
        '<div class="ed-card-body">' +
          renderSectionBodyEditor(sec) +
        '</div>' +
      '</section>'
    );
  }

  CVApp.renderEditor = function () {
    var container = document.getElementById('editorContainer');
    if (!container) return;
    var resume = CVApp.getActiveResume();
    var lang = resume.settings.language;

    var html = renderBasicsCard(resume);
    resume.sections.forEach(function (sec, idx) {
      html += renderSectionCard(sec, idx, resume.sections.length, lang);
    });
    html += (
      '<button type="button" class="btn-add-custom-section" data-action="open-add-custom-section">' +
        ICON_PLUS +
        '<span>新增自定义板块（如科研 / 校园经历 / 附加信息）</span>' +
      '</button>'
    );
    container.innerHTML = html;
  };

  function toggleBoldInTextarea(ta) {
    if (!ta) return;
    var start = ta.selectionStart;
    var end = ta.selectionEnd;
    var val = ta.value;
    var selected = val.slice(start, end);

    var nextVal;
    var nextStart;
    var nextEnd;

    if (!selected) {
      var placeholder = '重点成果';
      nextVal = val.slice(0, start) + '**' + placeholder + '**' + val.slice(end);
      nextStart = start + 2;
      nextEnd = nextStart + placeholder.length;
    } else if (
      start >= 2 &&
      val.slice(start - 2, start) === '**' &&
      val.slice(end, end + 2) === '**'
    ) {
      nextVal = val.slice(0, start - 2) + selected + val.slice(end + 2);
      nextStart = start - 2;
      nextEnd = end - 2;
    } else if (selected.startsWith('**') && selected.endsWith('**') && selected.length > 4) {
      var inner = selected.slice(2, -2);
      nextVal = val.slice(0, start) + inner + val.slice(end);
      nextStart = start;
      nextEnd = start + inner.length;
    } else {
      nextVal = val.slice(0, start) + '**' + selected + '**' + val.slice(end);
      nextStart = start + 2;
      nextEnd = end + 2;
    }

    ta.value = nextVal;
    ta.focus();
    ta.setSelectionRange(nextStart, nextEnd);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function handleAvatarFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      CVApp.showToast('请选择有效的图片文件（JPG / PNG / WebP）。', true);
      return;
    }
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var maxW = 360;
        var maxH = 480;
        var targetRatio = 3 / 4;
        var srcW = img.naturalWidth;
        var srcH = img.naturalHeight;
        var srcRatio = srcW / srcH;

        var cropW = srcW;
        var cropH = srcH;
        var sx = 0;
        var sy = 0;

        if (srcRatio > targetRatio) {
          cropW = Math.round(srcH * targetRatio);
          sx = Math.round((srcW - cropW) / 2);
        } else {
          cropH = Math.round(srcW / targetRatio);
          sy = Math.round((srcH - cropH) / 5);
        }

        var outW = Math.min(maxW, cropW);
        var outH = Math.round(outW / targetRatio);
        if (outH > maxH) {
          outH = maxH;
          outW = Math.round(outH * targetRatio);
        }

        var canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, outW, outH);

        var dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        var resume = CVApp.getActiveResume();
        resume.basics.avatar = dataUrl;
        resume.settings.showAvatar = true;
        CVApp.saveStoreImmediate();
        CVApp.renderEditor();
        CVApp.renderPreview();
        CVApp.showToast('证件照已压缩并更新');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function updateEntrySummaryDom(sectionId, itemId) {
    var sec = CVApp.getSectionById(sectionId);
    if (!sec || !Array.isArray(sec.items)) return;
    var item = sec.items.find(function (it) { return it.id === itemId; });
    if (!item) return;
    var summary = getEntrySummary(sec.type, item);
    var titleEl = document.querySelector('[data-entry-title="' + itemId + '"]');
    var subEl = document.querySelector('[data-entry-sub="' + itemId + '"]');
    if (titleEl) titleEl.textContent = summary.title;
    if (subEl) subEl.textContent = summary.sub ? '· ' + summary.sub : '';
  }

  CVApp.expandSectionAndItem = function (sectionId, itemId) {
    if (sectionId) expandedSections.add(sectionId);
    if (itemId) expandedItems.add(itemId);
  };

  CVApp.initEditorEvents = function () {
    var container = document.getElementById('editorContainer');
    if (!container) return;

    /* Live typing updates ONLY state + preview (never re-renders editor DOM!) */
    container.addEventListener('input', function (e) {
      var target = e.target;
      var bindType = target.getAttribute('data-bind-type');
      if (!bindType) return;

      if (bindType === 'basic') {
        CVApp.updateBasicField(target.getAttribute('data-field'), target.value);
        CVApp.renderPreview();
      } else if (bindType === 'section-title') {
        CVApp.updateSectionTitle(target.getAttribute('data-section-id'), target.value);
        CVApp.renderPreview();
      } else if (bindType === 'section-content') {
        CVApp.updateSectionContent(target.getAttribute('data-section-id'), target.value);
        CVApp.renderPreview();
      } else if (bindType === 'item-field') {
        var secId = target.getAttribute('data-section-id');
        var itemId = target.getAttribute('data-item-id');
        var field = target.getAttribute('data-field');
        CVApp.updateSectionItemField(secId, itemId, field, target.value);
        updateEntrySummaryDom(secId, itemId);
        CVApp.renderPreview();
      }
    });

    /* Cmd+B / Ctrl+B shortcut in description textareas */
    container.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        var target = e.target;
        if (target && target.getAttribute('data-rich-bold') === 'true') {
          e.preventDefault();
          toggleBoldInTextarea(target);
        }
      }
    });

    /* Checkbox & File Inputs */
    container.addEventListener('change', function (e) {
      var target = e.target;
      if (target.id === 'toggleAvatarShow') {
        var resume = CVApp.getActiveResume();
        if (target.checked && !resume.basics.avatar) {
          CVApp.updateSetting('showAvatar', true);
          CVApp.showToast('已开启证件照位，请点击「上传照片」添加图片');
        } else {
          CVApp.updateSetting('showAvatar', target.checked);
        }
        CVApp.renderPreview();
      } else if (target.id === 'avatarFileInput') {
        if (target.files && target.files[0]) {
          handleAvatarFile(target.files[0]);
        }
        target.value = '';
      }
    });

    /* Structural Click Actions */
    container.addEventListener('click', function (e) {
      var actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      var action = actionEl.getAttribute('data-action');
      var secId = actionEl.getAttribute('data-section-id');
      var itemId = actionEl.getAttribute('data-item-id');

      if (action === 'toggle-section-open') {
        if (expandedSections.has(secId)) {
          expandedSections.delete(secId);
        } else {
          expandedSections.add(secId);
        }
        var card = container.querySelector('[data-section-card="' + secId + '"]');
        if (card) card.classList.toggle('is-open', expandedSections.has(secId));
        return;
      }

      if (action === 'toggle-item-open') {
        if (e.target.closest('.entry-card-actions')) return;
        if (expandedItems.has(itemId)) {
          expandedItems.delete(itemId);
        } else {
          expandedItems.add(itemId);
        }
        var entryCard = container.querySelector('[data-entry-card="' + itemId + '"]');
        if (entryCard) entryCard.classList.toggle('is-open', expandedItems.has(itemId));
        return;
      }

      if (action === 'bold-selection') {
        var ta = document.getElementById(actionEl.getAttribute('data-target'));
        toggleBoldInTextarea(ta);
        return;
      }

      if (action === 'trigger-avatar-upload') {
        var fileInput = document.getElementById('avatarFileInput');
        if (fileInput) fileInput.click();
        return;
      }

      if (action === 'remove-avatar') {
        var resume = CVApp.getActiveResume();
        resume.basics.avatar = '';
        resume.settings.showAvatar = false;
        CVApp.saveStoreImmediate();
        CVApp.renderEditor();
        CVApp.renderPreview();
        CVApp.showToast('已移除证件照');
        return;
      }

      if (action === 'move-section-up') {
        if (CVApp.moveSection(secId, -1)) {
          CVApp.renderEditor();
          CVApp.renderPreview();
        }
        return;
      }

      if (action === 'move-section-down') {
        if (CVApp.moveSection(secId, 1)) {
          CVApp.renderEditor();
          CVApp.renderPreview();
        }
        return;
      }

      if (action === 'toggle-section-visible') {
        CVApp.toggleSectionVisible(secId);
        CVApp.renderEditor();
        CVApp.renderPreview();
        return;
      }

      if (action === 'delete-section') {
        var sec = CVApp.getSectionById(secId);
        if (!sec) return;
        CVApp.openConfirmModal(
          '删除自定义板块',
          '确定要删除板块「' + CVApp.getSectionDisplayTitle(sec) + '」吗？此操作无法撤销。',
          '确认删除',
          true,
          function () {
            CVApp.deleteSection(secId);
            CVApp.renderEditor();
            CVApp.renderPreview();
            CVApp.showToast('已删除自定义板块');
          }
        );
        return;
      }

      if (action === 'add-item') {
        var newItem = CVApp.addSectionItem(secId);
        if (newItem) {
          expandedSections.add(secId);
          expandedItems.add(newItem.id);
          CVApp.renderEditor();
          CVApp.renderPreview();
        }
        return;
      }

      if (action === 'move-item-up') {
        e.stopPropagation();
        if (CVApp.moveSectionItem(secId, itemId, -1)) {
          CVApp.renderEditor();
          CVApp.renderPreview();
        }
        return;
      }

      if (action === 'move-item-down') {
        e.stopPropagation();
        if (CVApp.moveSectionItem(secId, itemId, 1)) {
          CVApp.renderEditor();
          CVApp.renderPreview();
        }
        return;
      }

      if (action === 'delete-item') {
        e.stopPropagation();
        CVApp.deleteSectionItem(secId, itemId);
        CVApp.renderEditor();
        CVApp.renderPreview();
        return;
      }

      if (action === 'open-add-custom-section') {
        CVApp.openAddCustomSectionModal();
      }
    });
  };
})(window.CVApp = window.CVApp || {});
