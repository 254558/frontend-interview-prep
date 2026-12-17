export const jsQuestions = [
  {
    id: 'js-01',
    category: 'js',
    q: {
      en: 'Explain the JavaScript event loop, macro tasks, and micro tasks.',
      zh: '请解释 JavaScript 的事件循环、宏任务和微任务。',
    },
    a: {
      en: `JavaScript is single-threaded. The engine runs synchronous code on the call stack, then processes queued tasks:

1. Run all synchronous code.
2. Drain the **microtask queue** completely (\`Promise.then\`, \`queueMicrotask\`, \`MutationObserver\`).
3. Take **one macrotask** (\`setTimeout\`, \`setInterval\`, I/O, UI events), then drain microtasks again.
4. Render between tasks when needed.

\`\`\`js
setTimeout(() => console.log('timeout'))
Promise.resolve().then(() => console.log('promise'))
console.log('sync')
// sync → promise → timeout
\`\`\`

Microtasks always run before the next macrotask, so an endless microtask chain can block rendering.`,
      zh: `JavaScript 是单线程的。引擎先在调用栈上执行同步代码，再处理任务队列：

1. 执行所有同步代码。
2. 清空**微任务队列**（\`Promise.then\`、\`queueMicrotask\`、\`MutationObserver\`）。
3. 取出**一个宏任务**（\`setTimeout\`、\`setInterval\`、I/O、UI 事件），执行完后再清空微任务。
4. 需要时在任务之间进行渲染。

\`\`\`js
setTimeout(() => console.log('timeout'))
Promise.resolve().then(() => console.log('promise'))
console.log('sync')
// sync → promise → timeout
\`\`\`

微任务总会在下一个宏任务之前执行完，所以不断产生微任务会阻塞渲染。`,
    },
  },
  {
    id: 'js-02',
    category: 'js',
    q: {
      en: 'What is a closure?',
      zh: '什么是闭包？',
    },
    a: {
      en: `A closure is a function together with the lexical scope where it was created. It can keep reading and writing variables from outer scopes even after the outer function has returned.

**Uses**: private state, memoization, event handlers, and React Hooks (callbacks capture state from a render).

**Watch out**: long-lived closures keep referenced data alive, which can cause memory leaks if they hold large objects or stale references.`,
      zh: `闭包是函数和它创建时所处的词法作用域的组合。即使外层函数已经返回，闭包仍然可以读写外层作用域里的变量。

**常见用途**：私有状态、memoize 缓存、事件回调，以及 React Hooks（回调会捕获某次渲染的 state）。

**注意**：长期存在的闭包会让引用的数据一直无法回收，如果持有大对象或过期引用，可能导致内存泄漏。`,
    },
  },
  {
    id: 'js-03',
    category: 'js',
    q: {
      en: 'What is the difference between debounce and throttle? Implement debounce.',
      zh: '防抖和节流有什么区别？手写一个防抖。',
    },
    a: {
      en: `- **Debounce**: wait until events stop for \`delay\` ms, then run once (search input, window resize).
- **Throttle**: run at most once every \`interval\` ms while events keep firing (scroll, drag, mousemove).

\`\`\`js
function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
\`\`\``,
      zh: `- **防抖（debounce）**：事件停止触发 \`delay\` 毫秒后才执行一次（搜索输入、窗口 resize）。
- **节流（throttle）**：事件持续触发时，每 \`interval\` 毫秒最多执行一次（滚动、拖拽、mousemove）。

\`\`\`js
function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
\`\`\``,
    },
  },
  {
    id: 'js-04',
    category: 'js',
    q: {
      en: 'How do Promises and async/await work? What are the common combinators?',
      zh: 'Promise 和 async/await 的原理是什么？常用的组合方法有哪些？',
    },
    a: {
      en: `A Promise represents a future value: \`pending\`, \`fulfilled\`, or \`rejected\`. \`async/await\` is syntax over Promises: \`await\` pauses the async function (without blocking the thread) and unwraps the value; errors are caught with \`try/catch\`.

- \`Promise.all\` — fails fast if any rejects.
- \`Promise.allSettled\` — waits for all results, never rejects.
- \`Promise.race\` — first settled promise wins.
- \`Promise.any\` — first fulfilled promise wins.

Always handle errors and don't forget \`await\` — otherwise rejections become unhandled.`,
      zh: `Promise 表示一个未来的值，有三种状态：\`pending\`、\`fulfilled\`、\`rejected\`。\`async/await\` 是基于 Promise 的语法糖：\`await\` 会暂停 async 函数（但不阻塞主线程）并取出结果；错误可以用 \`try/catch\` 捕获。

- \`Promise.all\` — 有一个 reject 就整体 reject。
- \`Promise.allSettled\` — 等待全部完成，不会 reject。
- \`Promise.race\` — 第一个敲定的 Promise 决定结果。
- \`Promise.any\` — 第一个成功的 Promise 决定结果。

记得处理错误、不要漏写 \`await\`，否则会产生未处理的 rejection。`,
    },
  },
  {
    id: 'js-05',
    category: 'js',
    q: {
      en: 'How do you deep clone an object in JavaScript? What are the pitfalls?',
      zh: 'JavaScript 如何深拷贝一个对象？有哪些坑？',
    },
    a: {
      en: `- **\`structuredClone(obj)\`**: modern built-in; handles \`Date\`, \`Map\`, \`Set\`, \`ArrayBuffer\`, and circular references. Functions and DOM nodes fail.
- **\`JSON.parse(JSON.stringify(obj))\`**: simple, but loses \`undefined\`, functions, and \`Symbol\`, turns \`Date\` into a string, and throws on circular references.
- **Recursive clone with a \`WeakMap\`**: full control for circular refs and custom rules.

Prefer immutable updates or \`structuredClone\`; avoid deep cloning large structures on every render.`,
      zh: `- **\`structuredClone(obj)\`**：现代内置方法，支持 \`Date\`、\`Map\`、\`Set\`、\`ArrayBuffer\` 和循环引用；但包含函数或 DOM 节点会失败。
- **\`JSON.parse(JSON.stringify(obj))\`**：简单，但会丢失 \`undefined\`、函数、\`Symbol\`，\`Date\` 会变成字符串，循环引用会直接报错。
- **递归 + \`WeakMap\`**：可处理循环引用和自定义规则，控制力最强。

优先用不可变更新或 \`structuredClone\`；不要在每次渲染时深拷贝很大的对象。`,
    },
  },
]
