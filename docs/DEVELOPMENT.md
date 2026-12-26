# 构建与验收

普通用户直接使用 [安装目录](../extension/) 即可。开发时使用 Node.js 24 或更高版本，集成测试另需 Windows x64、Gopeed 2.0.0、WebView2、Python 3.14 和 Git for Windows（含 `git-http-backend`）。命令在仓库根目录的 PowerShell 中运行。

## 只验证源码和产物

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm test
```

首次安装开发依赖需要访问 npm 或使用已有缓存。`npm test` 重新计算产物并与 `extension/` 比对，还会检查清单、路由、图标、许可证及相对链接，不调用作品站点。`npm run build` 会用当前源码重建 `extension/`，请勿在生成文件上直接修改。

## 目录与发布

| 位置 | 用途 |
| --- | --- |
| `src/manifest.template.json` | 作者、主页、仓库、版本、设置和自定义协议 |
| `src/web-hosts.json` | 公开网址匹配列表。构建时展开协议、域名前缀和路径 |
| `src/parser.js` · `src/network.js` | 编号与链接解析，元数据请求和线路选择 |
| `src/main.js` | 任务注册、批量处理、失败提示和文件分组 |
| `src/image.js` · `src/demo.js` | 画布还原、Blob 输出与离线样图 |
| `tools/sdk.mjs` · `src/sdk-url.mjs` | 引入客户端 SDK，适配 Gopeed 的 URL 参数序列化 |
| `src/INSTALL.md` · `src/icon.png` | 安装包说明模板与图标 |
| `extension/` | 供 Gopeed 直接读取的生成文件，需与源码同步提交 |
| `tests/` | 合成站点、图片、安装升级及打包测试 |
| `dist/` · `.test-runs/` | 本地输出，已忽略 |

首次分发前核实访问和分发权限。若更换仓库，请在清单模板中更新 `homepage`、`repository.url` 以及根 README 的安装地址，`repository.directory` 保持 `extension`。请在首次对外发布前确定 `author` 和 `name`，更改其中任一项会改变扩展 ID。维护版本时同步更新模板、`package.json` 和 `package-lock.json` 中的版本，补充更新记录。

## 完整离线测试与打包

先完成 npm 依赖安装。建议为测试使用独立 Python 虚拟环境。若 Gopeed 不在默认位置，把 `GOPEED_HOME` 指向含 `libgopeed.dll` 的目录。

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
npm run build
.\.venv\Scripts\python.exe -X utf8 tools/release.py
```

脚本先运行静态检查，再在临时目录生成两个 ZIP。它会解压并核对每个文件，调用已安装的桌面引擎，所有测试成功后才将插件包、源码包与 `SHA256SUMS.txt` 写到 `dist/`。脚本不创建远程仓库、不推送、不上传，也不会调用 `tests/live.py`。

- 每个引擎进程使用隔离的内存任务库。图片、网页和网络异常由本地测试数据提供。部分测试在临时副本中替换网络传输，或直接调用独立的图片模块。
- `tests/git_install.py` 在 `127.0.0.1` 随机端口提供只读 Git 服务，向临时清单写入回环地址与测试作者。先安装，再创建一次临时版本变更，检查升级前后的 `jm:test`。它不验证 GitHub 网络、商店收录或跨作者设置迁移。
- `tests/reference.py` 对照固定版本的 Python 库检查布局和还原结果。`tests/selection.py` 检查仅获取选中页。多本、错误恢复与切换图源使用合成数据。
- `tests/live.py` 是单独的联网测试入口，只有显式传入编号才运行。仅在获得相应权限的环境中使用。请勿将其加入公共构建，也不要公开输出或缓存。

## 提交前检查

- 用 `git diff --cached` 检查实际提交内容和署名。排除令牌、私有路径、真实作品信息、测试缓存及下载结果。
- 只保留一份可被发现的 `manifest.json`。从客户端安装时，主仓库地址需要追加 `#extension`。详见 [Gopeed 官方文档](https://gopeed.com/zh/docs/dev-extension)。
- 配置与声明变更后重新打包。对比仓库中的 `extension/` 和同版本插件 ZIP，保留对应的 SHA-256。发布附件时明确标注安装包和源码包的区别。
- 发布前检查 [安全策略](../SECURITY.md) 和 [第三方声明](../THIRD_PARTY_NOTICES.md)。新增运行时依赖时，核对生成代码和应附的原始许可文本。
