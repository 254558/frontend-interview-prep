export const fastapiQuestions = [
  {
    id: 'fastapi-01',
    category: 'fastapi',
    q: {
      en: 'Why is FastAPI fast? How do ASGI, Uvicorn, and async work together?',
      zh: 'FastAPI 为什么快？ASGI、Uvicorn 和 async 之间是什么关系？',
    },
    a: {
      en: `- **Starlette + ASGI**: FastAPI is built on Starlette, an ASGI framework that supports non-blocking I/O and handles many concurrent connections efficiently.
- **Pydantic**: validation and serialization use \`pydantic-core\` (Rust), so request parsing and response serialization are fast.
- **Uvicorn**: the ASGI server that runs the app (often behind Nginx in production).
- **async/await**: one worker can serve many concurrent I/O-bound requests while waiting on databases or external APIs.

Important: \`async def\` endpoints run on the event loop. Blocking calls like \`time.sleep\`, synchronous HTTP clients, or heavy CPU work freeze the whole loop. Use async clients/drivers, declare blocking endpoints as plain \`def\` (run in a threadpool), or offload CPU work to a worker.`,
      zh: `- **Starlette + ASGI**：FastAPI 基于 Starlette，支持异步非阻塞 I/O，能高效处理大量并发连接。
- **Pydantic**：数据校验和序列化底层用 \`pydantic-core\`（Rust 实现），解析请求和序列化响应都很快。
- **Uvicorn**：运行应用的 ASGI 服务器（生产环境通常放在 Nginx 后面）。
- **async/await**：单个 worker 在等待数据库或外部 API 时，可以同时处理很多 I/O 密集型请求。

注意：\`async def\` 路由跑在事件循环上。\`time.sleep\`、同步 HTTP 客户端或重 CPU 计算会阻塞整个事件循环。应该使用异步客户端/驱动，把阻塞型接口写成普通 \`def\`（Starlette 会放进线程池），或者把 CPU 任务交给任务队列。`,
    },
  },
  {
    id: 'fastapi-02',
    category: 'fastapi',
    q: {
      en: 'How do you declare path params, query params, and request bodies in FastAPI? What does Pydantic do?',
      zh: 'FastAPI 中路径参数、查询参数、请求体怎么声明？Pydantic 起什么作用？',
    },
    a: {
      en: `\`\`\`python
from fastapi import FastAPI, Path, Query
from pydantic import BaseModel, Field

class Item(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    price: float = Field(gt=0)

@app.get("/items/{item_id}")
def get_item(item_id: int = Path(gt=0), q: str | None = Query(default=None, max_length=20)):
    ...
\`\`\`

- **Path / Query / Body** declare where data comes from; FastAPI converts and validates types automatically.
- **Pydantic models** validate request bodies, serialize responses, and work with \`response_model\` to filter output.
- **Field / Query / Path** add constraints; invalid input returns \`422\` automatically.
- Keep **Pydantic schemas separate from ORM models** so database fields don't leak into the API.`,
      zh: `\`\`\`python
from fastapi import FastAPI, Path, Query
from pydantic import BaseModel, Field

class Item(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    price: float = Field(gt=0)

@app.get("/items/{item_id}")
def get_item(item_id: int = Path(gt=0), q: str | None = Query(default=None, max_length=20)):
    ...
\`\`\`

- **Path / Query / Body** 声明参数来源，FastAPI 会自动做类型转换和校验。
- **Pydantic 模型**负责请求体校验、响应序列化，配合 \`response_model\` 过滤输出字段。
- **Field / Query / Path** 可以加约束，参数不合法自动返回 \`422\`。
- **Pydantic schema 和 ORM 模型分开**，避免数据库字段直接暴露到 API。`,
    },
  },
  {
    id: 'fastapi-03',
    category: 'fastapi',
    q: {
      en: 'How does dependency injection (Depends) work in FastAPI? What is it used for?',
      zh: 'FastAPI 的依赖注入 Depends 怎么用？常见场景有哪些？',
    },
    a: {
      en: `- \`Depends()\` declares reusable dependencies: database sessions, current user, settings, pagination, API key checks.
- Dependencies can depend on other dependencies, forming a clean dependency graph.
- Use \`yield\` dependencies to release resources (close the DB session or HTTP client) after the response.
- \`Annotated[User, Depends(get_current_user)]\` improves reuse and type safety.
- In tests, override with \`app.dependency_overrides[get_db] = fake_db\` to swap real dependencies.`,
      zh: `- \`Depends()\` 声明可复用的依赖：数据库 session、当前用户、配置、分页参数、API Key 校验。
- 依赖本身还可以依赖其他依赖，形成清晰的依赖图。
- 用带 \`yield\` 的依赖在响应结束后释放资源（关闭数据库 session、HTTP 客户端）。
- 用 \`Annotated[User, Depends(get_current_user)]\` 提高复用性和类型安全。
- 测试时用 \`app.dependency_overrides[get_db] = fake_db\` 替换真实依赖。`,
    },
  },
  {
    id: 'fastapi-04',
    category: 'fastapi',
    q: {
      en: 'What is the difference between async def and def endpoints? When do you block the event loop?',
      zh: 'async def 和 def 路由有什么区别？什么时候会阻塞事件循环？',
    },
    a: {
      en: `- \`async def\` runs on the event loop: non-blocking \`await\` lets one worker handle many concurrent requests.
- Blocking inside \`async def\` (\`time.sleep\`, \`requests\`, sync DB driver, heavy CPU) freezes the whole loop.
- Plain \`def\` endpoints run in a threadpool, so blocking sync libraries are safer there — but threads are limited.
- Best practice: use async clients everywhere (\`httpx.AsyncClient\`, async SQLAlchemy/asyncpg), or offload CPU work to Celery/RQ/ProcessPool.
- Never call a sync driver inside an async endpoint without \`run_in_threadpool\`.`,
      zh: `- \`async def\` 运行在事件循环上，通过非阻塞 \`await\` 让单个 worker 并发处理大量请求。
- 在 \`async def\` 里做阻塞操作（\`time.sleep\`、\`requests\`、同步数据库驱动、重 CPU 计算）会卡住整个事件循环。
- 普通 \`def\` 路由会被放进线程池执行，用同步库更安全，但线程数量有限。
- 最佳实践：统一用异步客户端（\`httpx.AsyncClient\`、异步 SQLAlchemy/asyncpg），CPU 任务交给 Celery/RQ/ProcessPool。
- 不要在 async 路由里直接调用同步驱动，除非用 \`run_in_threadpool\`。`,
    },
  },
  {
    id: 'fastapi-05',
    category: 'fastapi',
    q: {
      en: 'How do you implement authentication and authorization in FastAPI? (JWT / OAuth2 / RBAC)',
      zh: 'FastAPI 里怎么做认证和授权？JWT、OAuth2、RBAC 怎么配合？',
    },
    a: {
      en: `- Use **OAuth2PasswordBearer** (or \`HTTPBearer\`) to read the token; issue JWT with \`pyjwt\` / \`python-jose\`.
- Hash passwords with **bcrypt / argon2**; never store plaintext or reversible encryption.
- \`get_current_user\` dependency verifies the token, loads the user, and raises 401/403 when invalid.
- Short-lived access token + refresh token; keep only minimal claims (\`sub\`, \`exp\`, \`role\`); validate signature, issuer, audience.
- RBAC/permissions via dependencies or OAuth2 scopes.
- Browser apps: prefer HttpOnly + Secure + SameSite cookies over localStorage.`,
      zh: `- 用 **OAuth2PasswordBearer**（或 \`HTTPBearer\`）读取 token；用 \`pyjwt\` / \`python-jose\` 签发 JWT。
- 密码用 **bcrypt / argon2** 哈希，绝不能明文或可逆加密存储。
- \`get_current_user\` 依赖校验 token、加载用户，无效时返回 401/403。
- 短期 access token + refresh token；JWT payload 只放最小信息（\`sub\`、\`exp\`、\`role\`），并校验签名、issuer、audience。
- 通过依赖或 OAuth2 scopes 实现 RBAC / 权限控制。
- 浏览器应用优先用 HttpOnly + Secure + SameSite Cookie，而不是 localStorage。`,
    },
  },
  {
    id: 'fastapi-06',
    category: 'fastapi',
    q: {
      en: 'How do you design a RESTful API (status codes, pagination, errors, versioning)?',
      zh: '如何设计 RESTful API（状态码、分页、错误格式、版本管理）？',
    },
    a: {
      en: `- Use resource nouns and plural paths (\`/api/v1/orders/{id}\`), HTTP verbs for actions.
- Return proper status codes: 200/201/204, 301/304, 400/401/403/404/409/422, 429, 500.
- Consistent error envelope (for example \`{"detail": ...}\` with an error code) via \`HTTPException\`.
- Pagination: **cursor-based** for large or fast-changing datasets; limit/offset for simple admin lists; include \`next_cursor\` / \`has_more\`.
- Filtering and sorting via query params; use **idempotency keys** for create/payment endpoints.
- Version from day one (\`/api/v1\`) and keep OpenAPI docs accurate.`,
      zh: `- 用资源名词和复数路径（\`/api/v1/orders/{id}\`），动作交给 HTTP 方法。
- 正确使用状态码：200/201/204、301/304、400/401/403/404/409/422、429、500。
- 统一的错误结构（如 \`{"detail": ...}\` 加错误码），通过 \`HTTPException\` 返回。
- 分页：大数据量/频繁变化用**游标分页**；简单后台列表用 limit/offset；返回 \`next_cursor\` / \`has_more\`。
- 过滤和排序用查询参数；创建/支付接口使用**幂等键**。
- 从一开始就做版本（\`/api/v1\`），并保持 OpenAPI 文档准确。`,
    },
  },
  {
    id: 'fastapi-07',
    category: 'fastapi',
    q: {
      en: 'How do you integrate a database with FastAPI? (SQLAlchemy, sessions, migrations, N+1)',
      zh: 'FastAPI 如何集成数据库？（SQLAlchemy、session、迁移、N+1）',
    },
    a: {
      en: `- Use **SQLAlchemy 2.0 async + asyncpg** (PostgreSQL) or SQLModel; create one session per request via a \`yield\` dependency.
- Use **Alembic** for schema migrations; never change production schema by hand.
- Avoid **N+1 queries** with \`selectinload\` / \`joinedload\`; select only needed columns; add indexes for filters.
- Configure connection pooling (\`pool_size\`, \`max_overflow\`, \`pool_pre_ping\`) within database limits.
- Keep transactions at the service layer; commit/rollback explicitly and keep sessions short-lived.
- Keep Pydantic schemas separate from ORM models.`,
      zh: `- 用 **SQLAlchemy 2.0 async + asyncpg**（PostgreSQL）或 SQLModel；通过 \`yield\` 依赖为每个请求创建一个 session。
- 用 **Alembic** 管理表结构迁移，不要手动改生产库。
- 用 \`selectinload\` / \`joinedload\` 避免 **N+1 查询**；只查需要的字段；过滤字段加索引。
- 配置连接池（\`pool_size\`、\`max_overflow\`、\`pool_pre_ping\`），注意不要超过数据库连接上限。
- 事务放在 service 层，显式 commit/rollback，session 生命周期尽量短。
- Pydantic schema 和 ORM 模型分开维护。`,
    },
  },
  {
    id: 'fastapi-08',
    category: 'fastapi',
    q: {
      en: 'How do you handle background tasks in FastAPI? BackgroundTasks vs Celery / RQ / Arq?',
      zh: 'FastAPI 的后台任务怎么做？BackgroundTasks 和 Celery / RQ / Arq 怎么选？',
    },
    a: {
      en: `- \`BackgroundTasks\` runs after the response in the same process — fine for light, non-critical work (email, audit log). It is **not durable**: if the process restarts, the task is lost.
- For heavy, long, or retryable jobs use a queue: **Celery / RQ / Arq / Dramatiq** with Redis or RabbitMQ.
- Reliability: ack after success, retries with backoff, idempotent tasks, dead-letter queue, timeouts, monitoring.
- Return a task id immediately; let the frontend poll or subscribe via SSE / WebSocket.`,
      zh: `- \`BackgroundTasks\` 在响应返回后于同一进程内执行，适合轻量、非关键任务（发邮件、审计日志）。它**不持久**：进程重启任务就丢了。
- 重任务、长任务、需要重试的任务用队列：**Celery / RQ / Arq / Dramatiq** + Redis / RabbitMQ。
- 可靠性设计：成功后 ack、指数退避重试、任务幂等、死信队列、超时、监控。
- 立即返回 task id，前端用轮询或 SSE / WebSocket 订阅结果。`,
    },
  },
  {
    id: 'fastapi-09',
    category: 'fastapi',
    q: {
      en: 'How do you test a FastAPI application?',
      zh: 'FastAPI 应用怎么测试？',
    },
    a: {
      en: `- \`pytest\` + FastAPI \`TestClient\` (httpx-based) for unit and API tests.
- Override dependencies (\`app.dependency_overrides\`) for DB, auth, and external services.
- Use a dedicated test database (transaction rollback per test or a temporary Postgres) and test migrations.
- Cover success, validation errors (422), auth failures (401/403), not found (404), and edge cases.
- Mock LLM/HTTP calls with \`respx\` or \`unittest.mock\`; keep tests fast and deterministic.
- Run tests with lint (\`ruff\`) and type checks (\`mypy\`) in CI.`,
      zh: `- 用 \`pytest\` + FastAPI \`TestClient\`（基于 httpx）做单元和接口测试。
- 通过 \`app.dependency_overrides\` 替换数据库、认证和外部服务依赖。
- 使用独立的测试数据库（每个测试事务回滚，或临时 Postgres），并测试迁移脚本。
- 覆盖正常流程、校验失败（422）、鉴权失败（401/403）、不存在（404）和边界情况。
- 用 \`respx\` 或 \`unittest.mock\` mock LLM / HTTP 调用，保持测试快速稳定。
- 在 CI 中同时跑 lint（\`ruff\`）和类型检查（\`mypy\`）。`,
    },
  },
  {
    id: 'fastapi-10',
    category: 'fastapi',
    q: {
      en: 'How do you deploy and optimize a FastAPI service in production?',
      zh: 'FastAPI 服务如何部署和做性能优化？',
    },
    a: {
      en: `- Run with **Uvicorn** workers behind **Nginx** (TLS, compression, static files), or a managed container platform.
- Multi-stage **Dockerfile**, small image, non-root user, config via env / \`pydantic-settings\`, secrets never in the image.
- Health checks (\`/health\`), structured logs, request IDs, Sentry / OpenTelemetry, Prometheus metrics.
- Performance: Redis caching, rate limiting, timeouts, connection pooling, DB indexes; keep services **stateless** to scale horizontally.
- Graceful shutdown, rollbacks, and CI/CD with tests.`,
      zh: `- 用 **Uvicorn** 多 worker 运行，前面挂 **Nginx**（TLS、压缩、静态文件），或部署到托管容器平台。
- 多阶段 **Dockerfile**、镜像尽量小、非 root 用户；配置走环境变量 / \`pydantic-settings\`，secret 不能打进镜像。
- 健康检查（\`/health\`）、结构化日志、request id、Sentry / OpenTelemetry、Prometheus 指标。
- 性能：Redis 缓存、限流、超时、连接池、数据库索引；服务保持**无状态**，方便水平扩容。
- 优雅关闭、可回滚、带自动化测试的 CI/CD。`,
    },
  },
]
