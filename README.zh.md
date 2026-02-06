# 🏗️ Arch-Expert-MCP (架构专家 MCP)

**[English](README.md)** | **[简体中文]((README.zh.md)**

![Example Usage](image.png)

**您 IDE 中的资深架构顾问。**

Arch-Expert-MCP 是一款基于 [Model Context Protocol](https://modelcontextprotocol.io) 的专业级 AI 脚手架代理。它填补了原始项目概念与生产级代码库结构之间的鸿沟，专为重视 **领域驱动设计 (DDD)** 和 **清洁架构 (Clean Architecture)** 的开发人员设计。

## 🎯 核心意图

该工具旨在自动化项目设置中的“首日”摩擦，确保每个新服务或实验从第一天起就具备资深负责人进行设计审查时的专业严谨性。

- **解决“命名悖论”**：将通用的标识符替换为符合行业标准的架构感知名（例如使用 `TransactionOrchestrator` 代替 `MyLogic`）。
- **架构对齐**：在编写任何代码之前，强制在企业级 (DDD/Hexagonal) 和标准级 (Standard) 结构之间做出选择。
- **双语脚手架**：自动生成中英双语的目录结构和文档。
- **自动化治理**：审计现有项目，防止基础设施细节（如 SQL）侵入领域层（Domain Layer）。

## 🛠️ 功能特性

- **项目脚手架**：生成可编译的 Java/Spring Boot 3.x 项目，包含 Maven、H2 数据库和 Lombok 配置。
- **命名引擎**：一个分类映射工具，根据架构分层将原始概念解析为专业的标识符。
- **结构验证器**：扫描项目，确保领域层保持纯净，不受基础设施依赖的影响。
- **Git 自动化**：自动初始化代码库，配置专业的 `.gitignore`，并遵循 **约定式提交 (Conventional Commits)** 进行首次初始化。

## 🚀 快速开始

### 前提条件

- Node.js v18+
- TypeScript
- 兼容 MCP 的客户端（如 Claude Desktop, Cursor）

### 安装步骤

1. **克隆仓库**:

```bash
git clone https://github.com/your-repo/arch-expert-mcp.git
cd arch-expert-mcp

```

2. **安装依赖**:

```bash
npm install

```

3. **构建服务器**:

```bash
npm run build

```

### 配置方式

将服务器添加到您的 `claude_desktop_config.json` 中：

```json
{
  "mcpServers": {
    "arch-expert": {
      "command": "node",
      "args": ["/path/to/arch-expert-mcp/build/server.js"]
    }
  }
}
```

## 🧠 使用示例

连接成功后，您可以向 AI 发出如下指令：

- _“我想用 Java 编写一个高频交易机器人。使用 arch-expert 工具在我的 projects 文件夹中搭建一个 DDD 项目。”_
- _“我正在为基础设施层编写支付处理组件。请为我解析正确的架构名称。”_
- _“验证我的项目结构，确保我没有将 JPA 依赖泄露到领域层中。”_

---

## 🗺️ 路线图

- [x] **第一阶段**: 基础环境与 SDK 搭建
- [x] **第二阶段**: Java/Spring Boot DDD 蓝图设计
- [x] **第三阶段**: “命名悖论”解析引擎
- [x] **第四阶段**: 架构验证与 Git 自动化
- [ ] **第五阶段**: 多语言支持 (Go/Python 蓝图)
