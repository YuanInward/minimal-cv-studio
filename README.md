# Minimal CV Studio

> 极简单栏双语简历生成器 · Minimalist Single-Column Bilingual CV Generator

**🌐 在线立即使用 / Live Demo**：[https://yuaninward.github.io/minimal-cv-studio/](https://yuaninward.github.io/minimal-cv-studio/)
（无需登录或安装，数据仅保存在访问者本地浏览器 `localStorage`，安全且互不干扰）

一款**零构建依赖、纯前端离线可用**的极简简历制作网页工具。内置 **5 套 100% ATS 友好的纯单栏简约模版**，支持左侧结构化实时编辑与右侧 A4 纸张所见即所得预览，并可通过浏览器原生矢量打印导出超高清、文字可选中的专业 PDF 简历。

---

## 核心特性 / Key Features

- **5 套差异化纯单栏简约模版（ATS-Friendly）**
  - **经典学院（Classic Academic）**：居中抬头 + 通栏细线分隔，高信息密度 LaTeX / 投行学术风格
  - **现代科技（Modern Tech）**：左对齐大姓名 + 主色双层标题底线 + 联系方式图标，干练互联网风格
  - **浅灰通栏（Soft Ribbon）**：柔和主题色通栏底条 + 左侧强调竖线，HR 3 秒快速扫视最友好
  - **极简竖线（Minimal Accent）**：抬头左竖标 + 延伸细线 + 经历要点微缩引导线，结构层次分明
  - **留白编辑（Editorial Minimal）**：左右分置抬头 + 顶线拉距标题，现代纸质出版物呼吸感
- **中英双语兼容 & 可选证件照**
  - 一键切换简历模块标题语言（`中文` ↔ `EN`），内置中文与英文两套单页 A4 高质量示例简历
  - 支持上传证件照（前端自动按 3:4 比例居中裁切并压缩），随时一键显示或隐藏
- **轻量实用排版微调**
  - 6 种低饱和主题强调色（曜石黑 / 深海蓝 / 松石绿 / 岩板灰 / 勃艮第红 / 青黛蓝）
  - 3 档间距密度（紧凑 / 标准 / 舒展）+ 无衬线 / 衬线字体切换 + 实时 **A4 分页参考虚线**与一页纸篇幅提示
- **灵活模块化与高效编辑**
  - 内置基本信息、个人总结、教育背景、实习经历、项目经历、个人技能、荣誉奖项与证书，支持**新增自定义板块**
  - 所有板块支持上下调序、一键隐藏/显示及直接修改标题；经历描述支持每行自动生成圆点列表与 **`⌘B` / `Ctrl+B`（`**加粗**`）局部高亮**
- **本地自动保存、多版本切换与高清矢量 PDF**
  - 支持多份简历新建 / 复制 / 重命名 / 切换，实时保存至浏览器 `localStorage`，支持 JSON 导入导出备份
  - 深度定制 `@media print` A4 打印样式，导出的 PDF 文字可复制、体积小、防标题孤行与条目截断

---

## 快速开始 / Quick Start

### 方式一：在线使用（GitHub Pages）
直接打开在线链接即可开始制作和导出简历：[https://yuaninward.github.io/minimal-cv-studio/](https://yuaninward.github.io/minimal-cv-studio/)
所有简历数据均保存在访问者本地浏览器中，隐私安全、多人同时访问互不干扰。

### 方式二：本地离线运行
无需安装 Node.js 或任何构建工具：
1. 下载或克隆本仓库代码
2. 直接双击 `index.html` 在浏览器中打开使用；或在项目根目录运行：
   ```bash
   python3 -m http.server 8765
   ```
   然后访问 `http://localhost:8765`

---

## 导出高清 PDF 建议 / PDF Export Tips

点击页面右上角 **「导出高清 PDF」** 后，在浏览器打印弹窗中确认：
1. **目标打印机**：选择「另存为 PDF / Save as PDF」
2. **纸张尺寸**：选择 `A4`，边距保持默认
3. **更多设置**：**取消勾选**「页眉和页脚」，**勾选**「背景图形」（以保留浅灰通栏与主题色点缀）

---

## 目录结构 / Project Structure

```text
minimal-cv-studio/
├── index.html          # 主界面骨架
├── css/
│   ├── app.css         # 左右分栏工作台与工具栏样式
│   ├── templates.css   # A4 规格、3 档密度与 5 套纯单栏模版样式
│   └── print.css       # 原生矢量 PDF 打印与分页保护规则
├── js/
│   ├── defaults.js     # 模版/配色定义与中英双语默认示例数据
│   ├── state.js        # 多简历管理、模块化 CRUD 与 JSON 备份
│   ├── render.js       # 安全转义渲染、**加粗** 解析与 A4 分页测量
│   ├── editor.js       # 左侧无失焦编辑器、快捷键加粗与证件照压缩
│   └── app.js          # 工具栏交互、预览自适应缩放与弹窗逻辑
├── .gitignore
└── README.md
```
