(function (CVApp) {
  'use strict';

  CVApp.STORAGE_KEY = 'cv_studio_state_v1';
  CVApp.PRINT_TIP_KEY = 'cv_studio_hide_print_tip_v1';

  CVApp.TEMPLATES = [
    {
      id: 'classic',
      name: '经典学院',
      sub: '居中 · LaTeX',
      miniClass: 'm-classic',
      miniHtml: '<span class="m-head"></span><span class="m-line" style="width:14px"></span><span class="m-rule"></span><span class="m-line" style="width:100%"></span><span class="m-line" style="width:82%"></span><span class="m-rule"></span><span class="m-line" style="width:94%"></span>'
    },
    {
      id: 'modern',
      name: '现代科技',
      sub: '左对齐 · 干练',
      miniClass: 'm-modern',
      miniHtml: '<span class="m-head"></span><span class="m-line" style="width:100%"></span><span class="m-sec"></span><span class="m-line" style="width:100%"></span><span class="m-line" style="width:86%"></span><span class="m-sec"></span><span class="m-line" style="width:92%"></span>'
    },
    {
      id: 'ribbon',
      name: '浅灰通栏',
      sub: '底条 · 快扫视',
      miniClass: 'm-ribbon',
      miniHtml: '<span class="m-bar" style="width:11px;background:#0f172a"></span><span class="m-rib"></span><span class="m-line" style="width:100%"></span><span class="m-line" style="width:85%"></span><span class="m-rib"></span><span class="m-line" style="width:92%"></span>'
    },
    {
      id: 'accent',
      name: '极简竖线',
      sub: '竖标 · 层次感',
      miniClass: 'm-accent',
      miniHtml: '<span class="m-head"></span><span class="m-bar" style="width:100%;height:1px;background:#cbd5e1"></span><span class="m-guide"></span><span class="m-bar" style="width:100%;height:1px;background:#cbd5e1"></span><span class="m-guide"></span>'
    },
    {
      id: 'editorial',
      name: '留白编辑',
      sub: '分栏头 · 呼吸感',
      miniClass: 'm-editorial',
      miniHtml: '<span class="m-split"><span></span><span></span></span><span class="m-toprule"></span><span class="m-line" style="width:70%"></span><span class="m-line" style="width:100%"></span><span class="m-toprule"></span><span class="m-line" style="width:88%"></span>'
    }
  ];

  CVApp.ACCENT_COLORS = [
    { id: 'obsidian', name: '曜石黑', value: '#111827' },
    { id: 'navy', name: '深海蓝', value: '#1E3A8A' },
    { id: 'forest', name: '松石绿', value: '#14532D' },
    { id: 'slate', name: '岩板灰', value: '#334155' },
    { id: 'burgundy', name: '勃艮第红', value: '#7F1D1D' },
    { id: 'teal', name: '青黛蓝', value: '#0E7490' }
  ];

  CVApp.uid = function (prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  };

  CVApp.deepClone = function (obj) {
    return JSON.parse(JSON.stringify(obj));
  };

  CVApp.createEmptyItem = function (type) {
    switch (type) {
      case 'education':
        return {
          id: CVApp.uid('edu'),
          school: '',
          degree: '',
          date: '',
          location: '',
          gpa: '',
          highlights: ''
        };
      case 'experience':
        return {
          id: CVApp.uid('exp'),
          company: '',
          role: '',
          date: '',
          location: '',
          highlights: ''
        };
      case 'projects':
        return {
          id: CVApp.uid('prj'),
          name: '',
          role: '',
          date: '',
          link: '',
          highlights: ''
        };
      case 'skills':
        return {
          id: CVApp.uid('skl'),
          category: '',
          details: ''
        };
      case 'awards':
        return {
          id: CVApp.uid('awd'),
          title: '',
          issuer: '',
          date: ''
        };
      case 'custom-entries':
      default:
        return {
          id: CVApp.uid('cst'),
          title: '',
          subtitle: '',
          date: '',
          location: '',
          highlights: ''
        };
    }
  };

  CVApp.createCustomSection = function (kind, title) {
    var cleanTitle = (title || '').trim() || (kind === 'custom-text' ? '附加信息' : '科研 / 校园经历');
    if (kind === 'custom-text') {
      return {
        id: CVApp.uid('sec'),
        type: 'custom-text',
        isCustom: true,
        visible: true,
        titleZh: cleanTitle,
        titleEn: cleanTitle.toUpperCase(),
        content: ''
      };
    }
    return {
      id: CVApp.uid('sec'),
      type: 'custom-entries',
      isCustom: true,
      visible: true,
      titleZh: cleanTitle,
      titleEn: cleanTitle.toUpperCase(),
      items: [CVApp.createEmptyItem('custom-entries')]
    };
  };

  CVApp.createChineseSampleResume = function () {
    return {
      id: 'res_sample_zh',
      name: '中文简历示例（研发/产品通用）',
      updatedAt: Date.now(),
      settings: {
        template: 'modern',
        language: 'zh',
        accentColor: '#1E3A8A',
        density: 'standard',
        fontStyle: 'sans',
        showAvatar: false
      },
      basics: {
        name: '林知远',
        title: '全栈与 AI 应用工程师',
        phone: '138-0013-8000',
        email: 'zhiyuan.lin@example.com',
        location: '上海',
        website: 'github.com/zhiyuan-lin',
        extra: '2026 届硕士 · 随时可到岗',
        avatar: ''
      },
      sections: [
        {
          id: 'sec_summary',
          type: 'summary',
          visible: true,
          titleZh: '个人总结',
          titleEn: 'SUMMARY',
          content: '计算机技术硕士，具备 **2 段一线互联网核心业务实习经历**，熟悉现代 Web 架构、工程性能优化与 LLM 应用落地。擅长以业务指标为导向拆解复杂问题，兼具高并发系统设计与流畅交互实现能力。'
        },
        {
          id: 'sec_education',
          type: 'education',
          visible: true,
          titleZh: '教育背景',
          titleEn: 'EDUCATION',
          items: [
            {
              id: 'edu_1',
              school: '复旦大学',
              degree: '计算机技术 · 硕士',
              date: '2023.09 – 2026.06',
              location: '上海',
              gpa: 'GPA 3.88 / 4.0（专业前 8%）',
              highlights: '主修分布式系统、机器学习与人机交互；获 **2024 国家奖学金** 及一等学业奖学金。'
            },
            {
              id: 'edu_2',
              school: '武汉大学',
              degree: '软件工程 · 本科',
              date: '2019.09 – 2023.06',
              location: '武汉',
              gpa: 'GPA 3.82 / 4.0（优秀毕业生）',
              highlights: ''
            }
          ]
        },
        {
          id: 'sec_internship',
          type: 'experience',
          visible: true,
          titleZh: '实习经历',
          titleEn: 'INTERNSHIP EXPERIENCE',
          items: [
            {
              id: 'exp_1',
              company: '字节跳动 · 飞书协同办公团队',
              role: '前端与 AI 应用研发实习生',
              date: '2025.05 – 2025.10',
              location: '上海',
              highlights: '主导文档智能助手核心交互与流式渲染模块重构，引入增量 Diff 与虚拟滚动，长文档首屏渲染耗时 **降低 42%**。\n设计多轮上下文指令模板与前端状态缓存策略，推动 AI 续写功能日均采纳率由 21% **提升至 34%**。\n搭建前端性能自动化巡检流水线并沉淀 **18 个**通用基础组件，减少团队重复开发工时约 30%。'
            },
            {
              id: 'exp_2',
              company: '腾讯 · 微信支付数据平台部',
              role: '全栈开发实习生',
              date: '2024.06 – 2024.11',
              location: '深圳',
              highlights: '负责商户风控可视化看板研发，使用 TypeScript + Go 完成指标查询网关优化，P99 接口响应时间从 1.4s **优化至 280ms**。\n重构复杂多维筛选器与异步导出任务模块，支持百万级流水无卡顿导出，覆盖内部 **600+ 运营与风控人员**。'
            }
          ]
        },
        {
          id: 'sec_projects',
          type: 'projects',
          visible: true,
          titleZh: '项目经历',
          titleEn: 'PROJECT EXPERIENCE',
          items: [
            {
              id: 'prj_1',
              name: 'DocFlow — 面向科研团队的知识库与 RAG 检索平台',
              role: '项目负责人 & 核心开发者',
              date: '2024.12 – 2025.04',
              link: 'github.com/zhiyuan-lin/docflow',
              highlights: '设计基于混合检索（BM25 + 向量召回）与段落级溯源高亮的问答引擎，Top-3 回答准确率达到 **91.5%**。\n实现浏览器端 PDF 矢量解析与本地离线缓存，累计服务校内外 **1,200+ 活跃用户**，GitHub 获星 **680+**。'
            },
            {
              id: 'prj_2',
              name: 'LiteGrid — 高性能轻量级在线协作表格引擎',
              role: '核心架构开发',
              date: '2023.11 – 2024.04',
              link: '',
              highlights: '基于 Canvas 2D 分层渲染与 CRDT 冲突合并算法实现多人实时协同编辑，支持 **10 万行数据 60 FPS** 流畅滚动。'
            }
          ]
        },
        {
          id: 'sec_skills',
          type: 'skills',
          visible: true,
          titleZh: '个人技能',
          titleEn: 'SKILLS',
          items: [
            {
              id: 'skl_1',
              category: '编程语言与框架',
              details: 'TypeScript / JavaScript (ES6+)、Python、Go、SQL；熟练掌握 React、Vue、Next.js、Node.js、FastAPI'
            },
            {
              id: 'skl_2',
              category: '工程与 AI 能力',
              details: 'Web 性能优化、Canvas/SVG 渲染、Docker、Redis、PostgreSQL；熟悉 Prompt 工程与 RAG 检索架构'
            },
            {
              id: 'skl_3',
              category: '语言能力',
              details: '英语 **CET-6 (618)** / **雅思 7.5**，具备流畅的英文技术文档撰写与跨团队沟通能力'
            }
          ]
        },
        {
          id: 'sec_awards',
          type: 'awards',
          visible: true,
          titleZh: '荣誉奖项与证书',
          titleEn: 'HONORS & CERTIFICATIONS',
          items: [
            {
              id: 'awd_1',
              title: '研究生国家奖学金（Top 2%）',
              issuer: '中华人民共和国教育部',
              date: '2024.11'
            },
            {
              id: 'awd_2',
              title: '全国大学生软件创新大赛 全国一等奖',
              issuer: '中国软件行业协会',
              date: '2023.05'
            }
          ]
        }
      ]
    };
  };

  CVApp.createEnglishSampleResume = function () {
    return {
      id: 'res_sample_en',
      name: 'English CV Sample (ATS Standard)',
      updatedAt: Date.now() - 1000,
      settings: {
        template: 'classic',
        language: 'en',
        accentColor: '#111827',
        density: 'standard',
        fontStyle: 'serif',
        showAvatar: false
      },
      basics: {
        name: 'Alex Lin',
        title: 'Software Engineer · Full-Stack & Applied AI',
        phone: '+1 (415) 555-0192',
        email: 'alex.lin@example.com',
        location: 'San Francisco, CA',
        website: 'github.com/alexlin-dev',
        extra: 'linkedin.com/in/alexlin',
        avatar: ''
      },
      sections: [
        {
          id: 'sec_summary',
          type: 'summary',
          visible: true,
          titleZh: '个人总结',
          titleEn: 'SUMMARY',
          content: 'M.S. Computer Science candidate with **2 software engineering internships** shipping high-throughput web applications and LLM-powered productivity workflows. Proven track record reducing latency and driving measurable product adoption.'
        },
        {
          id: 'sec_education',
          type: 'education',
          visible: true,
          titleZh: '教育背景',
          titleEn: 'EDUCATION',
          items: [
            {
              id: 'edu_en_1',
              school: 'Fudan University',
              degree: 'M.S. in Computer Science',
              date: 'Sep 2023 – Jun 2026',
              location: 'Shanghai, China',
              gpa: 'GPA: 3.88 / 4.00 (Top 8%)',
              highlights: 'Coursework: Distributed Systems, Machine Learning, Human-Computer Interaction. Recipient of **National Scholarship (Top 2%)**.'
            },
            {
              id: 'edu_en_2',
              school: 'Wuhan University',
              degree: 'B.Eng. in Software Engineering',
              date: 'Sep 2019 – Jun 2023',
              location: 'Wuhan, China',
              gpa: 'GPA: 3.82 / 4.00 (Outstanding Graduate)',
              highlights: ''
            }
          ]
        },
        {
          id: 'sec_internship',
          type: 'experience',
          visible: true,
          titleZh: '实习经历',
          titleEn: 'INTERNSHIP EXPERIENCE',
          items: [
            {
              id: 'exp_en_1',
              company: 'ByteDance (Lark Collaboration Suite)',
              role: 'Software Engineer Intern, Web & AI',
              date: 'May 2025 – Oct 2025',
              location: 'Shanghai',
              highlights: 'Re-architected streaming Markdown renderer with incremental diffing and virtualized viewport, cutting long-document TTI by **42%**.\nDesigned context-aware prompt templates and client state caching, lifting daily AI writing acceptance rate from 21% to **34%**.\nBuilt automated performance regression checks and **18 shared UI primitives**, reducing feature delivery effort across 3 teams by 30%.'
            },
            {
              id: 'exp_en_2',
              company: 'Tencent (WeChat Pay Data Platform)',
              role: 'Full-Stack Software Engineer Intern',
              date: 'Jun 2024 – Nov 2024',
              location: 'Shenzhen',
              highlights: 'Engineered merchant risk analytics dashboards in TypeScript & Go; optimized query aggregation pipeline, reducing P99 latency from 1.4s to **280ms**.\nDelivered asynchronous CSV/Excel export workers handling 1M+ transaction rows reliably for **600+ internal risk analysts**.'
            }
          ]
        },
        {
          id: 'sec_projects',
          type: 'projects',
          visible: true,
          titleZh: '项目经历',
          titleEn: 'PROJECTS',
          items: [
            {
              id: 'prj_en_1',
              name: 'DocFlow — Citation-Aware RAG Knowledge Workspace',
              role: 'Creator & Lead Engineer',
              date: 'Dec 2024 – Apr 2025',
              link: 'github.com/alexlin-dev/docflow',
              highlights: 'Implemented hybrid retrieval (BM25 + dense vector search) with sentence-level citation highlighting, achieving **91.5% Top-3 accuracy**.\nAdopted by **1,200+ researchers** with **680+ GitHub stars**; engineered offline-first caching for instant PDF inspection.'
            },
            {
              id: 'prj_en_2',
              name: 'LiteGrid — Collaborative Canvas Spreadsheet Engine',
              role: 'Core Systems Developer',
              date: 'Nov 2023 – Apr 2024',
              link: '',
              highlights: 'Built layered HTML5 Canvas rendering and CRDT real-time sync sustaining **60 FPS** scrolling across **100,000+ cells**.'
            }
          ]
        },
        {
          id: 'sec_skills',
          type: 'skills',
          visible: true,
          titleZh: '个人技能',
          titleEn: 'TECHNICAL SKILLS',
          items: [
            {
              id: 'skl_en_1',
              category: 'Languages',
              details: 'TypeScript, JavaScript (ES6+), Python, Go, SQL, HTML5/CSS3'
            },
            {
              id: 'skl_en_2',
              category: 'Frameworks & Infra',
              details: 'React, Next.js, Vue, Node.js, FastAPI, PostgreSQL, Redis, Docker, GitHub Actions'
            },
            {
              id: 'skl_en_3',
              category: 'Languages (Spoken)',
              details: 'Mandarin (Native), English (**IELTS 7.5**, Professional Working Proficiency)'
            }
          ]
        },
        {
          id: 'sec_awards',
          type: 'awards',
          visible: true,
          titleZh: '荣誉奖项与证书',
          titleEn: 'HONORS & AWARDS',
          items: [
            {
              id: 'awd_en_1',
              title: 'National Graduate Scholarship (Top 2%)',
              issuer: 'Ministry of Education',
              date: 'Nov 2024'
            },
            {
              id: 'awd_en_2',
              title: 'First Prize, National Collegiate Software Innovation Contest',
              issuer: 'CSIA',
              date: 'May 2023'
            }
          ]
        }
      ]
    };
  };

  CVApp.createBlankResume = function (lang, name) {
    var isEn = lang === 'en';
    return {
      id: CVApp.uid('res'),
      name: (name || '').trim() || (isEn ? 'Untitled Resume (EN)' : '未命名简历'),
      updatedAt: Date.now(),
      settings: {
        template: 'modern',
        language: isEn ? 'en' : 'zh',
        accentColor: '#1E3A8A',
        density: 'standard',
        fontStyle: 'sans',
        showAvatar: false
      },
      basics: {
        name: isEn ? 'Your Name' : '你的姓名',
        title: isEn ? 'Target Role / Title' : '求职意向 / 职位头衔',
        phone: '',
        email: '',
        location: '',
        website: '',
        extra: '',
        avatar: ''
      },
      sections: [
        {
          id: 'sec_summary',
          type: 'summary',
          visible: true,
          titleZh: '个人总结',
          titleEn: 'SUMMARY',
          content: ''
        },
        {
          id: 'sec_education',
          type: 'education',
          visible: true,
          titleZh: '教育背景',
          titleEn: 'EDUCATION',
          items: [CVApp.createEmptyItem('education')]
        },
        {
          id: 'sec_internship',
          type: 'experience',
          visible: true,
          titleZh: '实习经历',
          titleEn: 'INTERNSHIP EXPERIENCE',
          items: [CVApp.createEmptyItem('experience')]
        },
        {
          id: 'sec_projects',
          type: 'projects',
          visible: true,
          titleZh: '项目经历',
          titleEn: 'PROJECT EXPERIENCE',
          items: [CVApp.createEmptyItem('projects')]
        },
        {
          id: 'sec_skills',
          type: 'skills',
          visible: true,
          titleZh: '个人技能',
          titleEn: 'SKILLS',
          items: [CVApp.createEmptyItem('skills')]
        },
        {
          id: 'sec_awards',
          type: 'awards',
          visible: false,
          titleZh: '荣誉奖项与证书',
          titleEn: 'HONORS & CERTIFICATIONS',
          items: [CVApp.createEmptyItem('awards')]
        }
      ]
    };
  };

  CVApp.createDefaultStore = function () {
    var zh = CVApp.createChineseSampleResume();
    var en = CVApp.createEnglishSampleResume();
    return {
      activeResumeId: zh.id,
      resumes: [zh, en]
    };
  };
})(window.CVApp = window.CVApp || {});
