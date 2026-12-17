export const agentQuestions = [
  {
    id: 'agent-01',
    category: 'agent',
    q: {
      en: 'What is an AI Agent? How is it different from a prompt or a workflow?',
      zh: '什么是 AI Agent？和普通 Prompt、Workflow 有什么区别？',
    },
    a: {
      en: `An AI Agent is an LLM-driven system that pursues a goal by **observing, planning, calling tools, and iterating** until the task is done or a stop condition is met. Core parts: model + tools + memory/state + control loop.

- **Prompt / single call**: one input → one output; no tools or multi-step decisions.
- **Workflow**: steps are predefined in code (retrieve → summarize → classify); predictable and cheaper.
- **Agent**: the model decides the next step dynamically, which tool to call, and when to stop; more flexible but slower, costlier, and less predictable.

Use workflows for deterministic tasks; use agents when the path depends on intermediate results or open-ended tool use.`,
      zh: `AI Agent 是由 LLM 驱动的系统，通过**观察、规划、调用工具、反复迭代**来达成目标，直到完成或触发停止条件。核心组成：模型 + 工具 + 记忆/状态 + 控制循环。

- **Prompt / 单次调用**：一次输入对应一次输出，没有工具和多步决策。
- **Workflow**：步骤在代码中预先定义（检索 → 总结 → 分类），可预测、成本低。
- **Agent**：模型动态决定下一步、调用哪个工具、何时停止；更灵活，但更慢、更贵、更不可控。

确定性的任务用 workflow；路径依赖中间结果、需要开放式工具调用时再用 agent。`,
    },
  },
  {
    id: 'agent-02',
    category: 'agent',
    q: {
      en: 'What is tool calling / function calling? How do you design good tools for an agent?',
      zh: '什么是 Tool Calling / Function Calling？怎么给 Agent 设计好用的工具？',
    },
    a: {
      en: `The model does not execute code itself. It outputs a structured call (tool name + JSON arguments); your runtime validates the arguments, executes the function, returns the result as a message, and the model continues.

**Designing good tools**
- Clear, specific descriptions and when to use (or not use) each tool.
- Strict JSON Schema with few, well-named parameters; use enums where possible.
- Validate arguments server-side; handle errors and timeouts with clear messages.
- Return concise structured results with IDs instead of huge raw dumps.
- Least privilege and auth checks; idempotency keys for side effects; human approval for risky actions.
- Keep the tool list small — too many similar tools confuse selection.`,
      zh: `模型本身不执行代码。它输出结构化的调用（工具名 + JSON 参数）；你的运行时校验参数、执行函数、把结果作为消息返回，模型再继续推理。

**设计好工具的原则**
- 描述清晰具体，说明什么时候用、什么时候不要用。
- 严格的 JSON Schema，参数少且命名清楚，能枚举就用枚举。
- 服务端校验参数，错误和超时要返回清晰信息。
- 返回简洁的结构化结果和 ID，不要塞回整段原始数据。
- 最小权限和鉴权；有副作用的操作加幂等键；高风险动作要人工确认。
- 工具数量保持精简，功能太相似会让模型选错。`,
    },
  },
  {
    id: 'agent-03',
    category: 'agent',
    q: {
      en: 'What is the full RAG pipeline? How do you improve retrieval and answer quality?',
      zh: 'RAG 的完整流程是什么？怎么提高召回和回答质量？',
    },
    a: {
      en: `**Ingestion**: load documents → chunk (by structure or semantics, with overlap and metadata) → embed → store in a vector DB.
**Query**: rewrite or expand the query → embed → retrieve top-k (with metadata filters) → optional rerank → build a prompt with context and citations → generate the answer.

**Improve quality**
- Chunk by document structure (headings, code blocks, sections), not blindly by fixed length.
- Hybrid retrieval: vector + keyword (BM25), plus metadata filters (date, product, tenant).
- Rerank the top 20–50 candidates with a reranker model.
- Query rewriting for short or ambiguous questions.
- Evaluate retrieval recall and answer faithfulness; allow "I don't know" when context is insufficient.
- Keep the index fresh: dedupe, versioning, scheduled re-indexing.`,
      zh: `**入库**：加载文档 → 分块（按结构或语义，带重叠和 metadata）→ 向量化 → 存入向量数据库。
**查询**：改写或扩展问题 → 向量化 → 检索 top-k（结合 metadata 过滤）→ 可选重排 → 拼接上下文和引用生成回答。

**提升效果**
- 按文档结构分块（标题、代码块、章节），不要机械按固定长度切。
- 混合检索：向量 + 关键词（BM25），再加 metadata 过滤（时间、产品、租户）。
- 用 reranker 模型对前 20–50 个候选重排。
- 问题太短或有歧义时做 query rewriting。
- 评估检索召回率和回答忠实度；上下文不足时允许回答"不知道"。
- 保持索引更新：去重、版本管理、定期重建。`,
    },
  },
  {
    id: 'agent-04',
    category: 'agent',
    q: {
      en: 'What is MCP (Model Context Protocol)? How does it relate to function calling?',
      zh: '什么是 MCP（Model Context Protocol）？和 Function Calling 是什么关系？',
    },
    a: {
      en: `- **Function calling** is a model capability: the model returns a structured tool call that your application executes.
- **MCP (Model Context Protocol)** is an open protocol that standardizes how applications expose **tools, resources, and prompts** to model clients. A host app (IDE, desktop app, chat client) connects to MCP servers through clients; each server exposes capabilities with schemas.
- **Benefit**: integrate a tool or data source once and reuse it across apps and agents instead of writing custom glue code for every product.
- **Relation**: function calling is still how the model requests an action; MCP standardizes the integration and transport contract between the app and its tools/data.

Watch out for permissions: MCP servers can access local files or external services, so review what each server exposes.`,
      zh: `- **Function calling** 是模型能力：模型输出结构化工具调用，由应用执行。
- **MCP（Model Context Protocol）** 是开放协议，标准化应用如何向模型客户端暴露**工具、资源、提示词**。Host 应用（IDE、桌面端、聊天客户端）通过 client 连接 MCP server，每个 server 用 schema 声明能力。
- **价值**：一个工具或数据源接入一次，就能在多个应用和 Agent 中复用，不用为每个产品写胶水代码。
- **关系**：模型发起动作仍然靠 function calling；MCP 标准化的是应用与工具/数据源之间的集成和传输协议。

要注意权限：MCP server 可能访问本地文件或外部服务，接入前要审查它暴露了什么。`,
    },
  },
  {
    id: 'agent-05',
    category: 'agent',
    q: {
      en: 'How do you design memory for a multi-turn agent? Short-term vs long-term memory?',
      zh: '多轮对话 Agent 的记忆怎么设计？短期记忆和长期记忆有什么区别？',
    },
    a: {
      en: `- **Short-term memory**: recent messages inside the context window. Manage the token budget with trimming, a sliding window, or a rolling summary.
- **Long-term memory**: facts and preferences stored outside the model — vector store for semantic recall, relational DB for user profile/settings, or key-value store. Retrieve only what is relevant.
- Keep conversation state in a session store; compress long histories into summaries plus key entities.
- After each turn, run an extraction step to pull structured facts (preferences, tasks, decisions) with validation.
- Add privacy and TTL controls, and let users view/delete their memory.
- Don't dump all history into every prompt — quality drops and cost rises.`,
      zh: `- **短期记忆**：上下文窗口内的最近消息；通过裁剪、滑动窗口或滚动摘要控制 token 预算。
- **长期记忆**：存在模型之外的事实和偏好——向量库做语义召回、关系数据库存用户画像/设置、或 KV 存储；只检索相关内容，不要全量塞入。
- 对话状态放在 session 存储中；长历史压缩成摘要 + 关键实体。
- 每轮对话后做结构化提取，把偏好、任务、决策等事实校验后写入记忆。
- 加隐私和 TTL 控制，允许用户查看/删除记忆。
- 不要每轮把所有历史都放进 prompt——质量会下降，成本也会上升。`,
    },
  },
  {
    id: 'agent-06',
    category: 'agent',
    q: {
      en: 'How do you implement streaming output (SSE)? What should you watch out for?',
      zh: '流式输出（SSE）怎么实现？有哪些坑？',
    },
    a: {
      en: `- **SSE (Server-Sent Events)**: one-way server → client over a normal HTTP response with \`Content-Type: text/event-stream\`. Simple, works through most proxies, and browsers reconnect automatically.
- **FastAPI**: return \`StreamingResponse\` from an async generator yielding \`data: ...\\n\\n\` chunks (or use \`sse-starlette\`); send heartbeat comments to keep the connection alive.
- **Frontend**: \`EventSource\` only supports GET; for POST or auth headers use \`fetch\` + \`ReadableStream\` reader and parse events yourself.
- **Protocol**: events for \`token\`, \`tool_call\`, \`done\`, \`error\`; send a final complete message.
- **Watch out**: disable proxy buffering, configure CORS, handle timeouts and client cancel (stop generation to save cost), support \`Last-Event-ID\` for resume.
- Compare WebSocket: bidirectional and better for voice/real-time collaboration; SSE is simpler for token streaming.`,
      zh: `- **SSE（Server-Sent Events）**：普通 HTTP 响应上的服务端 → 客户端单向流，\`Content-Type: text/event-stream\`；简单、兼容多数代理、浏览器自动重连。
- **FastAPI**：用异步生成器返回 \`StreamingResponse\`，输出 \`data: ...\\n\\n\` 分块（或用 \`sse-starlette\`）；发心跳注释保持连接。
- **前端**：\`EventSource\` 只支持 GET；需要 POST 或自定义鉴权头时，用 \`fetch\` + \`ReadableStream\` 自己解析事件。
- **事件协议**：区分 \`token\`、\`tool_call\`、\`done\`、\`error\`，最后发送完整消息。
- **注意**：关掉代理缓冲、配置 CORS、处理超时和客户端取消（停止生成省成本）、支持 \`Last-Event-ID\` 断点续传。
- 对比 WebSocket：双向通信更适合语音和实时协作；纯 token 流式输出用 SSE 更简单。`,
    },
  },
  {
    id: 'agent-07',
    category: 'agent',
    q: {
      en: 'How do you evaluate an AI agent or LLM application?',
      zh: '如何评估 Agent / LLM 应用的效果？',
    },
    a: {
      en: `- **Build an eval set**: real questions with expected answers or expected tool calls; include hard cases and edge cases.
- **Metrics**: task success rate, tool-call accuracy and argument validity, retrieval recall@k, answer faithfulness/hallucination, latency (p50/p95), token cost, safety violations.
- **Methods**: rule-based checks for structured output, LLM-as-judge with clear rubrics plus human spot checks, end-to-end scenario tests.
- **In CI**: run regression evals on every prompt, model, or tool change to catch regressions early.
- **In production**: trace each run (inputs, tool calls, tokens, latency), collect user feedback, sample failures for review, monitor cost and error rate.`,
      zh: `- **建立评估集**：用真实问题配上期望答案或期望工具调用，包含难例和边界情况。
- **指标**：任务成功率、工具调用准确率和参数合法性、检索 recall@k、回答忠实度/幻觉率、延迟（p50/p95）、token 成本、安全违规率。
- **方法**：结构化输出用规则校验；主观质量用 LLM-as-judge + 明确评分标准，并人工抽检；再加端到端场景测试。
- **CI 里**：每次改 prompt、模型或工具都跑回归评估，尽早发现效果回退。
- **线上**：记录每次运行的 trace（输入、工具调用、token、延迟），收集用户反馈，抽样复盘失败案例，监控成本和错误率。`,
    },
  },
  {
    id: 'agent-08',
    category: 'agent',
    q: {
      en: 'How do you prevent hallucinations, privilege abuse, or runaway behavior in an agent?',
      zh: '如何防止 Agent 幻觉、越权或失控？',
    },
    a: {
      en: `- **Least privilege**: give tools only the permissions they need; separate read-only and write tools; allowlist domains, SQL, and files.
- **Human-in-the-loop** confirmation for high-risk actions (payments, deleting data, sending external emails).
- **Input/output guardrails**: prompt-injection detection, PII redaction, output schema validation, allowlisted URLs and tools.
- **Execution limits**: max iterations, timeouts, token/cost budgets, rate limits.
- **Sandbox** code execution and browsing; never run model-generated code directly on the host.
- **Audit logs** for every tool call and decision; graceful fallback and rollback; return clear errors instead of guessing.`,
      zh: `- **最小权限**：只给工具必需的权限；区分只读工具和写工具；域名、SQL、文件都做白名单。
- **人工确认（Human-in-the-loop）**：支付、删除数据、对外发邮件等高风险动作必须确认。
- **输入/输出护栏**：提示词注入检测、PII 脱敏、输出 schema 校验、URL 和工具白名单。
- **执行限制**：最大循环次数、超时、token/费用预算、限流。
- **沙箱**：代码执行和浏览放到沙箱里，不要在宿主机直接跑模型生成的代码。
- **审计日志**：记录每次工具调用和决策；支持降级和回滚；不确定时返回明确错误而不是瞎猜。`,
    },
  },
  {
    id: 'agent-09',
    category: 'agent',
    q: {
      en: 'What agent planning patterns do you know? ReAct, Plan-and-Execute, multi-agent?',
      zh: '常见的 Agent 规划与执行模式有哪些？ReAct、Plan-and-Execute、多 Agent？',
    },
    a: {
      en: `- **ReAct**: loop of reason → act (tool call) → observe; simple and effective for many tasks.
- **Plan-and-Execute**: create a plan first, execute the steps, and replan when results change; good for long multi-step tasks.
- **Reflection**: after an attempt, critique the result and retry with fixes; improves quality on complex outputs.
- **Router / Supervisor**: a classifier or supervisor routes the task to specialized agents or tools.
- **Multi-agent**: split roles (researcher, coder, reviewer) or parallelize work; powerful, but adds latency, cost, and coordination failures.

Start with a single agent, well-designed tools, and clear stop conditions. Add multi-agent only when evaluation shows a real need. Keep explicit state and cap loop iterations.`,
      zh: `- **ReAct**：推理 → 调用工具 → 观察结果，循环推进；简单有效，适合很多任务。
- **Plan-and-Execute**：先制定计划，再执行步骤，结果变化时重新规划；适合长链路多步任务。
- **Reflection（反思）**：尝试后对结果自我审查，再修正重试；能提升复杂输出的质量。
- **Router / Supervisor**：用分类器或主管 Agent 把任务路由给专用 Agent 或工具。
- **多 Agent**：拆分角色（研究员、编码、审查）或并行处理；能力强，但延迟、成本和协作失败风险都更高。

先用单 Agent + 设计良好的工具 + 明确停止条件；评估证明有需要再上多 Agent。显式保存状态，并限制循环次数。`,
    },
  },
  {
    id: 'agent-10',
    category: 'agent',
    q: {
      en: 'How do you handle failures and control cost in an AI application?',
      zh: 'AI 应用如何做失败降级和成本控制？',
    },
    a: {
      en: `- **Timeouts & retries** with exponential backoff; circuit breaker to fail fast when a provider is down.
- **Model routing / fallback**: small model for classification or routing, large model for complex reasoning; fall back to a secondary model or provider when the primary fails or is rate-limited.
- **Caching**: exact-match cache for repeated queries, semantic cache for similar ones, prompt/context caching.
- **Budget controls**: limit max tokens, truncate context, summarize history, cap tool loops, per-user quotas.
- **Graceful degradation**: stream partial output, show clear status and retry UI, fall back to a template/deterministic answer, or switch to a local/offline mode (for example a local-first desktop app with SQLite and a local model when the API is unavailable).
- **Observability**: track token usage, latency, error rate, and cost per request.`,
      zh: `- **超时与重试**：指数退避；服务商故障时用熔断快速失败。
- **模型路由/降级**：分类和路由用小模型，复杂推理用大模型；主模型失败或被限流时切到备用模型/服务商。
- **缓存**：重复问题精确缓存，相似问题语义缓存，以及 prompt/context 缓存。
- **预算控制**：限制 max tokens、裁剪上下文、摘要历史、限制工具循环次数、按用户配额。
- **优雅降级**：流式先输出部分结果，清晰的错误状态和重试入口，降级到模板/确定性回答，或切到本地离线模式（例如 local-first 桌面应用在 API 不可用时使用 SQLite + 本地模型）。
- **可观测性**：跟踪每次请求的 token、延迟、错误率和成本。`,
    },
  },
]
