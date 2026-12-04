# VS Code Extension Template

面向桌面版 VS Code 的扩展模板，包含一个 `Extension Template: Hello World` 示例命令。不需要 Webview 或开发服务器。

## 环境要求

- VS Code 1.100 或更高版本
- Bun 1.3.6 或更高版本，用于依赖管理和执行项目命令
- Node.js 22.12 或更高版本（含 npm），用于 Vite 和 VSIX 打包工具；扩展本身由 VS Code 的扩展宿主运行

## 快速开始

```sh
bun install --frozen-lockfile
bun run build
```

在 VS Code 打开项目，按 `F5` 启动扩展开发宿主。在新窗口打开命令面板（`F1`），运行 `Extension Template: Hello World`，应看到欢迎通知。修改代码后可重启调试会话；若在跑增量构建，可在开发宿主中执行 `Developer: Reload Window`。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `bun run typecheck` / `make typecheck` | 运行 TypeScript 类型检查 |
| `bun run build` / `make build` | 类型检查并生成扩展入口与源码映射 |
| `bun run watch` / `make watch` | 监听变更并重新打包，不运行类型检查 |
| `bun run package` / `make package` | 构建并生成 `extension.vsix` |
| `make deploy-test` | 打包并安装到本地 `Extension Template Test` 配置文件 |
| `make deploy-prod` | 打包并安装到本地 `Default` 配置文件 |

安装目标需要 `code` 命令在 `PATH` 中。首次运行 `make deploy-test` 前，先在 VS Code 中创建名为 `Extension Template Test` 的配置文件。可分别通过 `TEST_PROFILE` / `PROD_PROFILE` 指定其他已有配置文件。这两个目标都不会发布到 Marketplace。

也可以用 Docker 生成同一个 VSIX：

```sh
docker buildx build -f docker/Dockerfile --output type=local,dest=dist/docker .
```

## 目录结构

| 路径 | 职责 |
| --- | --- |
| `package.json` | 扩展清单、命令声明和开发脚本 |
| `src/extension.ts` | 扩展激活、命令注册与生命周期管理 |
| `src/commands/` | 命令实现 |
| `vite.config.ts` | 将扩展打包为 CommonJS；`vscode` 和 Node.js 内置模块由宿主提供 |
| `.vscode/` | F5 调试与构建任务 |
| `docker/` | 容器化 VSIX 打包 |
| `deploy/test/`、`deploy/prod/` | 本地测试和正式安装的配置 |

基于模板开发时，先修改扩展清单中的 `name`、`displayName` 和 `publisher`；添加命令时，保持清单中的命令 ID 与入口注册一致。正式发布前补充许可证和仓库信息，并移除打包命令中跳过这些检查的参数。

参考：[VS Code 扩展入门](https://code.visualstudio.com/api/get-started/your-first-extension)、[Vite 库模式](https://vite.dev/guide/build.html#library-mode)。
