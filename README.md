# LabCycle — iGEM Wiki 模板（实验室塑料回收）

一个**纯静态**的单页 iGEM Wiki 演示模板：只用 HTML + CSS + 少量原生 JavaScript，不需要安装任何软件、不需要联网、不需要构建步骤。

> 目前所有实验内容都标为 **Planned**（计划中），是一个“设计/方案型”模板，不包含任何编造的实验数据或访谈记录。

---

## 1. 如何打开预览

直接双击 `index.html`，用 Chrome / Edge / Firefox / Safari 打开即可。

页面结构（`LabCycle-wiki.zip` 解压后的 `LabCycle-wiki/` 文件夹；桌面上的 `LabCycle-微信群分享/` 只放群发用的 4 个成品文件和 `微信群发送文案.txt`；可编辑源码是桌面上的 `lab-plastic-recycle-wiki/` 文件夹）：

```
LabCycle-wiki/                ← 分享压缩包解压后的文件夹名
├── index.html                ← 可编辑源码：所有文字内容都在这里改
├── LabCycle-wiki.html        ← 单文件网页版（CSS/JS 已内联，可直接发给别人看）
├── LabCycle-wiki.pdf         ← 11 页 A4 PDF 预览版（手机微信直接点开）
├── LabCycle-封面预览.jpg      ← PDF 第 1 页预览图（群里可先发这张）
├── README.md                 ← 本说明
└── assets/
    ├── favicon.svg           ← 浏览器标签页小图标
    ├── css/style.css         ← 颜色、字体、布局（一般不用改）
    └── js/main.js            ← 移动端菜单 + 当前章节高亮（一般不用改）
```

> 改了 `index.html` 之后，`LabCycle-wiki.html` 和 `LabCycle-wiki.pdf` 不会自动跟着变，需要重新生成（可以让 Claude 帮你重新打包）。

三个电路图（PS 降解、苯甲酸途径、PHA 合成）已经**内嵌为 SVG** 写在 `index.html` 里，所以离线也能正常显示。

### 已做的检查（Chrome 实测）

- 7 个导航链接 + 页脚链接 + 返回顶部 + 正文引用跳转全部正常，点击后标题不会被顶部固定栏挡住。
- 320px–1920px 共 19 个宽度均无页面横向溢出；手机/平板菜单能正常开合（点击、Esc、点外部关闭）。
- 手机窄屏下，电路图和表格在各自框内左右滑动，不会把页面撑破。
- 纯静态、无动画库、无外部字体/CDN；禁用 JavaScript 时导航和正文仍然可见。
- 静态链接/锚点/资源检查、`node --check`、`html-validate` 均通过；浏览器控制台无报错。

> 说明：自动化测试脚本放在系统临时目录，不属于交付文件；以后修改后想复查，在浏览器里手动点一遍导航即可。

---

## 2. 页面包含哪些部分

| 导航 | 对应模板要求 | 位置（在 `index.html` 里搜索） |
| --- | --- | --- |
| 顶部 Hero | 项目名称 / 队名 / 组别 / 一句话简介 | `id="top"`、`class="hero"` |
| Project | Project Description 项目背景与意义 | `id="project"` |
| Design | Engineering Design (DBTL) 工程设计 + 3 张电路图 + Parts 表 | `id="design"` |
| Human Practices | Integrated Human Practices 整合人类实践 | `id="ihp"` |
| Revision | Feedback and Revision 反馈与方案调整 | `id="revision"` |
| Outlook | Conclusion and Next Steps 结论与展望 | `id="next-steps"` |
| Team | Team Attributions 成员贡献（已填 9 位成员：校区代码、年级、分工与简介） | `id="team"` |
| References | 参考文献 + 项目工作链接 | `id="references"` |

页面正文目前是**英文**（面向 iGEM 评审）。如果需要中文或中英双语，把对应英文段落换成中文即可，CSS 已包含中文字体回退（PingFang SC / Microsoft YaHei / Noto Sans）。

---

## 3. 怎么改内容（小白版）

用记事本、VS Code 等打开 `index.html`，用 `Ctrl + F` 搜索下面的关键词：

| 想改什么 | 搜索 / 操作 |
| --- | --- |
| 队名、组别 | 搜索 `[Team Name]`、`[Group]`（各出现 3 次：Hero、Project snapshot，以及第 89 行注释里 1 次，全部替换即可） |
| 项目名 LabCycle | 搜索 `LabCycle`，替换成正式项目名（含 `<title>`、meta description、导航品牌、Hero、页脚、版权行） |
| 去掉顶部黄色 “Template preview” 提示条 | 搜索 `demo-banner`，删除整个 `<div class="demo-banner" role="note"> … </div>` 区块（第 26–34 行有中文注释标记） |
| 去掉 Design 末尾的 “Template check” 黄色提示 | 搜索 `模板检查提示`，删除其下方整个提示区块；确认完 Parts 后再删 |
| 改 DBTL 四个阶段文字 | 搜索 `dbtl-grid`，每个卡片的标题、目标、条目、输出都在里面 |
| 改项目背景 / 观点 | 搜索 `id="project"`、`Our idea`、`Three design choices`、`Project snapshot` |
| 填 iHP 访谈记录 | 搜索 `Stakeholder engagement log`，把表格里的 `[e.g., Lab manager]`、`[Interview]`、`[Consultation]`、`[Site visit]` 和 `To be added` 等占位内容替换成真实记录（可复制 `<tr>` 增加行） |
| 填反馈/修订记录 | 搜索 `Feedback and revision log`，把三行示例替换成真实记录 |
| 改未来计划 | 搜索 `Suggested next steps`，修改三个 Phase 卡片和 `Open questions and risks` |
| 改 Team Attributions 成员卡片 | 搜索 `Team Attributions`，下方 `.card-grid` 里每位成员是一张 `<article class="info-card">`：`.info-card__tag` 写校区代码和年级，`<h3>` 写姓名，`.member-role` 写分工，最后一段是简介。改文字直接改标签内内容；加人时复制整张 `<article>…</article>` 即可。简介目前按分工写成，请每位成员自行确认或改成自己的话 |
| 增加/修改参考文献 | 搜索 `ref-list`。复制一个 `<li id="ref-xxx"> … </li>`，改 `id` 和文字；正文引用写成 `<a class="cite" href="#ref-xxx">作者, 年份</a>`。编号 `[1][2]…` 由 CSS 自动生成，按字母顺序插入即可 |
| 改电路图 | 每张图在 `<figure class="figure">` 内。以后想换成自己的图片：把 `assets/img/` 目录建出来放图片，然后把对应 `<div class="figure__canvas"> … </div>` 里的整个 `<svg>` 换成 `<img src="assets/img/ps-module.png" alt="PS 降解模块电路图说明">` 即可（宽度会自适应） |

### 加图片的简单约定

- 把图片放到 `assets/img/`，用相对路径引用，例如 `src="assets/img/team.jpg"`。
- 一定写 `alt`（图片内容描述）；纯装饰图写 `alt=""`。
- 目前没有用任何外链图片/字体，新增时也建议放在本地，避免 iGEM 审核时外链失效。

### 颜色 / 样式想微调

打开 `assets/css/style.css`，最上面的 `:root` 里是一组颜色变量（主色 `--teal-700`、背景 `--bg` 等），改这一处就能整体换色，不需要碰布局规则。

---

## 4. 还差什么信息（需要团队补充）

### A. 基本身份信息
- 正式 **Team Name**、**Group / Track**、最终项目名（暂用 LabCycle）。
- 队徽 / Logo（目前是通用回收箭头图标，可后续替换为 `assets/favicon.svg` 和页头 `.brand__mark` 里的 SVG）。
- Team Attributions：已按提供的名单填入 9 位成员（Sophia Xu、Cindy Xing、Zirong Sun、Henry Feng、Helen Hu、Lena Liang、Leo Shan、Caleb Wang、Patrick Luo），保留校区代码和年级，简介依据各自分工撰写；提交前请每位成员确认并补充/修改自己的简介。名单中没有第 10 位成员的信息，如果还有一位成员，复制一张卡片补上即可。

### B. 元件与电路需要核对（重要）
1. **链接更正**：提供的 `https://registry.igem.org/parts/bba-k863006henry` 无法打开（Registry 返回 400）。可用的条目是 **BBa_K863006**：`https://registry.igem.org/parts/bba-k863006`。页面已改用该链接并在 Design 末尾的 “Template check” 中说明。
2. **漆酶来源不一致**：电路图写的是 *Trametes versicolor* 漆酶，但 BBa_K863006 的注释是 *E. coli* 漆酶 ORF。请确认：用 BBa_K863006 的序列，还是换成 *T. versicolor* 漆酶对应的 Registry 元件 / 文献序列？确认后同步修改图注、Parts 表和提示文字。
3. **Peroxidase 来源**：已按 *Azotobacter beijerinckii*（*A. beijerinckii* HM121 对苯二酚过氧化物酶，Nakamiya et al., 1997）核对并补了文献；Du et al. 2022 研究的是来自 *Thermomonospora curvata* 和 *Nostocaceae* 的染料脱色过氧化物酶（DyP），不是同一种酶。请团队确认最终用哪种酶、来自哪个菌株/序列。
4. **SynPro16 启动子**与 **rrnB T1 终止子**：rrnB T1 对应 Registry 元件 **BBa_B0010**（T1 from *E. coli* rrnB，需确认就是构建里用的终止子）；SynPro16 暂未查到对应的 Registry Part，请补 Registry ID（若有）或提供序列/文献来源。
5. **两条独立路线（已按 Henry 的反馈修改，2026-12-23）**：苯乙烯线（styrene line，图 1：PS → styrene）和苯甲酸线（benzoate line，图 2–3：从 benzoate 开始 → β-ketoadipate → acetyl-CoA + succinyl-CoA → PHA）是**两条独立、平行的路线**，分别处理 PS-derived products：苯乙烯线把 PS 转化为 styrene，苯甲酸线以 benzoate（同为 PS-derived product）为起点转化为 PHA；不是一条 styrene → benzoate 的线性链，本设计也不使用 phenylacetate 路线。旧的“缺少 styrene → benzoate 一步”的提示已删除；Ward et al. (2005) 现在注明 CA-3 是经 phenylacetate 路线从苯乙烯积累 PHA、本设计不使用该路线。
6. **反应条件**：文献中 PS 降解依赖特定条件——Pujol et al. 2025 用漆酶–介体（HBT）体系处理胶体 PS 纳米颗粒；Du et al. 2022 用预氧化 PS + DyP/H₂O₂。请确认这些条件是否适合你们设计的菌株和两酶级联。
7. **phaC**：BBa_K125503 标注为来自 *Synechocystis* sp. PCC6803 的 phaC BioPlastic 途径，请确认这正是要在 *P. putida* 中表达的序列（若换成别的 phaC，同步换链接和图注）。
8. 若还有其他实际要用的元件/引物/菌株，可补进 Parts 表和 DBTL Build 阶段。
9. **通路基因与 PHA 前体（请团队核对，页面 Template check 已注明，暂未改图）**：
   - 图 2 的 β-ketoadipate 途径：标准途径中 **PcaD**（烯醇内酯水解酶）与 CatA、CatB、CatC 一起生成 β-ketoadipate，**PcaI** 与 PcaJ 组成 3-oxoadipate CoA 转移酶。目前图 2 把 PcaD 放在 PcaJ、PcaF 一组，且没有 PcaI；请确认最终基因列表后同步修改图注、Parts 表和图 2。
   - 图 3 的 PHA 前体来源：短链 PHA 从 acetyl-CoA 出发通常需要 **PhaA、PhaB**（*phaCAB*，Manoli et al., 2023），succinyl-CoA 走 TCA 循环而不是 PHA 前体；目前图 3 画的是 “Acetyl-CoA / Succinyl-CoA → Fatty Acid Biosynthesis → 3-Hydroxyacyl-CoA → PhaC”。请确认构建里是否还需要 phaA/phaB（或 PhaE 等），确认后再改图 3 和 Parts 表。

### C. 科学内容与边界
- 实验室塑料范围：目前聚焦 **聚苯乙烯（PS）培养皿/耗材**；是否也考虑 LDPE/PP/PET 等？如果只做 PS，最好在简介里点明。
- 菌株与安全：*P. putida* 具体菌株（如 KT2440）？BSL 等级、苯乙烯挥发毒性/密闭要求、耗材去污流程、废弃 PHA 是否可安全使用——这些需要 Safety 页面或 iHP 中补充。
- 产品定位：PHA 目标形态（胞内颗粒/回收聚合物）、大致产率目标、下游用途；判断“环境收益”的指标（碳足迹、能耗、成本）。
- 实际实验计划与时间表：目前 Phase 1–3 的周数是示例，请按真实实验安排修改。

### D. 实验数据与真实记录
- DBTL 每轮的真实日期、方法、结果、结论、失败与修复（当前全部是 “Planned” 占位）。
- 图表/数据文件/实验记录本链接（可放 `assets/img/` 或外链）。
- iHP：真实访谈对象（角色/机构）、日期、同意情况、访谈记录链接、得到的洞察、如何改变了设计。
- Feedback and Revision：真实的“实验/利益相关方/老师反馈 → 修改前 → 修改后 → 原因”记录。
- 结论部分需要根据真实数据重写，并说明局限与风险。

### E. 参考文献与链接
- 目前共 11 条来源（8 篇文献 + 3 个 Registry 元件：BBa_B0010、BBa_K125503、BBa_K863006），DOI / Registry 链接已逐条核对可解析；新增的 Nakamiya et al. (1997)、Harwood & Parales (1996) 的题录和 Du et al. (2022)、Pujol et al. (2025) 的卷期/文章号来自 Crossref，BBa_B0010 标题来自 iGEM Registry API。正式提交前请按 iGEM 要求统一引用格式，并确保正文每个科学论断都有出处。
- Canva 工作链接 `https://khsj.cn/mdfhxxp0tu3anwe` 会 301 跳转到 Canva 中国的 `/edit` 编辑页，匿名访问可能被拦截、通常需要团队登录；这是团队内部编辑链接，不要外传。请在 wiki freeze 前换成公开只读文件（PDF/公开画板）或删除。
- 若后续新增网页内容，请同步补充参考文献。

### F. 提交前清理
- 删除顶部 `demo-banner`、Design 末尾 “Template check” 提示、所有 `[方括号]` 占位符（如 `[Team Name]`、`[Group]`）和 “To be added / Planned” 占位（有真实进展后改成实际状态）。
- 检查页脚免责声明 “Items marked ‘Planned’…” 是否仍适用；更新或删除。
- 视当年 iGEM 要求，可能还需要额外页面（如 Safety、Parts、Results、Contribution、Education/Outreach 等）；本模板只覆盖你给的 8 段大纲。

---

## 5. 后续发布到 iGEM Wiki

iGEM 每年的 Wiki 提交方式和格式要求会有变化，**请以当年官方 Wiki 指南为准**。通常做法是：

1. 先把本模板当作定稿内容页（清理完占位符，检查链接）。
2. 按官方指南把 `index.html` + `assets/` 上传到 iGEM Wiki 服务器，或使用 iGEM 允许的方式嵌入；注意保持 HTML、CSS、SVG/图片的相对路径与上传后的目录结构一致。
3. 如果 iGEM 平台要求使用其 Wiki 模板/限制外部 CSS、JS，请按官方说明迁移；`assets/js/main.js` 只负责手机菜单与当前章节高亮，去掉后页面仍可正常阅读（CSS 里已做无 JS 回退）。
4. 上传后用手机和电脑各打开一次，重点点导航、表格、电路图和参考文献链接；在 wiki freeze 前删除模板提示与占位内容。
