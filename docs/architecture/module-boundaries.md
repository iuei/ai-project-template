# 模块边界

## 默认依赖方向

```text
apps/services -> application orchestration -> domain/contracts
data-access/vendor adapters -> contracts defined by inner layers
```

## 规则

- 领域层不依赖 UI、数据库驱动、桌面壳或供应商 SDK。
- 应用和服务负责组合，不复制领域规则。
- 数据访问实现领域需要的端口，不向上泄漏 ORM 实体。
- 跨服务访问通过 API 或事件契约，不直接读取其他服务私有表。
- 共享包必须有明确消费者和负责人。

## 项目决定

待技术栈和领域确认后，记录实际模块、允许依赖和禁止依赖。
