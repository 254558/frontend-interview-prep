export const browserQuestions = [
  {
    id: 'browser-01',
    category: 'browser',
    q: {
      en: 'How do you defend against XSS and CSRF?',
      zh: '如何防御 XSS 和 CSRF 攻击？',
    },
    a: {
      en: `**XSS** — an attacker injects scripts into your page:
- Escape or sanitize user input on output; avoid \`dangerouslySetInnerHTML\` and \`innerHTML\` with untrusted content (use DOMPurify if HTML is required).
- Set a strict Content-Security-Policy and use HttpOnly cookies.

**CSRF** — an attacker tricks a logged-in user into sending unwanted requests:
- Use \`SameSite=Lax\` or \`SameSite=Strict\` cookies.
- Use CSRF tokens for state-changing requests and verify \`Origin\` / \`Referer\`.
- Use POST/PUT/DELETE instead of GET for mutations, and re-authenticate for sensitive actions.`,
      zh: `**XSS** — 攻击者往页面里注入脚本：
- 输出时对用户输入做转义或净化；不要对不可信内容使用 \`dangerouslySetInnerHTML\` 或 \`innerHTML\`（确实需要渲染 HTML 时用 DOMPurify）。
- 配置严格的 Content-Security-Policy，Cookie 使用 HttpOnly。

**CSRF** — 攻击者诱导已登录用户发出非预期请求：
- Cookie 设置 \`SameSite=Lax\` 或 \`SameSite=Strict\`。
- 会改变状态的操作加 CSRF Token，并校验 \`Origin\` / \`Referer\`。
- 增删改使用 POST/PUT/DELETE 而不是 GET；敏感操作要求二次验证。`,
    },
  },
  {
    id: 'browser-02',
    category: 'browser',
    q: {
      en: 'What is CORS and how do you solve cross-origin issues?',
      zh: '什么是 CORS？跨域问题怎么解决？',
    },
    a: {
      en: `Browsers enforce the **same-origin policy**: requests to a different scheme, host, or port are restricted unless the server allows them.

- **CORS**: the server responds with \`Access-Control-Allow-Origin\` (plus headers and methods for JSON or authenticated requests). Non-simple requests trigger an \`OPTIONS\` preflight.
- **Development**: configure a Vite/Webpack dev-server proxy to forward \`/api\` to the backend.
- **Production**: serve the API from the same origin via a reverse proxy (Nginx), or let the backend set the correct CORS headers.

JSONP is legacy; \`postMessage\` is for iframe communication, not general API calls.`,
      zh: `浏览器执行**同源策略**：协议、域名、端口任一不同，就会被限制，除非服务端允许。

- **CORS**：服务端返回 \`Access-Control-Allow-Origin\`（以及允许的请求头、方法等）；JSON 请求或带凭证的请求可能会触发 \`OPTIONS\` 预检。
- **开发环境**：用 Vite / Webpack dev server 的代理把 \`/api\` 转发到后端。
- **生产环境**：用 Nginx 等反向代理做到同源，或让后端正确设置 CORS 响应头。

JSONP 是旧方案；\`postMessage\` 用于 iframe 通信，不是通用的接口跨域方案。`,
    },
  },
  {
    id: 'browser-03',
    category: 'browser',
    q: {
      en: 'How does HTTP caching work? Explain common status codes.',
      zh: 'HTTP 缓存是怎么工作的？常见状态码有哪些？',
    },
    a: {
      en: `- **Strong cache**: \`Cache-Control: max-age=...\` — the browser uses the resource without asking the server.
- **Negotiated cache**: \`ETag\` / \`If-None-Match\`, \`Last-Modified\` / \`If-Modified-Since\` — the server returns \`304 Not Modified\` if unchanged.
- Fingerprinted static assets (for example \`app.8f3a.js\`) can be cached long-term; HTML should be \`no-cache\` so new asset URLs are picked up.

**Status codes**: 200 OK, 201 Created, 204 No Content, 301/302 redirect, 304 Not Modified, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error, 502 Bad Gateway, 504 Gateway Timeout.`,
      zh: `- **强缓存**：\`Cache-Control: max-age=...\`，浏览器在有效期内直接用本地缓存，不发请求。
- **协商缓存**：\`ETag\` / \`If-None-Match\`、\`Last-Modified\` / \`If-Modified-Since\`，资源未变时服务端返回 \`304 Not Modified\`。
- 带 hash 的静态资源（如 \`app.8f3a.js\`）可以长期缓存；HTML 应设为 \`no-cache\`，这样才能及时引用到新资源。

**常见状态码**：200 OK、201 Created、204 No Content、301/302 重定向、304 Not Modified、400 Bad Request、401 Unauthorized、403 Forbidden、404 Not Found、500 Internal Server Error、502 Bad Gateway、504 Gateway Timeout。`,
    },
  },
  {
    id: 'browser-04',
    category: 'browser',
    q: {
      en: 'What is reflow and repaint? How do you reduce rendering cost?',
      zh: '什么是重排和重绘？如何降低渲染开销？',
    },
    a: {
      en: `- **Reflow (layout)**: the browser recalculates positions and sizes after geometry or style changes — expensive.
- **Repaint**: repaints pixels without changing layout (for example \`color\`, \`background\`).
- **Composite**: \`transform\` and \`opacity\` can be handled by the compositor without layout or paint.

**Tips**: batch DOM writes and reads, avoid layout thrashing, use \`transform\` / \`opacity\` for animations, use \`documentFragment\` for bulk inserts, virtualize long lists, and use \`will-change\` sparingly.`,
      zh: `- **重排（reflow / layout）**：元素的几何属性或样式变化后，浏览器重新计算位置和尺寸，开销最大。
- **重绘（repaint）**：布局不变，只重新绘制像素（例如 \`color\`、\`background\`）。
- **合成（composite）**：\`transform\`、\`opacity\` 可以交给合成器/GPU 处理，不触发布局和绘制。

**优化建议**：批量读写 DOM，避免布局抖动；动画用 \`transform\` / \`opacity\`；批量插入用 \`documentFragment\`；长列表虚拟化；慎用 \`will-change\`。`,
    },
  },
  {
    id: 'browser-05',
    category: 'browser',
    q: {
      en: 'How do you center an element vertically with Flexbox? What does box-sizing: border-box do?',
      zh: '如何用 Flex 实现垂直居中？box-sizing: border-box 有什么作用？',
    },
    a: {
      en: `\`\`\`css
.parent {
  display: flex;
  align-items: center;      /* vertical */
  justify-content: center;  /* horizontal */
  min-height: 100vh;
}
\`\`\`

\`box-sizing: border-box\` makes \`width\` / \`height\` include padding and border, so layout math is predictable. Most apps set it globally:

\`\`\`css
*, *::before, *::after { box-sizing: border-box; }
\`\`\``,
      zh: `\`\`\`css
.parent {
  display: flex;
  align-items: center;      /* 垂直居中 */
  justify-content: center;  /* 水平居中 */
  min-height: 100vh;
}
\`\`\`

\`box-sizing: border-box\` 会让 \`width\` / \`height\` 包含 padding 和 border，布局计算更直观。大多数项目会全局设置：

\`\`\`css
*, *::before, *::after { box-sizing: border-box; }
\`\`\``,
    },
  },
  {
    id: 'browser-06',
    category: 'browser',
    q: {
      en: 'Walk me through the browser rendering pipeline.',
      zh: '请讲一下浏览器的渲染流程。',
    },
    a: {
      en: `1. Parse HTML into the **DOM**, CSS into the **CSSOM**.
2. Combine them into the **render tree**.
3. **Layout**: compute geometry.
4. **Paint**: generate paint records.
5. **Composite**: split into layers and draw on the GPU.

JavaScript is single-threaded and can block parsing; use \`defer\` / \`async\` for scripts, optimize critical CSS, avoid layout thrashing, and keep animations on the compositor (\`transform\`, \`opacity\`).`,
      zh: `1. 解析 HTML 生成 **DOM**，解析 CSS 生成 **CSSOM**。
2. 合并成**渲染树**（render tree）。
3. **布局（Layout）**：计算几何位置和尺寸。
4. **绘制（Paint）**：生成绘制指令。
5. **合成（Composite）**：分层并交给 GPU 合成上屏。

JavaScript 是单线程的，会阻塞解析；脚本用 \`defer\` / \`async\`，优化关键 CSS，避免布局抖动，动画尽量用 \`transform\` / \`opacity\` 交给合成器处理。`,
    },
  },
]
