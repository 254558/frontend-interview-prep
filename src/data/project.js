export const projectQuestions = [
  {
    id: 'project-01',
    category: 'project',
    q: {
      en: 'How would you design a complex approval-flow component (for example ProcessApproval + ProcessStatus) with states like draft, pending, in progress, rejected, and completed?',
      zh: '如何设计一个复杂的审批流组件（如 ProcessApproval + ProcessStatus），包含草稿、待审批、审批中、已驳回、已办结等状态？',
    },
    a: {
      en: `**Model the workflow as a config-driven state machine.**

- Define one \`STATUS\` enum: \`draft\`, \`pending\`, \`inProgress\`, \`rejected\`, \`completed\`.
- Keep a central config map: label, color, icon, allowed actions, next states, and who can act.
- \`ProcessStatus\` renders the steps and progress from the enum and config; \`ProcessApproval\` renders action buttons based on the allowed actions for the current status.
- Treat the server status as the single source of truth; derive progress and steps instead of duplicating them in local state.
- Put transition rules in one pure function — \`getNextStatus(current, action)\` — and cover it with unit tests.
- Handle loading, error, and permission states, and keep an audit history for long approval chains.`,
      zh: `**用配置驱动的状态机来建模整个流程。**

- 统一定义一个 \`STATUS\` 枚举：\`draft\`、\`pending\`、\`inProgress\`、\`rejected\`、\`completed\`。
- 集中维护配置表：文案、颜色、图标、可执行操作、下一状态、哪些角色可操作。
- \`ProcessStatus\` 只根据状态和配置渲染进度/步骤；\`ProcessApproval\` 根据当前状态允许的操作渲染按钮。
- 以服务端返回的状态为唯一数据源，进度和步骤由状态派生，不要在本地 state 里再存一份。
- 用一个纯函数 \`getNextStatus(current, action)\` 管理状态流转，并加单元测试。
- 处理好加载、错误和权限状态；长审批链保留操作/审批历史。`,
    },
  },
  {
    id: 'project-02',
    category: 'project',
    q: {
      en: 'How do you optimize a large form or a big data table?',
      zh: '大表单或大数据表格怎么优化？',
    },
    a: {
      en: `**Table**: virtualize rows so only the visible window is rendered; use server-side pagination or cursor pagination; keep cells lightweight; memoize row/cell components; use stable keys.

**Form**: isolate field state (react-hook-form or uncontrolled fields) so typing does not re-render the whole form; split into sections or steps; debounce expensive validation; lazy-load heavy editors; avoid duplicating derived data in state.

**Both**: profile first, keep updates immutable but cheap, and move heavy computation to a Web Worker when necessary.`,
      zh: `**表格**：行虚拟化，只渲染可见区域；使用服务端分页或游标分页；单元格逻辑尽量轻；对行/单元格组件做 memo；使用稳定的 key。

**表单**：把字段状态隔离（react-hook-form 或非受控字段），避免输入一个字就重渲染整个表单；拆分区块或分步；昂贵校验做防抖；重型编辑器懒加载；不要把派生数据重复存进 state。

**通用**：先用 Profiler 定位；保持不可变更新但更新成本要低；计算量大时放进 Web Worker。`,
    },
  },
  {
    id: 'project-03',
    category: 'project',
    q: {
      en: 'How do you render high-frequency real-time data smoothly (for example an AGV monitoring dashboard)?',
      zh: '高频实时数据如何流畅渲染（例如 AGV 监控大屏）？',
    },
    a: {
      en: `- Don't call \`setState\` for every message. Store the latest positions in a \`ref\` or buffer.
- Update the UI in a \`requestAnimationFrame\` loop with batching or throttling (for example at 60fps or lower).
- For many moving elements, render with **Canvas / WebGL** instead of thousands of DOM nodes, and separate static and dynamic layers.
- Use a state machine for connection states (online, reconnecting, timeout) so the UI stays consistent.
- Clean up sockets, timers, and rAF in \`useEffect\` cleanup; reconnect with backoff; measure FPS and memory.`,
      zh: `- 不要每条消息都 \`setState\`，把最新位置存在 \`ref\` 或缓冲区里。
- 用 \`requestAnimationFrame\` 循环批量更新 UI，做节流/合并（例如 60fps 或更低）。
- 大量运动元素用 **Canvas / WebGL** 渲染，而不是几千个 DOM 节点，并拆分静态层和动态层。
- 用状态机管理连接状态（在线、重连中、超时），保持界面状态一致。
- 在 \`useEffect\` 清理函数里释放 socket、定时器和 rAF；断线重连加退避；关注帧率和内存。`,
    },
  },
  {
    id: 'project-04',
    category: 'project',
    q: {
      en: 'How do you troubleshoot a production issue or a slow page?',
      zh: '线上问题或页面变慢时，你如何排查？',
    },
    a: {
      en: `1. **Confirm impact and contain**: roll back or disable the feature flag if users are affected.
2. **Reproduce and measure**: check errors and logs, Network timings, Performance panel, Lighthouse, and React Profiler.
3. **Find the bottleneck**: network waterfall, bundle size, slow API, long tasks, layout thrashing, memory leaks (listeners, timers, detached nodes).
4. **Fix and verify**: make a small targeted fix, test it, and monitor metrics and errors after release.
5. **Follow up**: write a short postmortem with root cause and prevention (alerts, tests, limits).`,
      zh: `1. **确认影响并止损**：如果用户已受影响，先回滚或关闭功能开关。
2. **复现与度量**：看报错和日志、Network 耗时、Performance 面板、Lighthouse、React Profiler。
3. **定位瓶颈**：网络瀑布、包体积、接口慢、长任务、布局抖动、内存泄漏（监听器、定时器、游离节点）。
4. **修复与验证**：做小范围针对性修复，测试，并在发布后盯指标和错误。
5. **复盘**：写简短复盘，记录根因和预防措施（告警、测试、限制）。`,
    },
  },
]
