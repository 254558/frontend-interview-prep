export const behavioralQuestions = [
  {
    id: 'behavioral-01',
    category: 'behavioral',
    q: {
      en: 'Tell me about yourself.',
      zh: '请做一个自我介绍。（英文面试）',
    },
    a: {
      en: `Hi, I'm Zhang Shuai. I have over three years of frontend development experience, mainly working with Vue 2/3, React 18, and TypeScript. I've worked on large enterprise projects, including Huawei's data governance platform, where I led a micro-frontend split using micro-app, and a React component library for NetEase, where I built reusable animated components with a shared requestAnimationFrame scheduler.

I also independently built several products, including ClutterCut, an Electron + React 18 local-first AI memory assistant, and a Three.js 3D bead design platform built with React 18 and TypeScript. I'm comfortable with TypeScript and Canvas/WebGL performance optimization, and I'm especially interested in AI visualization and 3D interaction — which is why this role is a great match for me.`,
      zh: `你好，我是张帅，有三年以上前端开发经验，主要使用 Vue 2/3、React 18 和 TypeScript。我做过大型企业项目，包括华为数据治理平台，负责用 micro-app 做微前端拆分；也做过网易的 React 桌面端组件库，用统一的 requestAnimationFrame 调度器实现可复用的动画组件。

我还独立做过几个产品：ClutterCut（Electron + React 18 的本地优先 AI 记忆助手），以及一个基于 React 18 + TypeScript + Three.js 的 3D 拼豆设计平台。我熟悉 TypeScript 和 Canvas/WebGL 性能优化，对 AI 可视化和 3D 交互很感兴趣，这也是我觉得这个岗位非常匹配的原因。`,
    },
  },
  {
    id: 'behavioral-02',
    category: 'behavioral',
    q: {
      en: 'Why are you interested in this role / Why HSBC?',
      zh: '为什么对这个岗位感兴趣？为什么选择汇丰？',
    },
    a: {
      en: `I'm interested in HSBC because it's a global bank with a strong engineering environment and international collaboration. I want to work on large-scale enterprise applications, use React and TypeScript at scale, and keep improving my English communication in a real project.

This role also combines enterprise frontend work with AI visualization and 3D interaction, which is exactly the area I've been building in — from Canvas high-frequency rendering to Three.js 3D projects and AI-assisted tools.`,
      zh: `我对汇丰感兴趣，因为它是全球性银行，有很强的工程环境和国际化协作氛围。我希望参与大规模企业级应用的开发，在真实项目中大规模使用 React 和 TypeScript，同时持续提升自己的英语沟通能力。

这个岗位还结合了企业级前端与 AI 可视化、3D 交互，而这正是我一直在做的方向——从 Canvas 高频渲染到 Three.js 3D 项目，再到 AI 辅助工具。`,
    },
  },
  {
    id: 'behavioral-03',
    category: 'behavioral',
    q: {
      en: 'Tell me about a challenging project or architecture decision.',
      zh: '讲一个你做过的最有挑战性的项目或架构决策。',
    },
    a: {
      en: `A challenging project was Huawei's data governance platform. We split a large system into four sub-applications — catalog, quality, standard, and lineage — using micro-app with a Vue 3 main shell. The main challenge was state isolation and duplicate SDKs across sub-applications, so we centralized shared state in the shell and let the sub-applications keep independent tech stacks.

I also went into the Java backend and replaced offset pagination with cursor-based pagination plus a composite index, because deep pagination was the real cause of frontend lag. The result was faster loading, smaller bundle duplication, and a safer permission model.`,
      zh: `比较有挑战的是华为数据治理平台。我们用 micro-app + Vue 3 主壳，把一个大系统拆成了目录、质量、标准、血缘四个子应用。主要难点是子应用之间的状态隔离和 SDK 重复加载；我们把共享状态收敛到主壳，同时让子应用保持各自独立的技术栈。

我还深入 Java 后端，把 offset 分页改成游标分页并加了联合索引，因为深分页才是前端卡顿的真正原因。最终加载变快、包重复减少，权限模型也更安全。`,
    },
  },
  {
    id: 'behavioral-04',
    category: 'behavioral',
    q: {
      en: 'Tell me about a time you disagreed with someone at work. How did you handle it?',
      zh: '讲一次你工作中和别人意见不一致的经历，你是怎么处理的？',
    },
    a: {
      en: `In the data governance project, some teammates were concerned that changing the pagination API could break existing callers. Instead of arguing, I brought performance data and proposed an additive API contract, old/new dual-run comparison, and gradual rollout by caller. We tested the result together and released it safely.

My approach is to focus on the problem and the evidence, not on winning the argument.`,
      zh: `在数据治理项目中，有同事担心修改分页接口会破坏已有的调用方。我没有争论，而是拿出性能数据，并提出接口只增不改、新旧版本双跑对比、按调用方灰度发布。我们一起验证结果，最终安全上线。

我的原则是聚焦问题和证据，而不是争输赢。`,
    },
  },
  {
    id: 'behavioral-05',
    category: 'behavioral',
    q: {
      en: 'Tell me about a time you failed or made a mistake. What did you learn?',
      zh: '讲一次你失败或犯错的经历，你学到了什么？',
    },
    a: {
      en: `Early in my career, I spent time optimizing frontend rendering when a large table was slow, but the real bottleneck was the backend query. I optimized the wrong layer before measuring the whole request flow.

After that, I always profile end-to-end first and validate assumptions with data before making a large change.`,
      zh: `职业早期，遇到大表格卡顿，我花了很长时间优化前端渲染，结果真正的瓶颈在后端查询——我在没有测完整链路之前优化了错误的层。

从那以后，我做较大改动前都会先端到端地做性能分析，用数据验证假设。`,
    },
  },
  {
    id: 'behavioral-06',
    category: 'behavioral',
    q: {
      en: 'Do you have any questions for us?',
      zh: '你有什么想问我们的吗？',
    },
    a: {
      en: `Yes — could you tell me what a typical project and day look like for this role? How is the frontend team structured, and what React version and toolchain do you use? What are the key criteria for evaluating the six-month probation? How does the team work with the bank's side on requirements and releases?`,
      zh: `有的。想了解一下这个岗位典型的项目和日常工作是什么样的？前端团队如何分工，使用什么 React 版本和工具链？六个月试用期的评估标准是什么？团队在需求和发布方面如何与银行侧协作？`,
    },
  },
  {
    id: 'behavioral-07',
    category: 'behavioral',
    q: {
      en: 'What is the hardest or most memorable problem you have solved?',
      zh: '你解决过最难或者最令你印象深刻的问题是什么？',
    },
    a: {
      en: `Use STAR and pick a problem where the challenge and **your personal contribution** are clear.

> **Situation:** In the AGV monitoring dashboard project, devices sent high-frequency position and status data. Updating React state for every message caused lag and dropped frames.
>
> **Task:** I needed to keep the dashboard smooth and accurate in real time.
>
> **Action:** I profiled the bottleneck, moved high-frequency updates out of React state into refs and a buffer, rendered moving elements with Canvas in a requestAnimationFrame loop, and separated static and dynamic layers. I also added a state machine for heartbeat timeout, disconnection, and recovery.
>
> **Result:** The dashboard stayed around 60fps under heavy data traffic, and connection problems became predictable and easier to recover from.

Pick a real example from your own experience; the goal is to show how you think and what you did — don't overstate the result.`,
      zh: `用 STAR 回答，选一个挑战明确、并且能体现**你个人贡献**的问题。

> **Situation:** 在 AGV 监控大屏项目中，设备会高频推送位置和状态数据。每条消息都更新 React state 会导致页面卡顿、掉帧。
>
> **Task:** 我需要让大屏在实时数据下保持流畅和准确。
>
> **Action:** 我先做性能分析定位瓶颈，把高频更新从 React state 移到 ref 和缓冲区；用 Canvas + requestAnimationFrame 循环渲染运动元素，并拆分静态层和动态层；还加了状态机处理心跳超时、断连和恢复。
>
> **Result:** 大屏在高频数据下保持约 60fps，连接异常也变成可预期、可恢复的状态。

讲自己真实的例子，重点是展示你的思路和具体动作，不要夸大结果。`,
    },
  },
  {
    id: 'behavioral-08',
    category: 'behavioral',
    q: {
      en: 'Why should we hire you?',
      zh: '为什么我们要录用你？',
    },
    a: {
      en: `Use **three strengths + proof**: experience, performance, ownership.

> I believe I'm a strong fit for three reasons. First, I have over three years of frontend experience with both Vue 3 and React 18 in large enterprise projects. Second, I've solved real performance problems — for example, high-frequency rendering on a Canvas dashboard and a shared requestAnimationFrame scheduler in a React component library. Third, I can own work end-to-end: I've independently built and launched products like ClutterCut and a Three.js 3D design platform. I'm also comfortable reading English docs and explaining technical decisions, and I learn new technologies quickly.

Tailor the strengths to the job description and keep it under one minute.`,
      zh: `用 **三个优势 + 证据** 来回答：经验、性能优化、端到端负责。

> 我认为自己有三个匹配点。第一，我有三年以上前端经验，在大型企业项目中同时做过 Vue 3 和 React 18。第二，我解决过真实的性能问题——例如 Canvas 大屏的高频渲染，以及 React 组件库里的统一 requestAnimationFrame 调度器。第三，我能端到端负责：独立做过并上线 ClutterCut 和 Three.js 3D 设计平台。我也能阅读英文文档、清楚说明技术方案，并且学习新技术很快。

根据岗位 JD 调整重点，控制在一分钟以内。`,
    },
  },
  {
    id: 'behavioral-09',
    category: 'behavioral',
    q: {
      en: 'What is your greatest achievement?',
      zh: '你目前最大的成就是什么？',
    },
    a: {
      en: `Use STAR and pick something related to the job, with a measurable result.

> **Situation:** In the React component library project, many animated components each ran their own animation loop, which caused jank when many instances were mounted.
>
> **Task:** I needed to keep animations smooth without breaking existing component APIs.
>
> **Action:** I built a shared requestAnimationFrame scheduler so components only register tasks, added cleanup checks for event listeners, rAF, and IntersectionObserver, and added SSR-safe fallbacks.
>
> **Result:** Multiple animated components could run without stacking jank, and memory leaks and SSR issues became much easier to prevent.

You can also mention independently launched products like ClutterCut or the Three.js 3D platform to show ownership and learning ability.`,
      zh: `用 STAR 回答，选和岗位相关的成就，并给出可衡量的结果。

> **Situation:** 在 React 组件库项目中，很多动画组件各自运行动画循环，实例多了就会叠加卡顿。
>
> **Task:** 我需要在不破坏现有组件 API 的前提下让动画保持流畅。
>
> **Action:** 我实现了统一的 requestAnimationFrame 调度器，组件只负责注册任务；同时补充事件监听、rAF、IntersectionObserver 的清理检查，并加上 SSR 安全兜底。
>
> **Result:** 多个动画组件同时运行也不会叠加卡顿，内存泄漏和 SSR 问题也更容易预防。

也可以提独立上线的 ClutterCut 或 Three.js 3D 平台，体现自主负责和学习能力。`,
    },
  },
  {
    id: 'behavioral-10',
    category: 'behavioral',
    q: {
      en: 'Where do you see yourself in 3–5 years?',
      zh: '你未来 3–5 年的职业规划是什么？',
    },
    a: {
      en: `Show a plan that is ambitious, realistic, and connected to the company:

- **Year 1**: learn the team's tech stack, business, and engineering workflow quickly; deliver high-quality code and hit the probation goals.
- **Year 2–3**: own modules or features independently, improve performance and engineering quality, and mentor new teammates.
- **Year 3–5**: become a senior frontend engineer / tech lead, contribute to architecture decisions, and go deeper into an area such as performance, visualization, or AI interaction.

Avoid "I want to be a manager in one year" or "I haven't thought about it"; show you want to grow **with the business**.`,
      zh: `给出一个既有目标又务实的规划，并与公司发展结合：

- **第 1 年**：快速熟悉团队技术栈、业务和工程流程，交付高质量代码，达成试用期目标。
- **第 2–3 年**：独立负责模块或功能，提升性能与工程质量，并帮助带新人。
- **第 3–5 年**：成长为高级前端 / 技术负责人，参与架构决策，在性能、可视化或 AI 交互等方向深入。

不要说"我想一年内当经理"或"还没想过"，要体现你希望**和业务一起成长**。`,
    },
  },
  {
    id: 'behavioral-11',
    category: 'behavioral',
    q: {
      en: 'Why are you leaving your current job / why are you looking for a new opportunity?',
      zh: '为什么离职 / 为什么考虑新机会？',
    },
    a: {
      en: `Keep it positive, brief, and honest — never criticize your current employer or manager.

Good reasons to mention:
- Looking for a larger platform with more complex frontend architecture and international collaboration.
- Want to use React and TypeScript at scale and work on AI visualization / 3D interaction.
- Current project's tech direction or business scope no longer matches your long-term goals.
- Relocation or personal reasons (keep it brief).

> My current role has given me solid experience in Vue, React, and large enterprise projects, and I'm grateful for it. I'm now looking for a platform with stronger frontend architecture and broader international projects, where I can grow into a senior frontend engineer. Your team's focus on React and AI/3D interaction is exactly what I'm looking for.

Finish by connecting back to **why this new role** is the right move.`,
      zh: `保持积极、简短、诚实——不要抱怨现任公司或领导。

可以说的原因：
- 希望去更大的平台，参与更复杂的前端架构和国际化协作。
- 希望在大规模项目中使用 React 和 TypeScript，并接触 AI 可视化 / 3D 交互方向。
- 现在项目的技术方向或业务范围和自己的长期目标不太匹配。
- 搬迁或个人原因（简短带过）。

> 现在的工作让我在 Vue、React 和大型企业项目方面积累了扎实经验，我很感激。我希望去一个前端架构更强、国际项目更多的平台，成长为高级前端工程师。贵团队在 React 以及 AI/3D 交互方向的重点，正是我想找的方向。

最后收回到**为什么这个新岗位适合你**。`,
    },
  },
  {
    id: 'behavioral-12',
    category: 'behavioral',
    q: {
      en: 'What are your salary expectations?',
      zh: '你的期望薪资是多少？',
    },
    a: {
      en: `- **Do research first**: know the local market range for similar frontend roles (base + bonus + benefits).
- **Give a range, not a single number**, and emphasize flexibility based on responsibilities.
- **Ask about the structure**: base salary, performance bonus, allowances, and probation terms.
- **Ask about the budget if needed**, but don't be evasive — give a clear range when asked.

> Based on the market and my three-plus years of frontend experience with Vue and React, I'm looking for a monthly package around [X–Y]K. I'm flexible depending on the overall package and the responsibilities of the role. Could you share the salary structure and review cycle for this position?

Be confident and polite; don't undersell yourself or give an unrealistically high number.`,
      zh: `- **先做调研**：了解当地同类前端岗位的薪资区间（底薪 + 奖金 + 福利）。
- **给区间而不是一个数字**，并说明会根据职责灵活调整。
- **问清结构**：底薪、绩效奖金、补贴和试用期条款。
- **必要时可以先问预算**，但不要回避问题——被问到时给出清晰区间。

> 结合市场行情和我三年多 Vue / React 前端经验，我期望的月薪总包在 [X–Y]K 左右。具体可以根据整体薪资结构和岗位职责商量。方便介绍一下这个岗位的薪资结构和调薪周期吗？

态度自信礼貌，既不要低估自己，也不要报价过高。`,
    },
  },
  {
    id: 'behavioral-13',
    category: 'behavioral',
    q: {
      en: 'What are your strengths and weaknesses?',
      zh: '你的优点和缺点是什么？',
    },
    a: {
      en: `**Strengths (pick 2–3 relevant to frontend)**
- Both Vue and React experience in large enterprise projects
- Performance optimization: Canvas/WebGL, rendering pipelines, React re-render issues
- End-to-end ownership: from design and implementation to testing and deployment
- Quick learner: picked up Electron, Three.js, and SwiftUI for side projects
- Reading English docs and explaining technical decisions clearly

**Weakness (honest, job-related, with an action)**
- Example 1: "I used to start optimizing before measuring. Now I always profile end-to-end first and validate the assumption with data before making a big change."
- Example 2 (for an English interview): "My spoken English is still improving, so I read English docs daily and practice explaining my architecture decisions clearly. I summarize action items in meetings to make sure I understand."

Avoid "I'm a perfectionist"; show a real improvement.`,
      zh: `**优点（选 2–3 个和前端相关的）**
- 在大型企业项目中同时有 Vue 和 React 经验
- 性能优化：Canvas/WebGL、渲染管线、React 重复渲染问题
- 端到端负责：从方案设计、实现到测试和部署
- 学习快：为了做独立项目自学 Electron、Three.js、SwiftUI
- 能读英文文档，并清楚表达技术方案

**缺点（真实、和岗位相关，并说明改进行动）**
- 示例 1："以前我还没测量就开始优化。现在我一定会先端到端做性能分析，用数据验证假设再动手。"
- 示例 2（英文面试可用）："我的口语还在提升，所以我每天读英文文档，并练习清楚讲解自己的架构决策；开会时会总结 action items 确认自己理解正确。"

不要说"我太追求完美"，给出真实的改进例子。`,
    },
  },
  {
    id: 'behavioral-14',
    category: 'behavioral',
    q: {
      en: 'How do you handle pressure or a tight deadline?',
      zh: '压力大或者时间很紧的时候，你怎么应对？',
    },
    a: {
      en: `**A calm process**
- Clarify the goal and the deadline; separate must-have from nice-to-have.
- Focus on the highest-risk core path first and deliver it in small milestones.
- Communicate early: give progress updates and raise risks before they become problems.
- Measure and verify with data instead of guessing.

> Example: In the AGV dashboard project, we had to deliver a real-time view under a tight deadline with high-frequency hardware data. I focused on the core path first — stable rendering, frame rate, and recovery from connection failures — used a clear state machine for abnormal states, and validated it with real data. By delivering the core first and keeping the team updated, we shipped a stable dashboard on time.

Show that you stay organized under pressure, not just that you work overtime.`,
      zh: `**处理方式**
- 先明确目标和截止时间，区分必须做和可以延后的部分。
- 优先攻克风险最高的核心链路，拆成小里程碑交付。
- 尽早沟通：同步进展，在风险变成问题前提出来。
- 用数据度量验证，而不是靠猜。

> 示例：在 AGV 监控大屏项目中，我们用很紧的时间交付一个高频硬件数据的实时视图。我先集中做核心链路——稳定渲染、帧率和断连恢复——用清晰的状态机处理异常，并用真实数据验证。通过先交付核心功能、及时同步团队，我们按时上线了稳定的大屏。

要体现你在压力下有条理，而不只是"愿意加班"。`,
    },
  },
  {
    id: 'behavioral-15',
    category: 'behavioral',
    q: {
      en: 'How do you prioritize when several tasks are urgent?',
      zh: '多个任务同时紧急时，你怎么排优先级？',
    },
    a: {
      en: `- **Clarify impact and deadline** with the requester or manager; not everything urgent is equally important.
- **Separate urgent vs important**: a production incident or customer blocker first; polish and refactors later.
- **Make trade-offs visible**: tell the team what will be delayed if a new urgent task is added.
- **Pick the highest-risk item first** and break work into small deliverables so progress is visible.
- **Give early updates** and ask for help early if the timeline is at risk.
- **Afterward**: revisit the delayed work and adjust the plan.`,
      zh: `- **先确认影响和截止时间**：和需求方或主管确认，紧急不等于都同样重要。
- **区分紧急和重要**：线上故障或客户阻塞优先，打磨和重构可以稍后。
- **让取舍透明**：如果插入新的紧急任务，明确告诉团队哪些任务会延期。
- **先做风险最高的部分**，拆成小交付让进展可见。
- **尽早同步**，进度有风险就提前求助。
- **事后**：回头处理延后的任务并调整计划。`,
    },
  },
  {
    id: 'behavioral-16',
    category: 'behavioral',
    q: {
      en: 'How do you handle unclear or changing requirements?',
      zh: '需求不明确或者经常变更时，你怎么处理？',
    },
    a: {
      en: `- **Restate the goal in your own words** and confirm it with the requester.
- **Confirm acceptance criteria with examples**: what should happen, what are the edge cases.
- **Ask about constraints and priority**: deadline, performance, compatibility, and what can be cut.
- **Write a short summary in English** and share it back with the client and team.
- **Validate early with a prototype or milestone** instead of building everything before feedback.
- **Document decisions and changes**; explain the impact and trade-offs of each change clearly.`,
      zh: `- **用自己的话复述目标**，和需求方确认理解一致。
- **用例子确认验收标准**：正常流程是什么、边界情况怎么处理。
- **追问约束和优先级**：截止时间、性能、兼容性，以及哪些可以砍。
- **写一份简短的英文总结**，同步给客户和团队确认。
- **用小原型或里程碑尽早验证**，不要全部做完才拿反馈。
- **记录决策和变更**，每次变更的影响和取舍都讲清楚。`,
    },
  },
]
