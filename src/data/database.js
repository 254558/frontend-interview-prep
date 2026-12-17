export const databaseQuestions = [
  {
    id: 'database-01',
    category: 'database',
    q: {
      en: 'SQL vs NoSQL: how do you choose a database?',
      zh: 'SQL 和 NoSQL 怎么选？',
    },
    a: {
      en: `- **SQL (PostgreSQL / MySQL)**: structured schema, strong consistency, ACID transactions, joins, mature tooling. The default choice for most business systems — users, orders, payments, permissions.
- **NoSQL**: flexible schema and horizontal scaling — document stores (MongoDB) for nested documents, key-value / Redis for cache and sessions, wide-column stores for huge write volume, search engines (Elasticsearch) for full-text search, vector databases for embeddings.
- Real systems usually combine them: PostgreSQL as the source of truth + Redis cache + search or vector store derived from it.
- Choose by access patterns, consistency needs, scale, and query complexity — not by trends.`,
      zh: `- **SQL（PostgreSQL / MySQL）**：强 schema、强一致、支持 ACID 事务和 join，生态成熟。大多数业务系统的默认选择——用户、订单、支付、权限。
- **NoSQL**：schema 灵活、易水平扩展——文档库（MongoDB）适合嵌套文档，KV / Redis 做缓存和 session，宽表适合海量写入，搜索引擎（Elasticsearch）做全文检索，向量库存 embedding。
- 实际系统通常组合使用：PostgreSQL 作为唯一数据源 + Redis 缓存 + 从主库派生的搜索/向量索引。
- 根据访问模式、一致性要求、数据规模和查询复杂度选型，不要追潮流。`,
    },
  },
  {
    id: 'database-02',
    category: 'database',
    q: {
      en: 'How do indexes work? How do you optimize a slow SQL query?',
      zh: '索引的原理是什么？慢 SQL 怎么优化？',
    },
    a: {
      en: `- **Index**: speeds up lookups, filters, joins, and sorts at the cost of extra storage and slower writes. B+Tree indexes support range and ordered scans.
- **Composite index** follows the **leftmost prefix** rule — column order should match how queries filter and sort.
- Avoid wrapping indexed columns in functions or leading wildcards (\`LIKE '%x'\`) that prevent index usage.
- Use \`EXPLAIN ANALYZE\` to spot full table scans, missing indexes, bad estimates, and N+1 queries.
- Prefer cursor pagination over large \`OFFSET\`; select only needed columns; cache hot reads; check slow query logs.`,
      zh: `- **索引**能加速查找、过滤、join 和排序，但增加存储并拖慢写入；B+Tree 索引支持范围查询和有序扫描。
- **联合索引**遵循**最左前缀**原则，字段顺序要匹配查询的过滤和排序方式。
- 不要在索引列上套函数或用前导通配符（\`LIKE '%x'\`），否则索引会失效。
- 用 \`EXPLAIN ANALYZE\` 发现全表扫描、缺失索引、估算偏差和 N+1 查询。
- 大偏移分页改用游标分页；只查需要的字段；热点读加缓存；关注慢查询日志。`,
    },
  },
  {
    id: 'database-03',
    category: 'database',
    q: {
      en: 'What are transactions and isolation levels?',
      zh: '事务和隔离级别是什么？',
    },
    a: {
      en: `- **ACID**: Atomicity, Consistency, Isolation, Durability.
- **Isolation levels**: READ UNCOMMITTED (dirty read), READ COMMITTED (non-repeatable read possible), REPEATABLE READ (phantom reads possible in theory; MySQL InnoDB default, uses MVCC + gap locks), SERIALIZABLE (strongest, slowest).
- PostgreSQL defaults to READ COMMITTED; REPEATABLE READ uses snapshot isolation.
- Use transactions for multi-step writes (order + stock + payment); keep them short to reduce lock contention and deadlocks; retry on deadlock errors.`,
      zh: `- **ACID**：原子性、一致性、隔离性、持久性。
- **隔离级别**：READ UNCOMMITTED（脏读）、READ COMMITTED（可能不可重复读）、REPEATABLE READ（理论上可能幻读；MySQL InnoDB 默认，配合 MVCC + 间隙锁）、SERIALIZABLE（最强但最慢）。
- PostgreSQL 默认 READ COMMITTED；REPEATABLE READ 使用快照隔离。
- 多步写入（订单 + 库存 + 支付）用事务；事务尽量短，减少锁竞争和死锁；遇到死锁要重试。`,
    },
  },
  {
    id: 'database-04',
    category: 'database',
    q: {
      en: 'How do you use Redis caching? What are cache penetration, breakdown, and avalanche?',
      zh: 'Redis 缓存怎么用？缓存穿透、击穿、雪崩分别是什么？',
    },
    a: {
      en: `- Pattern: **cache-aside** (read cache → miss → query DB → write cache with TTL); on update, update the DB then delete the cache.
- **Cache penetration** (requests for data that doesn't exist): cache empty values briefly or use a Bloom filter.
- **Cache breakdown** (a hot key expires): rebuild lock / mutex or logical expiry (serve stale while refreshing).
- **Cache avalanche** (many keys expire at once): TTL jitter, multi-level cache, circuit breaker and fallback.
- Accept eventual consistency via TTL + delete-on-write; don't cache everything; monitor hit rate, memory, and evictions.`,
      zh: `- 模式：**cache-aside**（读缓存 → 未命中查库 → 写回缓存并设 TTL）；更新时先更新数据库，再删除缓存。
- **缓存穿透**（查不存在的数据）：短暂缓存空值，或使用布隆过滤器。
- **缓存击穿**（热点 key 过期）：重建锁 / 互斥锁，或逻辑过期（先返回旧值并异步刷新）。
- **缓存雪崩**（大量 key 同时过期）：TTL 加随机抖动、多级缓存、熔断降级。
- 用 TTL + 删除缓存接受最终一致；不要什么都缓存；监控命中率、内存和淘汰情况。`,
    },
  },
  {
    id: 'database-05',
    category: 'database',
    q: {
      en: 'When do you use a message queue? How do you make async processing reliable?',
      zh: '什么时候用消息队列？如何保证异步处理可靠？',
    },
    a: {
      en: `- **When**: decoupling services, peak shaving, long-running or async jobs (emails, video processing, LLM tasks, order timeouts), and retries.
- **Delivery**: most queues provide at-least-once — make consumers **idempotent** with a unique business key; ack after success; retries with backoff; dead-letter queue for poison messages.
- **Ordering**: only where required (by user/order key or partition).
- **Exactly-once** end to end is hard; achieve effectively-once with idempotency + a dedupe table.
- Tools: Celery / RQ / Arq with Redis or RabbitMQ for task queues; Kafka for event streaming; RabbitMQ for routing and work queues. Monitor queue lag and DLQ.`,
      zh: `- **适用场景**：服务解耦、削峰填谷、长耗时/异步任务（邮件、视频处理、LLM 任务、订单超时）、失败重试。
- **投递语义**：多数队列是 at-least-once——消费者必须**幂等**（用业务唯一键）；处理成功后 ack；指数退避重试；死信队列处理毒消息。
- **顺序**：只在需要时保证（按用户/订单 key 或分区）。
- 端到端 exactly-once 很难，用幂等 + 去重表实现 effectively-once。
- 工具：Celery / RQ / Arq + Redis/RabbitMQ 做任务队列；Kafka 做事件流；RabbitMQ 做路由和工作队列。监控堆积量和死信队列。`,
    },
  },
  {
    id: 'database-06',
    category: 'database',
    q: {
      en: 'How do you deploy and monitor a full-stack application? (Docker, Nginx, CI/CD)',
      zh: '全栈应用如何部署和监控？（Docker、Nginx、CI/CD）',
    },
    a: {
      en: `- **Containerize** with multi-stage Dockerfiles (build frontend, keep only production dependencies), run as non-root, configure via environment variables and secrets.
- **Local**: Docker Compose for app + database + Redis.
- **Production**: Nginx / cloud load balancer handles TLS, static files, and reverse proxy; app containers run behind it; PostgreSQL/Redis either managed or with persistent volumes.
- **CI/CD**: lint + tests + build image → push to registry → run migrations → deploy → health check → rollback plan.
- **Observability**: structured logs, metrics (latency, error rate, saturation), tracing, alerting.
- Keep services stateless for horizontal scaling; serve static assets from a CDN; back up data and test recovery.`,
      zh: `- **容器化**：多阶段 Dockerfile（构建前端、只保留生产依赖），非 root 运行，配置通过环境变量和 secret 注入。
- **本地**：Docker Compose 启动应用 + 数据库 + Redis。
- **生产**：Nginx / 云负载均衡负责 TLS、静态文件和反向代理；应用容器跑在后面；PostgreSQL/Redis 用托管服务或持久化卷。
- **CI/CD**：lint + 测试 + 构建镜像 → 推镜像仓库 → 执行迁移 → 部署 → 健康检查 → 准备回滚方案。
- **可观测性**：结构化日志、指标（延迟、错误率、饱和度）、链路追踪、告警。
- 服务保持无状态方便水平扩容；静态资源放 CDN；做好数据备份和恢复演练。`,
    },
  },
]
