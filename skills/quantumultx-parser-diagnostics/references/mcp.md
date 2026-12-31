# Mac 上的 QuanX MCP 验证

先核对本机设备和可用工具，读取 get_manual。涉及脚本再读 get_script_manual。检查当前授权范围，只读核对限用户指定的资源。工具缺失时说明限制，建议重新发现 MCP 工具，保留离线结果。禁止绕过权限、修改设置或自行调用设备执行工具。

## 第一次在另一台设备使用

离线运行只需 Node.js。设备传输另需 Python 3.8 以上、Mac 上的 Quantumult X 及本机 MCP。读取资源需“配置与资源”权限，运行任务还需“脚本与操作”权限。本包没有认证材料。先确认目标设备允许使用自己的客户端配置，并由目标设备的凭据管理器提供本机请求头。不要复制旧设备的私钥、配置文件、会话或令牌。

传输助手默认读取目标设备本机的认证助手，也可用环境变量 QX_HEADERS_HELPER 指定该设备已受信任的可执行文件的绝对路径。它须在本地输出包含 Authorization 字段的 JSON 对象。路径变量只存文件名，不存凭据。禁止把认证输出写入对话。如没有相符的本机环境，请保留离线方式。iPhone 上的 QuanX 不直接加载此 Skill。

## 本地传输

通过原生 MCP 调用工具。只用随附的 `transfer.py` 完成工具返回的文件传输。仅接受本机回环地址 ::1、127.0.0.1 或 localhost，默认端口为 9979。若目标 Mac 更改过端口，先核对配置，再通过 QX_MCP_PORT 指定。使用 QX_HEADERS_HELPER 或本机 `~/.codex/private-quantumult-x/read-headers`，不跟随跳转。不要打印助手输出或复制密钥。配置、主机或路径不符时停止传输。

从各次 MCP 返回的 `content[0].text` 取内部 JSON。在客户端内存里只保留本次所需的 `download_url` 或 `upload_url`，把所需字段的 JSON 作为私有标准输入送给下方对应命令。命令示例中的 stdin 由调用方接入。片段模式额外提供 location 和 bytes。若客户端仅能通过文件传递，用私有临时目录下权限 0600 的一次性文件，用后移除。连接凭据和上传地址均不得写入 Skill。

## 只读核对

**脚本缓存**。按配置中的解析器位置调用 `get_resource(type="script", location="resource-parser.js")`，将 `download_url` 经私有标准输入送给以下命令之一。在 Skill 目录下运行。

```sh
python3 -B scripts/transfer.py cache --icloud
python3 -B scripts/transfer.py cache --file /path/to/resource-parser.js
```

`--icloud` 对照 Mac 上 QuanX iCloud 容器的 Documents/Scripts/resource-parser.js。不指定对照文件时只取缓存摘要。报告 `stamp`、`bytes`、`sha256`，对照时另有 `local`、`sameFile`、`comparison`。仅 `match` 证明文件相同。`different` 表示内容不同，`cache-empty` 与 `file-unavailable` 表示无法判断。不要据此推断手机状态或自动刷新。

**iCloud 片段**。先用 list_resources 定位配置实际引用的本地片段和类型。调用 `get_icloud_snippet({location})`，用配置中的路径，匹配时忽略 # 后参数。将返回的 `download_url`、`bytes` 及原配置的 `location`（保留 # 参数）组合成一个私有 JSON 对象，经标准输入交给以下命令。工具不接收外部 URL、.conf、脚本筛选或脚本重命名参数。最大 4 MiB，须为 UTF-8。

```sh
python3 -B scripts/transfer.py snippet --type filter --build 993
```

按实际情况替换为 server、filter 或 rewrite 及对应的 build。默认在本机离线比较随包两版，可另加 `--candidate FILE` 或 `--baseline FILE` 选择可信文件。输出 `sourceBytes`、`commentLines` 和脱敏报告。输入在私有临时目录短暂保存，正常完成后清理。当前 iCloud 原文可能比面板使用的缓存新。不得将 get_resource 返回的规范化结果当作带注释的原文。没有 get_icloud_snippet 时，先用脱敏样例复现。

## 生成任务

只有需要验证隧道脚本引擎时才使用下列流程。先核对 get_tunnel_status、get_features 及执行权限。

先用相同输入离线检查。以下例子用本地候选版和随包的 3d913fe，沿用已核实的文件防止比较中途版本变化。如果改为线上基线，请与之前 sources.json 的摘要再核对一次。

```sh
umask 077
S="$PWD"
D="$(mktemp -d)"
J="$D/device"
node scripts/run.cjs --prepare --offline --candidate /path/to/candidate.js --out "$J"
```

生成 `manifest.json` 和 `run.js`。`submitted:false` 仅出现在准备命令的输出中，表示该命令没有提交任务。清单不记录运行状态。记录 jobId、脚本版本、payloadSha256、bytes、fixtureCount 和 requestCount。检查文件没有意外下载地址或私人数据。不要在会话中打印脚本内容。

- 默认只接受自带正文的 HTTPS 模拟资源，域名以 `.invalid` 结尾，设备不下载这些资源。相同地址去掉 # 参数后与 UA 组成唯一键，相同键必须共用正文和响应头。
- 实测下载须用 `--cases FILE` 指定经确认的用例文件，在线项删除 `content` 与 `headers`，在命令末尾加 `--https`。只测明确批准的 HTTPS 目标，禁止携带 URL 用户名或密码。默认使用公开无凭证的测试资源。真实订阅需要单独同意，须提示地址可能留在设备请求记录。禁止将地址、认证或临时传输链接直接放进终端命令、进程参数、报告、聊天和共享文件。
- 设备用例只支持 `link`、`type`、`user_agent` 以及模拟项的 `content`、`headers`。空 UA 表示脚本不指定，不能据此认定请求实际用了哪种 UA。相同地址和 UA 只下载一次，两版解析器共享同一响应。脚本不自动跟随解析器的 retry 请求。要验证第二轮请显式增加对应 UA 用例。脚本看不到重定向后的最终地址，以请求地址模拟。build 取设备环境，离线 build 仅用于本地模拟。
- 先向用户说明两版、样例/目标、最大执行次数、预计 HTTP 请求数与不改配置的范围。取得明确同意后才调用 run_script 或发送脚本。已有同范围授权时直接继续。禁止擅自改用 run_task、停止引擎、推送通知或申请配置变更。

## 用原生 MCP 执行及回收

1. 用 `get_resource(type="script",location="resource-parser.js")` 检查目标 Mac 保存的脚本缓存。已配置其他脚本位置时按对应位置查询。将其下载回复传给 `python3 "$S/scripts/transfer.py" cache`，获取时间戳、字节数与 SHA-256。与候选及基线分开核对。
2. 核实 `shasum -a 256 "$J/run.js"` 等于已确认任务的摘要。脚本大于 32 KiB 且不超过 4 MiB 时调用一次不带参数的 `run_script` 获取上传链接。将回复传给 `python3 "$S/scripts/transfer.py" upload --job "$J" --approved-sha256 "$APPROVED_SHA256"`。把 APPROVED_SHA256 设为此前核实的值。上传即触发执行，记下返回的 engine_index。上传程序会在发送前创建 `upload-attempt.sha256` 防止重复提交。该文件仅表示有过尝试，不能证明执行成功。禁止删除它来重试。链接有效 10 分钟，单次上传需在首字节后 30 秒内完成。32 KiB 以内可用原生 script 参数，严禁在对话中公开内容。超出上限时拆分后重新确认范围。
3. 只查该索引的 `get_engine_log(engine_index=…)`。将下载回复传给 `python3 "$S/scripts/transfer.py" log --job "$J"`。工具按行解码 Base64，仅接收一个匹配 jobId 的 QXDIAG1 结果，核对摘要、用例数、状态并过滤字段。成功后读取 `$J/report.json`，不要覆盖已有报告。
4. 空日志可能表示尚未结束。短暂等待后仅重查同一引擎，最多三次。若上传结果不明，先查 list_js_engines 或 list_request_logs 的 engine 记录确认。多条匹配、内容错误或无法确定是否执行时，保留证据并停止，不自动重交。过期的下载链接可重新请求。严禁为取日志再次运行脚本。
5. 用步骤 1 重查缓存。对比同一 build 和同组输入的离线报告、设备报告及前后实际缓存摘要。真实 HTTP 请求失败单独列出。Mac 导入、iCloud 上传与 iPhone 验证均不由本任务代替。只汇报脱敏结果。
