export const testingQuestions = [
  {
    id: 'testing-01',
    category: 'testing',
    q: {
      en: 'What is the test pyramid? What is the difference between unit, integration, and E2E tests?',
      zh: '测试金字塔是什么？单元测试、集成测试、E2E 测试有什么区别？',
    },
    a: {
      en: `- **Unit tests**: a single function, component, or class in isolation. Fast, cheap, and you should have many of them.
- **Integration tests**: several modules working together (API + DB, component + hooks + mocked network). They catch contract and wiring issues.
- **E2E tests**: the real browser or system driven through user flows. Slow, flaky, and expensive — keep a small set of critical flows.
- **Trade-off**: more low-level tests for fast feedback and coverage; E2E only for critical business paths (login, payment, core happy paths).
- Follow the pyramid (or testing trophy for frontend): many unit/component tests, some integration, few E2E.`,
      zh: `- **单元测试**：隔离测试单个函数、组件或类；快、便宜，数量应该最多。
- **集成测试**：多个模块一起验证（API + 数据库、组件 + hooks + mock 网络），能发现契约和接线问题。
- **E2E 测试**：用真实浏览器/系统走完整用户流程；慢、容易不稳定、维护成本高，只保留少量关键路径。
- **取舍**：底层测试多一点，反馈快且覆盖广；E2E 只覆盖核心业务（登录、支付、核心 happy path）。
- 遵循测试金字塔（前端也可以是测试奖杯）：大量单元/组件测试 + 适量集成测试 + 少量 E2E。`,
    },
  },
  {
    id: 'testing-02',
    category: 'testing',
    q: {
      en: 'How do you test frontend code? Vitest/Jest + React Testing Library — what should you test?',
      zh: '前端测试怎么做？Vitest / Jest + React Testing Library 应该测什么？',
    },
    a: {
      en: `- **Vitest / Jest** as the test runner; **React Testing Library** for rendering components.
- Test behavior **from the user's perspective**: find elements by role/label/text, interact with \`userEvent\`, assert visible output — not internal state or implementation details.
- **Mock the network** with MSW (Mock Service Worker) instead of mocking \`fetch\` everywhere.
- Test hooks with \`renderHook\`; test context/providers with a custom \`renderWithProviders\` helper.
- Use snapshot tests sparingly: they break on unrelated changes and hide intent.
- Focus on behavior that matters: conditional rendering, form validation, events, loading/error states, list rendering.`,
      zh: `- 用 **Vitest / Jest** 做测试运行器，用 **React Testing Library** 渲染组件。
- 从**用户视角测行为**：按 role/label/text 找元素，用 \`userEvent\` 交互，断言用户能看到的结果——不要测内部 state 或实现细节。
- 用 MSW（Mock Service Worker）模拟网络请求，而不是到处 mock \`fetch\`。
- 用 \`renderHook\` 测自定义 Hook；用自定义 \`renderWithProviders\` 包一层 Context/Provider。
- 快照测试少用：无关改动就会失败，还掩盖测试意图。
- 重点测有业务价值的行为：条件渲染、表单校验、事件、加载/错误状态、列表渲染。`,
    },
  },
  {
    id: 'testing-03',
    category: 'testing',
    q: {
      en: 'How do you test a React component or custom Hook?',
      zh: '如何测试一个 React 组件或自定义 Hook？',
    },
    a: {
      en: `- Render the component with \`render(<App />)\`.
- Interact like a user: \`await userEvent.click(screen.getByRole('button', { name: /show answer/i }))\`.
- Assert the result: \`expect(screen.getByText(...)).toBeVisible()\`.
- For async UI use \`findBy*\` queries and verify loading → success/error states.
- Cover props, conditional branches, list keys, form validation, and error boundaries.
- For hooks: use \`renderHook\` + \`act\`; test return values and state transitions, not internal variables.
- Avoid asserting CSS classes or implementation details unless that is the contract.`,
      zh: `- 用 \`render(<App />)\` 渲染组件。
- 像用户一样交互：\`await userEvent.click(screen.getByRole('button', { name: /显示答案/i }))\`。
- 断言结果：\`expect(screen.getByText(...)).toBeVisible()\`。
- 异步 UI 用 \`findBy*\` 查询，验证 loading → 成功/失败状态。
- 覆盖 props、条件分支、列表 key、表单校验、错误边界。
- 测 Hook 用 \`renderHook\` + \`act\`，验证返回值和状态变化，而不是内部变量。
- 除非那是约定，否则不要断言 CSS class 或实现细节。`,
    },
  },
  {
    id: 'testing-04',
    category: 'testing',
    q: {
      en: 'How do you test backend APIs? (pytest + TestClient, contract tests, Postman)',
      zh: '后端 API 怎么测试？pytest + TestClient、契约测试、Postman 怎么用？',
    },
    a: {
      en: `- **FastAPI tests**: \`pytest\` + \`TestClient\` (httpx), fixtures for app/client/test DB, and \`dependency_overrides\` for auth and DB.
- Test status codes, response schema, validation errors (422), auth (401/403), pagination, and idempotency.
- **Integration**: real database in Docker or temporary Postgres; test migrations; mock external APIs (LLM, payment) with \`respx\` or \`unittest.mock\`.
- **Contract tests**: validate requests and responses against the OpenAPI schema; share types/schemas between frontend and backend.
- Keep a Postman/Newman collection for exploratory testing and smoke checks in CI.`,
      zh: `- **FastAPI 测试**：\`pytest\` + \`TestClient\`（httpx），用 fixture 管理 app/client/测试数据库，用 \`dependency_overrides\` 替换认证和数据库依赖。
- 覆盖状态码、响应结构、参数校验（422）、权限（401/403）、分页、幂等性。
- **集成测试**：用 Docker 或临时 Postgres 跑真实数据库，测试迁移脚本；用 \`respx\` 或 \`unittest.mock\` mock 外部 API（LLM、支付）。
- **契约测试**：按 OpenAPI schema 校验请求和响应；前后端共享类型或 schema。
- 可以保留 Postman/Newman 集合用于探索性测试和 CI 冒烟检查。`,
    },
  },
  {
    id: 'testing-05',
    category: 'testing',
    q: {
      en: 'What are mocks, stubs, and fakes? When should you mock, and when should you avoid it?',
      zh: 'Mock、Stub、Fake 有什么区别？什么时候该 mock，什么时候不该？',
    },
    a: {
      en: `- **Stub**: returns canned data. **Mock**: records calls and verifies interactions. **Fake**: a working lightweight implementation (in-memory DB, fake clock).
- Mock **boundaries you don't control**: network/HTTP, third-party APIs (LLM, payment, email), time, randomness, filesystem.
- Don't mock the thing you are testing or mock your own internal modules everywhere; prefer test doubles at the edges and real logic inside.
- Mocking implementation details makes tests break on refactors; test behavior and contracts instead.
- Reset and restore mocks between tests to avoid order-dependent failures.`,
      zh: `- **Stub**：返回预设数据；**Mock**：记录调用并验证交互；**Fake**：可工作的轻量实现（内存数据库、假时钟）。
- 在**你无法控制的边界**做 mock：网络/HTTP、第三方 API（LLM、支付、邮件）、时间、随机数、文件系统。
- 不要 mock 被测对象本身，也不要把内部模块全部 mock 掉；最好只替换外部边界，内部用真实逻辑。
- mock 实现细节会让重构时测试大量失败；应该测行为和契约。
- 测试之间要重置/恢复 mock，避免顺序依赖导致的假失败。`,
    },
  },
  {
    id: 'testing-06',
    category: 'testing',
    q: {
      en: 'How do you design test cases? (equivalence partitioning, boundary values, error paths)',
      zh: '测试用例怎么设计？（等价类、边界值、异常场景）',
    },
    a: {
      en: `- **Equivalence partitioning**: divide inputs into valid and invalid classes, then pick one representative from each.
- **Boundary values**: test edges — 0, 1, max, max+1, empty string, null, very long input, time zone edges.
- **State transitions**: test status flows (pending → paid → shipped → cancelled) and invalid transitions.
- **Error paths**: network failure, timeout, permission denied, duplicate submit, concurrency/race conditions.
- **Risk-based**: spend more tests on high-impact, complex, or recently changed code; trace each test back to a requirement.`,
      zh: `- **等价类划分**：把输入分成有效类和无效类，每类选一个代表值。
- **边界值**：测边界——0、1、最大值、最大值 + 1、空字符串、null、超长输入、时区边界。
- **状态流转**：测状态变化（待支付 → 已支付 → 已发货 → 已取消）以及非法流转。
- **异常路径**：网络失败、超时、无权限、重复提交、并发/竞态问题。
- **基于风险**：高影响、逻辑复杂、最近改动的代码多写测试；每个测试尽量对应一条需求。`,
    },
  },
  {
    id: 'testing-07',
    category: 'testing',
    q: {
      en: 'How do you write stable E2E tests with Playwright or Cypress?',
      zh: '用 Playwright / Cypress 怎么写稳定的 E2E 测试？',
    },
    a: {
      en: `- Tools: **Playwright** (fast, multi-browser, auto-wait), **Cypress** (great DX, runs in browser), Selenium (legacy/grid).
- Select elements by role or test id; avoid brittle CSS chains, and rely on auto-waiting instead of fixed sleeps.
- Isolate test data: create unique data per test and clean up via API or seed scripts; tests must not depend on order.
- Reuse login state (\`storageState\`) to speed up tests; mock third parties; run against a dedicated test environment.
- Keep E2E small and critical; run in CI headless and parallel, record traces/videos on failure, and fix or quarantine flaky tests instead of ignoring them.`,
      zh: `- 工具：**Playwright**（快、多浏览器、自动等待）、**Cypress**（开发体验好、在浏览器内运行）、Selenium（老项目/Grid）。
- 用 role 或 test id 选元素，避免脆弱的 CSS 链；依赖自动等待而不是固定 sleep。
- 隔离测试数据：每个测试创建独立数据，通过 API 或 seed 脚本清理；测试之间不能依赖执行顺序。
- 复用登录状态（\`storageState\`）加速测试；mock 第三方服务；使用独立的测试环境。
- E2E 保持少量且聚焦关键路径；CI 中无头并行运行，失败时保存 trace/视频；不稳定的用例要修复或隔离，不要直接忽略。`,
    },
  },
  {
    id: 'testing-08',
    category: 'testing',
    q: {
      en: 'How do you do performance testing and load testing? What metrics matter?',
      zh: '性能测试 / 压测怎么做？关注哪些指标？',
    },
    a: {
      en: `- **Types**: load (expected traffic), stress (find the breaking point), soak (long-running memory leaks), spike (sudden burst).
- **Tools**: k6 / JMeter / Locust for backend; Lighthouse / WebPageTest / Performance panel for frontend.
- **Metrics**: latency **p95/p99** (not just average), throughput (RPS), error rate, resource usage (CPU, memory, connections), and Core Web Vitals (LCP, INP, CLS).
- Use realistic scenarios and data volumes, warm up before measuring, and monitor app + DB + infrastructure together.
- Set SLO thresholds and fail CI when they are exceeded.
- Frontend: bundle size, lazy loading, caching/CDN, image optimization. Backend: indexes, connection pools, caching, async I/O.`,
      zh: `- **类型**：负载测试（预期流量）、压力测试（找崩溃点）、浸泡测试（长时间内存泄漏）、峰值测试（突发流量）。
- **工具**：后端用 k6 / JMeter / Locust；前端用 Lighthouse / WebPageTest / Performance 面板。
- **指标**：延迟 **p95/p99**（不能只看平均值）、吞吐量（RPS）、错误率、资源使用（CPU、内存、连接数）、Core Web Vitals（LCP、INP、CLS）。
- 用真实的场景和数据量，先预热再测量，同时监控应用、数据库和基础设施。
- 设定 SLO 阈值，超过就让 CI 失败。
- 前端关注包体积、懒加载、缓存/CDN、图片优化；后端关注索引、连接池、缓存、异步 I/O。`,
    },
  },
]
