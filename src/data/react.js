export const reactQuestions = [
  {
    id: 'react-01',
    category: 'react',
    q: {
      en: 'What are React Hooks, and what are the Rules of Hooks?',
      zh: '什么是 React Hooks？Hooks 的使用规则是什么？',
    },
    a: {
      en: `**Short answer:** Hooks let function components use state, side effects, refs and other React features without writing a class.

- Call Hooks only at the **top level** — never inside conditions, loops, or nested functions.
- Call Hooks only from **function components or custom Hooks** (names starting with \`use\`).
- They must run in the **same order** on every render, because React stores Hook state by call order.

Conditional Hooks or Hooks inside loops break that order and cause bugs like mixed-up state.`,
      zh: `**简短回答：** Hooks 让函数组件不写 class 也能使用 state、副作用、ref 等 React 特性。

- 只能在函数组件**顶层**调用，不能写在条件、循环或嵌套函数里。
- 只能在**函数组件或自定义 Hook**（以 \`use\` 开头）中调用。
- 每次渲染必须保持**相同的调用顺序**，因为 React 按调用顺序保存 Hook 状态。

条件调用或循环中调用会打乱顺序，导致状态错乱等问题。`,
    },
  },
  {
    id: 'react-02',
    category: 'react',
    q: {
      en: 'How do the useEffect dependency array, cleanup function, and StrictMode double-invocation work?',
      zh: 'useEffect 的依赖数组、清理函数，以及 StrictMode 下执行两次是怎么回事？',
    },
    a: {
      en: `- **No dependency array**: runs after every render.
- **\`[]\`**: runs once after mount; cleanup runs on unmount.
- **\`[a, b]\`**: re-runs when any dependency changes (compared with \`Object.is\`).
- **Cleanup**: return a function to clear timers, rAF loops, subscriptions, or event listeners.

In development, **StrictMode** runs setup → cleanup → setup to help catch missing cleanup. It only happens in dev, not production.

Keep effects for **external synchronization** (DOM APIs, network, subscriptions). For values derived from state or props, compute them during render (or with \`useMemo\`) instead of syncing them in an effect.`,
      zh: `- **不写依赖数组**：每次渲染后都执行。
- **\`[]\`**：只在挂载后执行一次，卸载时执行清理函数。
- **\`[a, b]\`**：任意依赖变化时重新执行（用 \`Object.is\` 比较）。
- **清理函数**：在 return 里返回一个函数，用来清除定时器、rAF、订阅或事件监听。

开发环境下 **StrictMode** 会执行 setup → cleanup → setup，帮助你发现遗漏的清理逻辑；只在开发环境发生，生产环境不会。

Effect 用来**同步外部系统**（DOM API、网络、订阅）。能从 state / props 直接算出来的值，就在渲染时计算（或用 \`useMemo\`），不要用 effect 再去同步一份 state。`,
    },
  },
  {
    id: 'react-03',
    category: 'react',
    q: {
      en: 'What is the difference between useMemo and useCallback? When should you use them?',
      zh: 'useMemo 和 useCallback 有什么区别？什么时候该用？',
    },
    a: {
      en: `- \`useMemo(fn, deps)\` caches the **result** of a computation.
- \`useCallback(fn, deps)\` caches the **function reference** itself. \`useCallback(fn, deps)\` is roughly the same as \`useMemo(() => fn, deps)\`.

They matter when the reference is observed:
- passing a stable callback or object to a \`React.memo\` child;
- using it as a dependency of another Hook (\`useEffect\`, \`useMemo\`);
- expensive derived calculations.

Don't memoize everything — it adds complexity and memory cost. Profile first and optimize the real bottleneck.`,
      zh: `- \`useMemo(fn, deps)\` 缓存**计算结果**。
- \`useCallback(fn, deps)\` 缓存**函数引用**。\`useCallback(fn, deps)\` 基本等价于 \`useMemo(() => fn, deps)\`。

当引用本身有意义时才需要：
- 把稳定的回调或对象传给 \`React.memo\` 子组件；
- 作为其他 Hook（\`useEffect\`、\`useMemo\`）的依赖；
- 计算开销确实很大的派生数据。

不要到处加 memo，会增加复杂度和内存成本。先用 Profiler 找到真正的瓶颈再优化。`,
    },
  },
  {
    id: 'react-04',
    category: 'react',
    q: {
      en: 'What is useRef used for?',
      zh: 'useRef 有什么用途？',
    },
    a: {
      en: `\`useRef\` gives you a mutable object with a stable \`.current\` property that persists across renders.

- **DOM access**: focus, scroll, or measure elements.
- **Mutable values that should not trigger re-render**: timers, previous state, animation IDs.
- Changing \`.current\` does **not** re-render the component.

\`\`\`jsx
const inputRef = useRef(null)
inputRef.current?.focus()
\`\`\``,
      zh: `\`useRef\` 返回一个带 \`.current\` 属性的可变对象，它在多次渲染之间保持不变。

- **访问 DOM**：聚焦、滚动、测量元素。
- **保存不触发渲染的可变值**：定时器 ID、上一次的值、动画句柄。
- 修改 \`.current\` **不会**触发组件重新渲染。

\`\`\`jsx
const inputRef = useRef(null)
inputRef.current?.focus()
\`\`\``,
    },
  },
  {
    id: 'react-05',
    category: 'react',
    q: {
      en: 'What causes unnecessary re-renders in React, and how do you reduce them?',
      zh: 'React 中什么会导致不必要的重复渲染？如何优化？',
    },
    a: {
      en: `**Common causes**
- A parent re-renders and its children re-render by default.
- New object or function props are created on every render.
- A broad Context value changes and re-renders every consumer.
- High-frequency updates stored in state (mouse, scroll, WebSocket messages).

**How to fix**
- Profile first with React DevTools Profiler.
- Move state closer to where it is used and split components.
- Keep props stable with \`useMemo\` / \`useCallback\`, and wrap pure child components in \`React.memo\` when needed.
- Virtualize long lists; lazy-load routes with code splitting.
- For high-frequency data, update via refs and \`requestAnimationFrame\` / Canvas instead of calling \`setState\` on every event.`,
      zh: `**常见原因**
- 父组件重新渲染时，子组件默认也会跟着渲染。
- 每次渲染都会创建新的对象或函数 props。
- 范围过大的 Context 值变化，导致所有消费组件重渲染。
- 把高频更新的数据放进 state（鼠标、滚动、WebSocket 消息）。

**优化方式**
- 先用 React DevTools Profiler 定位。
- 把 state 放到真正使用它的位置，拆分组件。
- 用 \`useMemo\` / \`useCallback\` 保持 props 稳定，必要时给纯子组件加 \`React.memo\`。
- 长列表虚拟化；路由懒加载、代码分割。
- 高频数据用 ref 保存，配合 \`requestAnimationFrame\` / Canvas 更新，不要每条消息都 \`setState\`。`,
    },
  },
  {
    id: 'react-06',
    category: 'react',
    q: {
      en: 'Why are keys important in React lists?',
      zh: 'React 列表中的 key 有什么作用？为什么重要？',
    },
    a: {
      en: `Keys give each list item a **stable identity** during reconciliation. React uses them to match the old tree with the new tree, so it can reuse, move, or unmount the right DOM nodes and component state.

- Use a unique, stable ID from the data (for example \`item.id\`).
- Avoid array index as key when the list can be reordered, inserted into, or deleted — it can attach state to the wrong item and cause bugs or extra DOM work.`,
      zh: `key 在协调（reconciliation）过程中给每个列表项一个**稳定的身份**。React 用它匹配新旧节点，从而正确地复用、移动或卸载 DOM 节点和组件 state。

- 使用数据中唯一且稳定的 ID（例如 \`item.id\`）。
- 如果列表会排序、插入或删除，不要用数组下标做 key，否则 state 可能对应到错误的项，还会造成多余的 DOM 操作。`,
    },
  },
  {
    id: 'react-07',
    category: 'react',
    q: {
      en: 'Is setState synchronous or asynchronous? What is automatic batching in React 18?',
      zh: 'setState 是同步还是异步的？React 18 的自动批处理是什么？',
    },
    a: {
      en: `\`setState\` and \`useState\` setters **schedule** an update; they do not change state immediately. React batches updates and renders once.

- **React 18 automatic batching**: updates inside timeouts, promises, and native events are batched too — not only React event handlers.
- When the next state depends on the previous one, use the functional form: \`setCount(c => c + 1)\` to avoid stale values and losing updates.
- Don't read state right after setting it; use the computed value, or an effect if you need to react to the change.`,
      zh: `\`setState\` / \`useState\` 的更新函数是**调度**更新，不会立刻改变 state；React 会批量处理并在之后统一渲染。

- **React 18 自动批处理**：setTimeout、Promise、原生事件里的更新也会被合并批处理，不再只限于 React 事件处理函数。
- 新 state 依赖旧 state 时用函数式更新：\`setCount(c => c + 1)\`，避免拿到旧值或丢失更新。
- 不要 set 完立刻读 state；直接用算好的值，或者在 effect 里响应变化。`,
    },
  },
  {
    id: 'react-08',
    category: 'react',
    q: {
      en: 'What is the difference between class components and function components? Why are function components + Hooks preferred?',
      zh: '类组件和函数组件有什么区别？为什么更推荐函数组件 + Hooks？',
    },
    a: {
      en: `- **Function components + Hooks** need no class, \`this\`, or lifecycle boilerplate; stateful logic can be reused through custom Hooks.
- They are easier to read, test, and type, and work better with modern tooling (tree-shaking, React Compiler).
- **Class components** are still supported; lifecycle methods map to Hooks (\`componentDidMount\` → \`useEffect(..., [])\`, and so on). Error boundaries still require a class component unless you use a library.

Both go through the same rendering and reconciliation process.`,
      zh: `- **函数组件 + Hooks** 不需要 class、\`this\` 和生命周期样板代码，有状态的逻辑可以通过自定义 Hook 复用。
- 更易读、易测试、易加类型，也更适合现代工具链（tree-shaking、React Compiler）。
- **类组件**仍受支持；生命周期方法都能对应到 Hooks（\`componentDidMount\` → \`useEffect(..., [])\` 等）。错误边界目前仍需类组件（或使用库）。

两者底层的渲染和协调过程是一样的。`,
    },
  },
  {
    id: 'react-09',
    category: 'react',
    q: {
      en: 'What is the virtual DOM, reconciliation, and Fiber?',
      zh: '虚拟 DOM、协调（reconciliation）和 Fiber 是什么？',
    },
    a: {
      en: `- **Virtual DOM**: lightweight JavaScript objects (React Elements) that describe the UI tree. On each render React creates a new tree and compares it with the previous one.
- **Reconciliation**: the diffing process that finds the minimal set of DOM updates. Keys and element types guide matching.
- **Fiber**: React's internal architecture that turns rendering into units of work that can be paused, prioritized, and resumed. It enables concurrent features like transitions and Suspense and keeps the UI responsive.

The result is batched, minimal updates applied in the commit phase.`,
      zh: `- **虚拟 DOM**：用轻量的 JavaScript 对象（React Element）描述 UI 树。每次渲染生成新树，并与上一次的树比较。
- **协调（reconciliation）**：对比新旧树的 diff 过程，找出最少的 DOM 更新；key 和元素类型决定如何匹配。
- **Fiber**：React 内部的架构，把渲染拆成可以暂停、按优先级调度、恢复的工作单元，支持 transition、Suspense 等并发特性，让页面更流畅。

最终在 commit 阶段批量、最小化地更新真实 DOM。`,
    },
  },
  {
    id: 'react-10',
    category: 'react',
    q: {
      en: 'What is a stale closure in React, and how do you fix it?',
      zh: 'React 中的过期闭包（stale closure）是什么？怎么解决？',
    },
    a: {
      en: `A **stale closure** happens when a callback, timer, or effect captures an old state or prop value from the render where it was created. For example, a \`setTimeout\` that reads \`count\` keeps the value from that render.

**Fixes**
- Use functional updates: \`setCount(c => c + 1)\`.
- Put the value in the effect dependency array and clean up old effects.
- Read the latest value from a \`ref\` when needed (for example in a long-lived subscription).
- Recreate callbacks when dependencies change, or wrap them in \`useCallback\` with correct dependencies.`,
      zh: `**过期闭包**是指回调、定时器或 effect 捕获了创建它那次渲染里的旧 state / props。比如 \`setTimeout\` 里读取的 \`count\` 会一直是那次渲染的值。

**解决方式**
- 用函数式更新：\`setCount(c => c + 1)\`。
- 把值放进 effect 的依赖数组，并清理旧的 effect。
- 需要读取最新值时用 \`ref\`（例如长期存在的订阅）。
- 依赖变化时重建回调，或用带正确依赖的 \`useCallback\`。`,
    },
  },
]
