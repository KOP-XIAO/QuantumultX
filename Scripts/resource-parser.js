/** 
☑️ 资源解析器 ©𝐒𝐡𝐚𝐰𝐧  ⟦2027-01-02 10:39⟧
----------------------------------------------------------
🛠 发现 𝐁𝐔𝐆 请反馈: https://t.me/ShawnKOP_Parser_Bot
⛳️ 关注 🆃🅶 相关频道: https://t.me/QuanX_API
📖 使用 教程: https://tinyurl.com/2jyygfom
🗣 🆃🄷🄰🄽🄺🅂 🆃🄾  @Jamie CHIEN, @M**F**, @c0lada, @Peng-YM, @vinewx, @love4taylor, @shadowdogy 

🤖 主要功能: 
❶ 将其它格式的⟦服务器订阅⟧解析成 𝐐𝐮𝐚𝐧𝐭𝐮𝐦𝐮𝐥𝐭 𝐗 格式
☑︎ 支持 𝐕2𝐫𝐚𝐲𝐍/𝗦𝗦(𝗥/𝗗)/𝗧𝗿𝗼𝗷𝗮𝗻/𝐕𝐋𝗲𝐬𝐬/𝗛𝗧𝗧𝗣(𝗦)/𝗔𝗻𝘆𝗧𝗟𝗦/𝗤𝘂𝗮𝗻𝘁𝘂𝗺𝘂𝗹𝘁(𝗫)/𝗦𝘂𝗿𝗴𝗲/𝐂𝐥𝐚𝐬𝐡/𝐒𝐡𝐚𝐝𝐨𝐰𝐫𝐨𝐜𝐤𝐞𝐭/𝐋𝐨𝐨𝐧/𝗛𝘆𝘀𝘁𝗲𝗿𝗶𝗮𝟮/𝗺𝗶𝗲𝗿𝘂 格式
☑︎ 提供说明 1⃣️ 中的可选个性化参数(筛选、重命名 等)
☑︎ 节点扫码识别疑似订阅链接时，点击通知跳转添加节点订阅
❷ 𝗿𝗲𝘄𝗿𝗶𝘁𝗲(重写) & 𝗳𝗶𝗹𝘁𝗲𝗿(分流) 的 转换 & 筛选 
☑︎ 用于禁用/修改远程引用中某(几)项 𝗿𝗲𝘄𝗿𝗶𝘁𝗲/𝗵𝗼𝘀𝘁𝗻𝗮𝗺𝗲/𝗳𝗶𝗹𝘁𝗲𝗿
☑︎ 𝐒𝐮𝐫𝐠𝐞/𝐂𝐥𝐚𝐬𝐡 类型规则 𝗹𝗶𝘀𝘁 与 模块 𝐦𝐨𝐝𝐮𝐥𝐞 的解析使用
----------------------------------------------------------
0️⃣ 在 ⟦订阅链接⟧ 后加 "#" 使用, 不同参数用 "&" 连接 
⚠️ ☞ "你的订阅连接#emoji=1&tfo=1&in=香港+台湾"
❖ 951+ 本地/iCloud 路径也支持 "#in=xxx&out=yyy"；路径参数优先，未提供时兼容资源片段第 ① 行的 #参数
❖ 分流/重写支持行首说明 {# note #}：950+ 保留说明，旧版仅输出规则正文；筛选、替换和策略修改只作用于正文
❖ 🚦 支持中文, "操作" 以下特殊字符时请先替换(URL-Encode) 🚦
  ∎ "+"⇒"%2B", 空格⇒"%20", "@"⇒"%40", "&"⇒"%26", "."⇒"\.", ","⇒"%2C"

1️⃣ ⟦𝐬𝐞𝐫𝐯𝐞𝐫 节点⟧ ➠ 参数说明:
⦿ emoji=1(国行设备用2)/-1, 添加/删除节点名内地区旗帜;
⦿ udp=1/-1, tfo=1/-1, 分别强制开启(关闭) 𝐮𝐝𝐩-𝐫𝐞𝐥𝐚𝐲/𝐟𝐚𝐬𝐭-𝐨𝐩𝐞𝐧;
⦿ uot=1, 开启 udp-over-tcp=true选项（仅限SS(R)）
⦿ cert=1/-1/domain, 分别开启/关闭 𝐭𝐥𝐬 证书验证；938+ 支持 domain 作为 tls-verification 校验证书域名，省略时沿用来源;
  ❖ csha/psha, tls-cert-sha256 以及 tls-pubkey-sha256 参数
  ❖ alpn, 标准 TLS 节点（含 WSS）的 ALPN，填写 h2、http/1.1 或有效的十六进制
⦿ in, out, regex, regout 分别为 保留、删除、正则保留、正则删除 节点;
⦿ node-region=HK、node-protocol=hy2, 按地区或协议保留节点，可与关键词筛选组合;
⦿ build 993+ 节点和分流面板可编辑作者在文件头声明的 #!arg switch、text、select，说明用同名 #!arg info;
⦿ #!arg title 可选显示标题，#!arg labels 按原选项顺序指定显示名。不改变参数名或实际取值;
⦿ 分流支持 #!arguments、[Argument] 和 Stash arguments-version: 1 的策略字段引用;
  ❖ in/out 仅对节点名匹配生效, 多参数(逻辑"或")用 "+", 逻辑"与"用 "." 表示;
  ❖ regex/regout 对节点的完整信息进行匹配(类型、端口、加密等);
  ❖ 示范: "in=香港.0\.2倍率+台湾&out=BGP&regex=iplc"
⦿ rename 重命名, "旧名@新名", "前缀@", "@后缀", 用 "+" 连接多个参数;
  ❖ 删除字段: "字段1.字段2☠️", 想删除 "." 时用 "\." 替代
  ❖ 示范: "rename=香港@𝐇𝐊+[𝐒𝐒]@+@[1𝐗]+流量.0\.2☠️"
  ❖ 先执行 rrname，再执行 replace 和 rename，最后处理地区旗帜
⦿ replace 正则替换节点中字段, 可用于重命名/更改加密方式等
  ❖ replace=regex1@𝘀𝘁𝗿1+regex2@𝘀𝘁𝗿2
⦿ ptn/npt=1-8, 将节点名英文/数字替换成样式 ⇒ 🅰/🄰/𝐀/𝗮/𝔸/𝕒/ᵃ/ᴬ, ①\❶\⓵\𝟙\¹\₁\𝟏\𝟷
⦿ delreg, 利用正则表达式来删除 "节点名" 中的字段(⚠️ 慎用)
⦿ aead=-1, 关闭 Vmess 的 AEAD 参数
⦿ host=xxx, 修改已有 host , 如要增加host，请用☠️结尾
⦿ obfs=vhttp/shttp, 指定 obfs=shadowsocks-http 或 obfs=vmess-http 的特殊需求
⦿ tsession=0/1/2, 0/1 代表关闭 tls-session-ticket/reuse，2 表示全部关闭
⦿ checkurl=xxx , 指定 server_check_url 参数
⦿ sort=1/-1 按节点名排序，x 随机，0 沿用原顺序
  ❖ 用 < 或 > 连接关键词或正则时，匹配整条节点配置并分组排序
  ❖ sort=🇭🇰>🇸🇬>🇯🇵>🇺🇸 , 靠前排序
  ❖ sort=IEPL<IPLC<BGP , 靠后排序
⦿ info=1, 开启通知提示机场 ✈️ 流量信息(如有提供);
  ❖ SIP008 订阅的已用和剩余流量可随解析结果回传，也可用 info=1 查看
⦿ flow=2022-06-02:1000:54, 到期日:总流量:已用量（GB）。手填优先，缺少的流量或日期由响应头、订阅数据或订阅提示补充。
⦿ 占位符，可用于 rename/replace 等操作
  ❖ $type0～$type8 用于插入节点类型标签，支持 HY2 和 MIERU。$type 与 $type8 同义
    ∎ rename=@|$type2
    ∎ 样式分别为 "𝐬𝐬","𝐒𝐒","🅢🅢","🆂🆂","ⓢⓢ","🅂🅂","𝕊𝕊","ˢˢ","SS"
  ❖ $types 输出普通缩写，$type0s～$type8s 输出对应字形，$typeu 输出统一的上标缩写
    ∎ 缩写：SS、SR、SK、VM、VL、TR、AT、HT、HY、MI
    ∎ AnyTLS 示例：$types → AT，$type5s → 🄰🅃，$typeu → ᴬᵀ
  ❖ $index0/1/2/3/4/5/6/7/8 占位符，将节点的序号作为可操作参数，如
    ∎ rename=@「$index1」
    ∎ 样式分别为 1\①\❶\⓵\𝟙\¹\₁\𝟏\𝟷
  ❖ $emoji1/2 占位符, 将emoji(🇭🇰 等)作为可操作参数
    ∎ rename=@「$emoji1」
  ❖ $tag 占位符，将订阅的 tag 作为可操作参数，如
    ∎ 可接数字以单独给 tag 添加字母/数字样式
    ∎ rename=@「$tag34」, 样式同下边的 ptn/npt
⦿ ⟦进阶参数⟧: 𝘀𝗳𝗶𝗹𝘁𝗲𝗿/𝘀𝗿𝗲𝗻𝗮𝗺𝗲, 传入一段 base64 编码的脚本, 可用于更为复杂的[过滤/重命名] 需求
  ❖ 说明: https://github.com/KOP-XIAO/QuantumultX/pull/9

2⃣️ ⟦𝐫𝐞𝐰𝐫𝐢𝐭𝐞 重写⟧/⟦𝐟𝐢𝐥𝐭𝐞𝐫 分流⟧ ➠ 参数说明:
⦿ 分流资源可直接读取 𝐕2𝐫𝐚𝐲𝐍 路由规则 JSON 数组，支持域名及 IP 段。
⦿ in, out, 根据关键词 保留/禁用 相关分流、重写规则;
⦿ inhn, outhn, “保留/删除”主机名(𝒉𝒐𝒔𝒕𝒏𝒂𝒎𝒆);
  ❖ 示范: 禁用 "淘宝比价" 及 "weibo" 的 js 同主机名
  𝐡𝐭𝐭𝐩𝐬://𝐦𝐲𝐥𝐢𝐬𝐭#out=tb_price.js+wb_ad.js&outhn=weibo
⦿ regex/regout, 正则保留/删除, 请自行折腾正则表达式;
  ❖ 可与 in(hn)/out(hn) 一起使用，in(hn)/out(hn) 会优先执行;
  ❖ 对 𝒉𝒐𝒔𝒕𝒏𝒂𝒎𝒆 & 𝐫𝐞𝐰𝐫𝐢𝐭𝐞/𝐟𝐢𝐥𝐭𝐞𝐫 同时生效(⚠️ 慎用)
⦿ policy 参数, 用于直接指定策略组，或为 𝐒𝐮𝐫𝐠𝐞 类型 𝗿𝘂𝗹𝗲-𝘀𝗲𝘁 生成策略组(默认"𝐒𝐡𝐚𝐰𝐧"策略组);
⦿ pset=regex1@policy1+regex2@policy2, 为同一分流规则中不同关键词(允许正则表达式)指定不同策略组;
⦿ replace 参数, 正则替换 𝐟𝐢𝐥𝐭𝐞𝐫/𝐫𝐞𝐰𝐫𝐢𝐭𝐞 内容, regex@newregex;
  ❖ pset/replace 的正则可直接使用 +。正则中的 @ 写作 %40，右侧文本中的 + 写作 %2B。
  ❖ 将淘宝比价中脚本替换成 lite 版本(如有此版本的脚本)
    ∎ replace=(price)(.*)@$1_lite$2
⦿ dst=rewrite/filter，分别为将 𝐦𝐨𝐝𝐮𝐥𝐞&𝗿𝘂𝗹𝗲-𝘀𝗲𝘁 转换成 重写/分流;
  ❖ ⚠️ 默认将 𝐦𝐨𝐝𝐮𝐥𝐞 转换到重写, 𝗿𝘂𝗹𝗲-𝘀𝗲𝘁 转成分流
  ❖ 需要转换拒绝类 url-regex 时，将资源添加到重写；build 844+ 可同时保留分流规则。
  ❖ 将模块作为分流资源添加即可提取规则，识别有误时可指定 dst=filter
⦿ cdn=1, 将 github 脚本的地址转换成免翻墙 fastly.jsdelivr.net/gh
⦿ fcr=1/2/3, 为分流规则添加 force-cellular/multi-interface/multi-interface-balance 参数，强制移动数据/混合数据/负载均衡
⦿ via=接口, 为分流规则添加 via-interface 参数, 0 表示 via-interface=%TUN%
⦿ 代理链的路径为 本机 → 中转节点 → 落地节点 → 目标网站
  ① 在「添加节点 → URI」粘贴 落地订阅地址#relay=香港中转&tag=示例，点按通知确认添加落地节点和中转规则。tag 只标记这对资源，不创建策略组。
  ② relay 填已有中转节点或策略组名。中转规则按落地服务器地址去重，请关闭这份分流的「策略偏好」。
  ③ 在目标网站的分流中指定实际落地节点或策略组并启用代理链，如 #policy=美国住宅&via=0。
  手动添加时，同一订阅分别添加到节点和分流。节点入口忽略 relay，只有分流这份需要填写中转策略。

3⃣️ 其他参数
⦿ build 921+ 的远程 HTTP(S) 资源可用 UA=1，以 Shadowrocket 的 User-Agent 重拉一次
  ❖ user-agent=ExampleClient%2F1.0，指定自定义 User-Agent，有值时优先使用
  ❖ 远程节点订阅默认用 Quantumult X，首轮无法导入且符合条件时换 UA 重试一次。链接参数 UA=0 关闭自动重试
  ❖ 面板「UA 替换」可选 Shadowrocket、Surge iOS、Stash、Loon iOS、Mihomo 或 Clash Verge Rev
⦿ 通知参数 ntf=0/1，每次刷新最多显示一条解析结果
  ❖ 𝘀𝗲𝗿𝘃𝗲𝗿/𝗿𝗲𝘄𝗿𝗶𝘁𝗲/𝗳𝗶𝗹𝘁𝗲𝗿 默认提示跳过及异常。ntf=0 仅关键提醒，ntf=1 显示结果汇总
  ❖ 节点订阅设置 ntf=0 后，已导入节点时静默跳过不支持的协议，全部导入失败仍提醒
  ❖ 未导入条目按原因归组，每组最多显示三条原始 URI 或规则
  ❖ cnt=1 高于 ntf。节点订阅和中转规则会列出保留节点的完整配置，可能含密码。普通重写和分流显示规则预览
  ❖ dbg=1 或 type=X 在已有横幅上补充输入格式
⦿ sfilter/srename 通过资源链接或路径的 #参数 设置，脚本须为每个输入节点返回一项结果
⦿ 重写资源 build 991+ 若重定向后相对脚本路径变化，可用 script-base=https%3A%2F%2Fcdn.example.com%2Fm%2F 固定脚本目录
⦿ 类型参数 type=domain-set/rule/module/loon/list/nodes
  ❖ 当解析器未能正确识别类型时, 可尝试使用此参数强制指定
⦿ 隐藏参数 hide=0, 禁用筛除的分流/重写，默认方式为删除
⦿ profile=111 , URL-Scheme 添加 QuanX 类型配置中远程资源
----------------------------------------------------------
*/

/**
* 使用说明，
0️⃣ 在QuantumultX 配置文件中[general] 部分，加入 
resource_parser_url = https://raw.githubusercontent.com/KOP-XIAO/QuantumultX/master/Scripts/resource-parser.js
⚠️⚠️如提示"没有自定义解析器"，请长按右下角图标后点击左侧刷新按钮，更新资源，后台退出 app，直到出现解析器说明

------------------------------
*/

// ==== Parser Helper UI by Quantumult-X (918+) ====
var $parser = $parser || {};

// 解析器参数按需添加，模块参数带来源声明的默认值。
$parser.hashSchema = function () {
  // 原生入口不带参数。uiToHash 只需完整字段定义，保存时不必重新扫描节点或分流。
  var saving = arguments[0] === "save";
  var previewHash = arguments[0] === "preview" ? arguments[1] || "" : null;
  if (arguments[0] === "helpers") return {fileSettings, FlowExpiry, FlowTagFields, flow, HostsBlockRows, NodeHostname, IsIPv4, IsBareIPv6, regionFlag, regionCode, protocolNames, sourceArguments, argumentValues};
  var resource = typeof $resource === "undefined" || !$resource ? {} : $resource;
  var resourceType = String(resource.type || "").toLowerCase();
  var build = typeof $environment === "object" && $environment ?
    Number(String($environment.version || "").split("build")[1]) : NaN;
  if (arguments[0] === "local") return fileSettings(resource, build, arguments[1]);
  var grouped = build >= 992;
  // 只有面板首次编辑的本地路径才写入 local=1。手写路径沿用整组覆盖。
  function fileSettings(res, build, hash) {
    var link = res && res.link;
    if (!link || /^https?:\/\//i.test(link)) return null;
    var raw = hash == null ? link.slice(link.indexOf("#") + 1) : hash;
    if (!link.includes("#") && hash == null) raw = "";
    if (build >= 951 && (link.includes("#") || raw) && !/(?:^|&)local=1(?:&|$)/.test(raw)) return null;
    if (!(build >= 951)) raw = "";
    var first = typeof res.content === "string" ? /^[^\n]*/.exec(res.content)[0].trim() : "";
    var parts = /^#[ \t]*(?:[a-z][\w-]*|arg\.[^=&\r\n]+)=/i.test(first) ?
      first.slice(1).trimStart().split("&") : [];
    var remove = new Set(), path = [];
    function canonical(k) {
      if (k === "tls-verification") return "cert";
      if (k.startsWith("arg.")) {
        try { return "arg." + encodeURIComponent(decodeURIComponent(k.slice(4))); } catch (e) {}
      }
      return k;
    }
    for (var pair of raw.split("&")) {
      if (!pair || pair === "local=1") continue;
      if (pair.startsWith("local-off=")) {
        pair.slice(10).split("+").filter(Boolean).forEach(k => remove.add(canonical(k)));
      } else path.push(pair);
    }
    var shadowed = new Set(path.map(p => canonical(p.split("=",1)[0].trim())));
    var inherited = parts.filter(p => {
      var key = canonical(p.split("=",1)[0].trim());
      if (raw && (key === "sfilter" || key === "srename")) return false;
      return key && !shadowed.has(key) && !remove.has(key);
    });
    return {first:parts, path, remove, inherited, merged:path.concat(inherited).join("&")};
  }

  function HostsBlockRows(text) {
    if (!/^[ \t]*(?:0\.0\.0\.0|127\.0\.0\.1|::)[ \t]+\S/m.test(text)) return
    var result = [], mapped = new Set()
    for (var line of text.split("\n")) {
      var body = line.split("#", 1)[0].trim()
      if (!body || body.startsWith(";")) continue
      var [address, ...names] = body.split(/\s+/)
      if (!names.length || !(IsIPv4(address) || address.includes(":") && IsBareIPv6(address))) return
      if (!["0.0.0.0","127.0.0.1","::"].includes(address)) {
        for (var name of names) mapped.add(name.toLowerCase())
        continue
      }
      for (var name of names) {
        if (!name.includes(".") || /(?:^|\.)localhost\.?$|^localhost\.localdomain\.?$/i.test(name) ||
            !NodeHostname(name) || IsIPv4(name)) continue
        result.push(name)
      }
    }
    if (result.length) return result.filter(name => !mapped.has(name.toLowerCase())).map(name => "host," + name + ",reject")
  }

  function IsBareIPv6(host) {
    var tail = host.slice(host.lastIndexOf(":") + 1)
    if (tail.includes(".")) {
      var octets = tail.split(".")
      if (octets.length != 4 || octets.some(octet => !/^(?:0|[1-9]\d{0,2})$/.test(octet) || Number(octet) > 255)) {
        return false
      }
      host = host.slice(0, -tail.length) + "0:0"
    }
    var halves = host.split("::")
    if (halves.length > 2) return false
    var groups = halves.filter(Boolean).flatMap(half => half.split(":"))
    return groups.every(group => /^[0-9a-f]{1,4}$/i.test(group)) &&
      (halves.length == 2 ? groups.length < 8 : groups.length == 8)
  }

  function NodeHostname(value) {
    return typeof value == "string" && /^(?=.{1,254}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.?$/i.test(value)
  }

  function IsIPv4(host) {
    var octets = host.split(".")
    return octets.length == 4 && octets.every(octet => /^(?:0|[1-9]\d{0,2})$/.test(octet) && Number(octet) <= 255)
  }

  function protocolNames() {
    return {ss:"SS", shadowsocks:"SS", ssr:"SSR", shadowsocksr:"SSR", trojan:"Trojan",
      vmess:"VMess", vless:"VLESS", hysteria2:"Hy2", hy2:"Hy2", anytls:"AnyTLS", any:"AnyTLS",
      http:"HTTP", https:"HTTPS", socks:"SOCKS5", socks5:"SOCKS5", ssocks:"SOCKS5", "socks5-tls":"SOCKS5",
      mieru:"mieru", mierus:"mieru", tuic:"TUIC", hysteria:"Hy1", wg:"WireGuard", wireguard:"WireGuard", tailscale:"Tailscale"};
  }
  var flags;
  function regionFlag(name) {
    var tag = name.trim().replace(/^[^\p{L}\p{N}]+/u, "");
    if (!flags) flags = {"香港":"🇭🇰",HK:"🇭🇰","台湾":"🇹🇼","台灣":"🇹🇼",TW:"🇹🇼","日本":"🇯🇵",JP:"🇯🇵",
      "韩国":"🇰🇷","韓國":"🇰🇷",KR:"🇰🇷","新加坡":"🇸🇬",SG:"🇸🇬","美国":"🇺🇸","美國":"🇺🇸",US:"🇺🇸",
      "英国":"🇬🇧","英國":"🇬🇧",UK:"🇬🇧",GB:"🇬🇧","德国":"🇩🇪","德國":"🇩🇪",DE:"🇩🇪","法国":"🇫🇷","法國":"🇫🇷",
      FR:"🇫🇷","加拿大":"🇨🇦",CA:"🇨🇦","澳大利亚":"🇦🇺","澳洲":"🇦🇺",AU:"🇦🇺","澳门":"🇲🇴","澳門":"🇲🇴",MO:"🇲🇴"};
    var flag = /[\u{1f1e6}-\u{1f1ff}]{2}/u.exec(name);
    var region = /^(香港|台湾|台灣|日本|韩国|韓國|新加坡|美国|美國|英国|英國|德国|德國|法国|法國|加拿大|澳大利亚|澳洲|澳门|澳門|HK|TW|JP|SG|KR|US|UK|GB|DE|FR|CA|AU|MO)(?![a-z])/i.exec(tag);
    return flag ? flag[0] : region ? flags[region[1].toUpperCase()] : "";
  }
  function regionCode(flag) {
    return Array.from(flag, c => String.fromCharCode(c.codePointAt(0)-0x1f1e6+65)).join("");
  }

  function FlowExpiry(value) {
    var date = new Date(value + "T00:00:00Z")
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) == value ? date.getTime() / 1000 : NaN
  }

  function FlowTagFields(tag) {
    if (!tag || tag.length > 256) return
    var parts = tag.split(/[|｜;；]/)
    var fields = []
    for (var part of parts) {
      var text = part.trim().replace(/^[^\p{L}\p{N}]+/u, "")
      var date = /^(?:到期(?:时间|時間|日期)?|[过過]期(?:时间|時間|日期)|有效期至|套餐到期|订阅到期|訂閱到期|expires?(?:\s+(?:on|at|date))?|expiry(?:\s+date)?)\s*[:：]?\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T](\d\d?):(\d\d)(?::(\d\d))?)?$/i.exec(text)
      if (date) {
        var day = [date[1],date[2].padStart(2,"0"),date[3].padStart(2,"0")].join("-")
        var expiry = FlowExpiry(day)
        if (!Number.isFinite(expiry)) return
        if (date[4]) {
          if (+date[4] > 23 || +date[5] > 59 || +date[6] > 59) return
          expiry = new Date(+date[1], +date[2]-1, +date[3], +date[4], +date[5], +(date[6] || 0)).getTime() / 1000
        }
        fields.push(["expiry",expiry,day])
        continue
      }
      var capacity = /^(剩[余餘]流量|流量剩[余餘]|已用流量|流量已用|[总總]流量|套餐流量|流量[总總]量|(?:remaining|used|total)\s+(?:traffic|data|bandwidth)|(?:traffic|data|bandwidth)\s+(?:left|remaining|used))\s*[:：]?\s*(\d+(?:\.\d+)?)\s*([KMGT]i?B|B)(?:\s*\/\s*(\d+(?:\.\d+)?)\s*([KMGT]i?B|B))?$/i.exec(text)
      if (!capacity) return
      var key = /已用|used/i.test(capacity[1]) ? "used" : /剩|remaining|left/i.test(capacity[1]) ? "remaining" : "total"
      if (key == "total" && capacity[4]) return
      fields.push([key,FlowBytes(capacity[2],capacity[3])])
      if (capacity[4]) fields.push(["total",FlowBytes(capacity[4],capacity[5])])
    }
    return fields
  }

  function FlowBytes(value, unit) {
    return Math.round(Number(value) * 1024 ** "BKMGT".indexOf(unit[0].toUpperCase()))
  }

  function flow() {
    var values = {}, conflict = false
    function add(key, value) {
      if (!Number.isSafeInteger(value) || value < 0) { conflict = true; return }
      if (key in values && values[key] != value) conflict = true
      values[key] = value
    }
    function read(tag) {
      var fields = FlowTagFields(tag)
      if (!fields) return false
      for (var [key,value,day] of fields) {
        add(key,value)
        if (day) values.day = day
      }
      return true
    }
    function result() {
      var {used, remaining, total, expiry} = values
      if (conflict || remaining > total || used > total ||
          (used !== undefined && remaining !== undefined && total !== undefined &&
           Math.abs(used + remaining - total) > 1)) return null
      return values
    }
    return {read, result}
  }

  // 在同一层的逗号处分隔，保留引号和内嵌数组或对象。
  function fields(text) {
    var list = [], start = 0, quote = "", depth = 0;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = "";
      } else if (c === '"' || c === "'") quote = c;
      else if (c === "[" || c === "{") depth++;
      else if (c === "]" || c === "}") depth = Math.max(0, depth - 1);
      else if (!depth && c === ",") { list.push(text.slice(start, i).trim()); start = i + 1; }
    }
    return list.concat(text.slice(start).trim());
  }
  // v2 三个入口会被单独提取。声明只在这里读取，主流程也用同一份默认值。
  function _moduleItems(content, argInfo, stashRules) {
    var items = [], seen = Object.create(null);
    content = content.replace(/^\uFEFF/, "");
    function scalar(value) {
      var s = value.trim();
      if (/^".*"$/.test(s)) {
        try { return JSON.parse(s); } catch (e) { return s.slice(1, -1); }
      }
      return /^'.*'$/.test(s) ? s.slice(1, -1).replace(/''/g, "'") : s;
    }
    function add(source, name, spec) {
      if (!name || seen[name] || /[{}\x00-\x1f]/.test(name)) return;
      var key;
      try { key = "arg." + encodeURIComponent(name); } catch (e) { return; }
      var type = String(spec.type || "").trim().toLowerCase();
      if (/^(number|integer|url)$/.test(type)) { spec["value-type"] = type; type = "text"; }
      if (type === "input") type = "text";
      var numeric = /^(number|integer)$/i.test(spec["value-type"]);
      var item = { type: type, key: key, label: spec.title || name, value: spec.default || "" };
      if (spec.description) item.description = spec.description;
      if (type === "switch") {
        item.onValue = "true";
        item.offValue = "false";
        item.value = /^(true|1|yes|on)$/i.test(item.value);
      } else if (type === "select") {
        if (!spec.options || !spec.options.length) return;
        item.options = spec.options.filter(function (option) { return option.value !== undefined; })
          .map(function (option) { return { label: option.label || option.value, value: option.value }; });
        if (!item.options.length) return;
        if (!item.options.some(function (option) { return option.value === item.value; })) {
          item.value = source === "stash" ? "" : item.options[0].value;
        }
        if (!item.value && !item.options.some(function (option) { return option.value === ""; })) {
          item.options = [{ label: "请选择", value: "" }].concat(item.options);
        }
      } else if (type !== "text") return;
      var hints = [];
      if (type === "text") {
        if (numeric) item.keyboard = "numeric";
        else if (/^url$/i.test(spec["value-type"]) || /^https?:\/\//i.test(item.value)) item.keyboard = "url";
      }
      if (source === "stash") {
        if (/^(true|yes|1)$/i.test(spec.required)) hints.push("必填");
        var min = spec[numeric ? "minimum" : "min-length"], max = spec[numeric ? "maximum" : "max-length"];
        var limit = min != null && max != null ? min + "–" + max : min != null ? "至少 " + min : max != null ? "至多 " + max : "";
        if (limit) hints.push((numeric ? "范围 " : "长度 ") + limit + (numeric ? "" : " 字符"));
      }
      if (hints.length) item.description = [item.description, hints.join(" · ")].filter(Boolean).join("\n");
      // 绑定信息仅供脚本使用，不写入原生控件 JSON。
      // 同一校验同时供旧链接回填及实际保存使用。
      function validate(value) {
        if (/[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(value)) return item.label + " 只能填写单行内容";
        if (type === "switch" && !/^(true|false|1|0|yes|no|on|off)$/i.test(value)) return item.label + " 需要开关值";
        if (type === "select" && !item.options.some(function (option) { return option.value === value; })) return "请重新选择「" + item.label + "」";
        if (numeric && value && (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value) || !Number.isFinite(+value) ||
            /^integer$/i.test(spec["value-type"]) && !Number.isSafeInteger(+value))) return item.label + " 的数字无效";
        if (source !== "stash") return "";
        if (/^(true|yes|1)$/i.test(spec.required) && !value.trim()) return "请填写「" + item.label + "」";
        var size = numeric ? Number(value) : Array.from(value).length;
        if (value && (size < Number(spec[numeric ? "minimum" : "min-length"]) ||
            size > Number(spec[numeric ? "maximum" : "max-length"]))) return item.label + " 超出允许范围";
        return "";
      }
      Object.defineProperty(item, "binding", { value: { source: source, name: name, spec: spec, numeric: numeric, validate: validate } });
      seen[name] = true;
      items.push(item);
    }

    var lines;
    // 面板没有全局 YAML()。只读参数声明，正文留给主流程的 YAML 解析器。
    function mapping(value) {
      var result = Object.create(null);
      fields(value.slice(1, -1)).forEach(function (field) {
        var pair = /^([\w-]+)\s*:\s*(.*)$/.exec(field);
        if (pair) result[pair[1]] = pair[1] === "options" ? choices(pair[2]) : scalar(pair[2]);
      });
      return result;
    }
    function choices(value) {
      return /^\[.*\]$/.test(value) ? fields(value.slice(1, -1)).filter(Boolean).map(function (entry) {
        return /^\{.*\}$/.test(entry) ? mapping(entry) : choice(scalar(entry));
      }) : [];
    }
    if (content.includes("arguments:") && (stashRules || /^http:/m.test(content))) {
      var inline = /^arguments:[ \t]*\{(.*)\}[ \t]*(?:#.*)?\r?$/m.exec(content);
      if (inline) {
        fields(inline[1]).forEach(function (pair) {
          var entry = /^([\w.-]+)\s*:\s*(\{.*\})$/.exec(pair);
          if (entry) add("stash", entry[1], mapping(entry[2]));
        });
        return items;
      }
    }
    if (content.includes("arguments") && (/^arguments-version:[ \t]*["']?1["']?[ \t]*(?:#.*)?\r?$/m.test(content) ||
        /^arguments:[ \t]*(?:#.*)?\r?$/m.test(content) && /^http:[ \t]*(?:#.*)?\r?$/m.test(content))) {
      var indent = 0, spec, option, name;
      var start = /^arguments:[ \t]*(?:#.*)?\r?$/m.exec(content);
      if (!start) return items;
      var rest = content.slice(start.index + start[0].length);
      var stop = /^[^ \t\r\n#]/m.exec(rest);
      lines = (stop ? rest.slice(0, stop.index) : rest).split(/\r?\n/);
      for (var line of lines) {
        if (/^(?:\s*#|\s*$)/.test(line)) continue;
        var inlineOption = /^( +)-\s*(\{.*\})\s*(?:#.*)?$/.exec(line);
        if (spec && inlineOption) { spec.options.push(mapping(inlineOption[2])); option = null; continue; }
        var field = /^( +)(-\s+)?([\w.-]+)\s*:\s*(.*)$/.exec(line);
        if (!field) continue;
        if (!indent) indent = field[1].length;
        var prop = field[3], value = scalar(field[4].replace(/("(?:\\.|[^"\\])*"|'(?:''|[^'])*')|\s+#.*$/g, function (_, s) { return s || ""; }));
        if (field[1].length === indent) {
          if (spec) add("stash", name, spec);
          name = prop;
          spec = /^\{.*\}$/.test(value) ? mapping(value) : Object.create(null);
          if (!Array.isArray(spec.options)) spec.options = [];
          option = null;
        } else if (field[2] || option && field[1].length > option.depth) {
          if (field[2]) { option = { depth: field[1].length }; spec.options.push(option); }
          if (prop === "label" || prop === "value") option[prop] = value;
        } else {
          option = null;
          spec[prop] = prop === "options" ? choices(value) : value;
        }
      }
      if (spec) add("stash", name, spec);
      return items;
    }

    var desc = /#!arguments-desc/i.test(content.slice(0, 16384)) && /^[ \t]*#!arguments-desc[ \t]*=[ \t]*(.*)$/im.exec(content);
    var descriptions = Object.create(null);
    if (desc) desc[1].split(/\\n/).forEach(function (entry) {
      var pair = /^\s*([^:：\s]+)\s*[:：]\s*(.+)$/.exec(entry);
      if (pair) descriptions[pair[1]] = pair[2];
    });
    // 大部分模块只有几行声明，不为每条重写创建子串或逐条执行字段解析。
    var loon = false, titles = new Map(), labels = new Map();
    lines = [];
    for (var at = content.indexOf("#!"); at >= 0; at = content.indexOf("#!", at + 2)) {
      if (content.slice(at, at + 5).toLowerCase() !== "#!arg") continue;
      var left = at;
      while (left && /[ \t\uFEFF]/.test(content[left - 1])) left--;
      if (left && !/[\r\n]/.test(content[left - 1])) continue;
      var end = content.indexOf("\n", at);
      lines.push(content.slice(at, end < 0 ? content.length : end));
      if (end < 0) break;
      at = end - 2;
    }
    if (content.includes("[") && /\[\s*argument\s*\]/i.test(content)) {
      lines = content.match(/^[ \t]*(?:#!arg[^\r\n]*|\[[^\r\n]*\]|[^\s=;#]+[ \t]*=[ \t]*(?:input|select|switch|number|integer|url)\b[^\r\n]*)/gim) || [];
    }
    lines.forEach(function (line) {
      line = line.trim();
      if (/^\[.+\]/.test(line)) loon = /^\[\s*argument\s*\]/i.test(line);
      var arg = /^#!arg\s+(switch|text|select|number|integer|url|info|title|labels)\s+([^\s=]+)\s*=\s*(.*)$/i.exec(line);
      if (arg) {
        var type = arg[1].toLowerCase();
        if (type === "info" || type === "title" || type === "labels") {
          // 可选展示信息不占参数名。先后顺序不限，同名取首条非空内容。
          var target = type === "info" ? argInfo : type === "title" ? titles : labels;
          if (arg[3] && !target.has(arg[2])) target.set(arg[2], arg[3]);
          return;
        }
        var values = type === "select" ? arg[3].split(/\s*\|\s*/).filter(Boolean) : [arg[3]];
        add("qx", arg[2], { type: type, default: values[0], options: values.map(choice) });
        return;
      }
      var surge = /^#!arguments\s*=\s*(.*)$/i.exec(line);
      if (surge) {
        fields(surge[1]).forEach(function (pair, i) {
          var split = pair.indexOf(":");
          var name = (split < 0 ? pair : pair.slice(0, split)).trim();
          var value = split < 0 ? "" : scalar(pair.slice(split + 1));
          add("surge", name, { type: /^(true|false)$/i.test(value) ? "switch" : "text", default: value,
            description: descriptions[name] || (!i && desc ? desc[1].replace(/\\n/g, "\n") : "") });
        });
        return;
      }
      var plugin = loon && /^([^\s=;#]+)\s*=\s*(input|select|switch|number|integer|url)\s*(?:,(.*))?$/i.exec(line);
      if (plugin) {
        var spec = { type: plugin[2].toLowerCase(), options: [] };
        fields(plugin[3] || "").forEach(function (entry) {
          var meta = /^(tag|desc|type)\s*=\s*(.*)$/i.exec(entry);
          if (meta) spec[{tag:"title", desc:"description", type:"value-type"}[meta[1].toLowerCase()]] = scalar(meta[2]);
          else if (entry) spec.options.push(choice(scalar(entry)));
        });
        spec.default = spec.options.length ? spec.options[0].value : "";
        add("loon", plugin[1], spec);
      }
    });
    // 单独声明显示名，保留旧资源中冒号、等号等字符的原义。
    if (!titles.size && !labels.size) return items;
    for (var item of items) {
      var binding = item.binding, key = binding.name;
      if (titles.has(key)) {
        item.label = titles.get(key);
        binding.customTitle = true;
      }
      if (item.type !== "select" || !labels.has(key)) continue;
      var names = labels.get(key).split("|").map(s => s.trim());
      if (names.length !== item.options.length || names.includes("") || new Set(names).size !== names.length) continue;
      for (var i = 0; i < names.length; i++) item.options[i].label = names[i];
      binding.customLabels = true;
    }
    return items;

    function choice(value) { return { label: value, value: value }; }
  }


  function argumentValues(items, para, defer = false) {
    // 参数名区分大小写，原始文本不参与节点改名宏（$type、$index 等）的预处理。
    var overrides = new Map()
    if (para.includes("#")) {
      for (var pair of para.slice(para.indexOf("#") + 1).split("&")) {
        var pos = pair.indexOf("=")
        if (pos <= 4 || !pair.startsWith("arg.")) continue
        var key
        try { key = decodeURIComponent(pair.slice(4, pos)) } catch (err) { continue }
        if (!overrides.has(key)) overrides.set(key, pair.slice(pos + 1))
      }
    }
    var args = Object.create(null)
    for (var item of items) {
      var {name, source, numeric, validate} = item.binding
      var raw = overrides.get(name)
      var value = String(item.value), error = ""
      if (raw !== undefined) {
        try { value = decodeURIComponent(raw) }
        catch (err) { error = item.label + " 的参数编码无效" }
      }
      error = error || validate(value)
      if (error && source != "stash" && !defer) {
        if (item.binding.hidden) value = String(item.value)
        else throw new Error(error)
      }
      if (item.type == "switch") value = /^(true|1|yes|on)$/i.test(value) ? "true" : "false"
      args[name] = { name, source, value, defaultValue: item.value, numeric, toggle: item.type == "switch", error, explicit: raw !== undefined, label: item.label }
    }

    return args
  }

  // 三类资源共用声明、校验和参数保存。节点与分流只在明确的字段位置展开。
  function hasSourceArgs(text, server) {
    var head = text.slice(0,16384).replace(/^\uFEFF/,"");
    return /#!arg(?:[ \t]|uments[ \t]*=)|^[ \t]*\[[ \t]*argument[ \t]*\]/im.test(head) ||
      !server && /^arguments-version:[ \t]*1[ \t]*(?:#.*)?$/m.test(head);
  }
  function sourceArguments(text, server, link, preview, forcePolicy, definitionsOnly) {
    if (!(text.includes("{{{") || text.includes("${")) || !hasSourceArgs(text,server)) return;
    var header = text.slice(0,16384).replace(/^\uFEFF/,"");
    if (text.length > 16384 && text[16384] !== "\n") header = header.slice(0,Math.max(0,header.lastIndexOf("\n")));
    var stash = !server && /^arguments-version:[ \t]*1[ \t]*(?:#.*)?$/m.test(header) && /^arguments:/m.test(header);
    var declarations = [], hints = new Map();
    if (!stash) {
      var inHeader = true, inArgs = false;
      for (var line of header.split("\n")) {
        if (inHeader && /^\s*(?:[#;]|\/\/|$)/.test(line)) {
          if (/^\s*#!arg(?:[ \t]+(?:switch|select|text|info|title|labels)\s+|uments(?:-desc)?[ \t]*=)/i.test(line) &&
              line.length <= 4096) declarations.push(line);
          continue;
        }
        inHeader = false;
        if (/^\s*\[/.test(line)) {
          inArgs = /^\s*\[\s*argument\s*\]\s*(?:[#;]|\/\/|$)/i.test(line);
          if (inArgs) declarations.push("[Argument]");
        } else if (inArgs && !/^\s*(?:[#;]|\/\/)/.test(line) && line.length <= 4096) declarations.push(line);
      }
      if (!declarations.length) return;
    }
    var items = _moduleItems(stash ? header : declarations.join("\n"),hints,stash);
    if (!items.length) return;
    // 保存只需要声明与默认值，避免再次替换整份订阅或分流。
    if (definitionsOnly) return {items};
    var args = argumentValues(items,link,true);
    var surgeRules = !server && !stash && items.some(it => it.binding.source === "surge");
    var section = "", disabled = 0, enabled = 0, error = "", policyError = "", used = new Set();
    var budget = Math.max(1048576, text.length * 2);
    // 只接受与声明来源匹配的引用。Loon 的运行时变量和 Stash 的其它配置段保持原样。
    function lookup(token) {
      var triple = token.startsWith("{{{");
      var key = triple ? token.slice(3,-3) : token.slice(stash ? "${args.".length : 2,-1);
      var arg = args[key];
      if (!arg) return;
      if (triple) return arg.source === "qx" || arg.source === "surge" ? arg : undefined;
      if (stash) return token.startsWith("${args.") && arg.source === "stash" ? arg : undefined;
      if (arg.source === "loon") return arg;
    }
    var rows = stash ? /^(?:[\w-]+[ \t]*:|[ \t]*-[ \t]+[^\r\n]*\$\{args\.)[^\r\n]*/gm :
      /^(?:[^\r\n]*(?:\{\{\{|\$\{)[^\r\n]*|[ \t]*\[[\w -]+\][ \t]*(?:(?:[#;]|\/\/)[^\r\n]*)?)/gm;
    var output = text.replace(rows, expandRow);
    function expandRow(line) {
      if (stash) {
        var area = /^([\w-]+)[ \t]*:/.exec(line);
        if (area) {
          section = area[1];
          // 行内数组只处理带引号的规则标量。未识别的 YAML 仍按原文交给分流转换器。
          var list = section === "rules" && line.includes("${args.") && /^rules[ \t]*:\s*\[(.*)\](\s*(?:#.*)?)$/.exec(line);
          if (!list) return line;
          var values = fields(list[1]);
          if (!values.every(v => /^(?:"(?:\\.|[^"\\])*"|'(?:''|[^'])*')$/.test(v))) return line;
          var expanded = values.map(v => expandRow("- " + v)).filter(Boolean).map(v => v.slice(2));
          return "rules: [" + expanded.join(", ") + "]" + list[2];
        }
        if (section !== "rules") return line;
      } else {
        var heading = /^\s*\[([\w -]+)\]/.exec(line);
        if (heading) { section = heading[1].trim().toLowerCase(); return line; }
        if (section && !(server ? /^(server_local|proxy)$/ : /^(rule|rules|filter|filter_local)$/).test(section)) return line;
      }
      var row = line.trim();
      if (!row || /^(?:[#;]|\/\/)/.test(row)) return line;
      var prefix = "";
      if (!server) {
        var lead = stash ? /^[ \t]*-[ \t]+['"]?/.exec(line) : /^\{#.*?#\}\s*/.exec(row);
        if (lead) {
          prefix = lead[0];
          row = (stash ? line : row).slice(prefix.length);
        }
      }
      // Surge 可把整个类型字段写成参数，例如 RULE-SET，或用 # 注释掉这一条。
      // 预览禁用行时按声明的类型读取，保证再次编辑时仍能回填同一条规则的参数。
      var off = false;
      var gate = /^(\{\{\{[^{}]+\}\}\}|\$\{[^{}\s]+\})\s*/.exec(row);
      if (gate) {
        var toggle = lookup(gate[1]);
        var rest = row.slice(gate[0].length);
        if (surgeRules && toggle?.source === "surge" && !toggle.toggle &&
            (rest.startsWith(",") || /^[a-z][\w-]*\s*,/i.test(rest))) {
          used.add(toggle.name);
          off = toggle.value.trim() === "#";
          if (off && !preview) { disabled++; return ""; }
          var kind = (off ? toggle.defaultValue : toggle.value).trim();
          // 有的来源在已有类型前只放空串或 #。禁用时仍允许在面板编辑策略。
          if (off && kind === "#") kind = "";
          if (toggle.error || (rest.startsWith(",") ? !off && !/^[a-z][\w-]{0,63}$/i.test(kind) : kind !== "")) return line;
          row = kind + rest;
          gate = null;
        } else {
          if (!toggle?.toggle) return line;
          row = rest;
          off = toggle.value === "false";
        }
      }
      var start = -1, end = row.length, uri = false, policy = false;
      if (server) {
        var match = /^(?:ssr?|vmess|vless|trojan|hysteria2|hy2|anytls|any|mierus?|https?|socks5?|ssocks):\/\/[^#\s]+#/i.exec(row);
        if (match) { start = match[0].length; uri = true; }
        else if (/^(?:shadowsocks|vmess|vless|trojan|hysteria2|anytls|mieru|http|socks5)\s*=/i.test(row)) {
          var tag = /,\s*tag\s*=\s*/i.exec(row);
          if (tag && !row.slice(tag.index+tag[0].length).includes(",")) start = tag.index+tag[0].length;
        } else if (!gate || !/^(?:ssr?|vmess|vless|trojan|hysteria2|hy2|anytls|any|mierus?|https?|socks5?|ssocks):\/\/\S+/i.test(row)) return line;
      } else {
        var rule = /^(?:(?:host|domain)(?:[-_](?:keyword|suffix|wildcard|regex))?|ip[-_]cidr6?|ip6[-_]cidr|geoip|ip[-_]asn|user[-_]agent|rule-set|url[-_]regex)\s*,(?:[^,"']+|"[^"]*"\s*|'[^']*'\s*)(?:,\s*|$)|^(?:final|match)\s*,\s*/i.exec(row);
        if (!rule && /^(?:OR|AND|NOT)\s*,/i.test(row)) rule = /^(?:OR|AND|NOT)\s*,\s*\(\s*(?:\([^()]+\)\s*,\s*)*\([^()]+\)\s*\)\s*(?:,\s*|$)/i.exec(row);
        if (!rule && surgeRules && off && preview && row[0] === ",") rule = /^,[^,]+,\s*/.exec(row);
        if (rule) {
          var head = rule[0];
          if (surgeRules && head.includes("{{{")) {
            // 只在已识别的分流匹配字段内展开，不替换说明、脚本和其他配置段。
            var logical = /^(?:OR|AND|NOT)\s*,/i.test(head);
            head = head.replace(/\{\{\{[^{}]+\}\}\}/g, function (token) {
              var arg = lookup(token);
              if (arg?.source !== "surge") return token;
              used.add(arg.name);
              var value = arg.value;
              if (arg.error || !value.trim() || value.length > 4096 || /[,;{}#"']|(?:^|\s)\/\//.test(value) ||
                  logical && /[()]/.test(value) || /\s/.test(value) && !/^user[-_]agent\s*,/i.test(head)) return token;
              budget -= Math.max(0,value.length - token.length);
              if (budget < 0) { error ||= "参数展开内容过长"; return token; }
              return value;
            });
            row = head + row.slice(rule[0].length);
          }
          // 只展开策略字段，保留策略前后缀、尾项与注释。
          var policyPart = row.slice(head.length);
          var quoted = /^["']/.test(policyPart);
          var slot = quoted ? /^(["'])([^,"'#;\r\n]*)\1\s*(?=,|$|[#;]|\/\/)/.exec(policyPart) :
            /^[^,"'#;\r\n]*?(?=,|$|[#;]|\/\/|['"]\s*(?:#|$))/.exec(policyPart);
          var template = slot && (quoted ? slot[2] : slot[0]);
          if (template && /\{\{\{|\$\{/.test(template)) {
            start = head.length + (quoted ? 1 : 0);
            end = start + template.length;
            policy = true;
          }
        } else if (!gate || !/^(?:(?:host|domain)(?:-keyword|-suffix|-wildcard)?|ip-cidr6?|ip6-cidr|geoip|ip-asn)\s*,/i.test(row)) return line;
      }
      if (gate) {
        used.add(toggle.name);
        if (toggle.error) error ||= toggle.error;
      }
      if (start >= 0) {
        var field = row.slice(start,end), size = 0;
        var changed = field.replace(/\{\{\{[^{}]+\}\}\}|\$\{[^{}\s]+\}/g, function (token) {
          var arg = lookup(token);
          if (!arg || arg.toggle) return token;
          used.add(arg.name);
          var value = arg.value;
          if (arg.error || value.length > 256 || /[,;{}]|node_(?:type|emoji|tag|index)_prefix/i.test(value) ||
              policy && (!value.trim() || /[#="'\\]|(?:^|\s|:)\/\//.test(value) || stash && /:\s/.test(value))) {
            // 无默认策略的声明可以由用户补填，单行缺值交给规则转换器，避免拖累其它条目。
            if (!off && (!policy || arg.explicit && !forcePolicy)) {
              var reason = arg.error || "请检查「"+arg.label+"」的填写内容";
              if (policy) policyError ||= reason;
              else error ||= reason;
            }
            return token;
          }
          if (uri) value = encodeURIComponent(value);
          size += value.length;
          budget -= Math.max(0,value.length - token.length);
          if (size > 4096 || budget < 0) { error ||= "参数展开内容过长"; return token; }
          return value;
        });
        row = row.slice(0,start) + changed + row.slice(end);
      }
      if (off) disabled++;
      else enabled++;
      return off && !preview ? "" : prefix + row;
    }
    if (!used.size) return;
    items = items.filter(it => used.has(it.binding.name));
    for (var item of items) {
      var desc = hints.get(item.binding.name);
      if (desc) item.description = desc;
    }
    var empty = !preview && disabled > 0 && !enabled;
    if (empty) {
      var area = "";
      for (var line of output.split("\n")) {
        var title = stash ? /^([\w-]+)[ \t]*:/.exec(line) : /^\s*\[([\w -]+)\]/.exec(line);
        if (title) {
          area = title[1].trim().toLowerCase();
          if (stash && area === "rules" && !/^rules\s*:\s*(?:\[\s*\]\s*)?(?:#.*)?$/.test(line)) empty = false;
        } else if ((stash ? area === "rules" : surgeRules ? !area || /^(rule|rules|filter|filter_local)$/i.test(area) : area !== "argument") &&
            !/^\s*(?:[#;]|\/\/|$)/.test(line)) {
          empty = false;
          break;
        }
      }
    }
    return {items,output,disabled,error,policyError,empty};
  }

  // 992+ 只整理面板副本。原声明仍按作者顺序供正文替换和校验使用。
  function editableArgument(item) {
    // 只有一个值时作为常量参与替换。原始绑定仍可用于解析和透传。
    return item.type !== "select" || item.options.length >= 2;
  }
  function _moduleGroups(items) {
    var switches = [], groups = new Map(), rest = [], sections = [];
    var counts = new Map(), apps = new Set();
    var entries = items.map(function (original) {
      var item = Object.assign({}, original);
      Object.defineProperty(item, "binding", { value: original.binding });
      var title = item.label.trim();
      // 只使用标题中的明确前缀，不靠相邻参数猜归属，也不拆普通英文键名或网址。
      var prefix = !original.binding.customTitle && (original.binding.spec.title || /[\u3400-\u9fff]/.test(title)) &&
        /^([^-－–—|｜:：\[\]【】\/]{1,24})[-－–—|｜:：]\s*([^\s\/-].*)$/.exec(title);
      var name = prefix && prefix[1].trim(), label = name ? prefix[2] : title;
      if (item.description && item.description.trim() === title) delete item.description;
      if (item.type === "select" && !original.binding.customLabels) formatChoices(item, label);
      var app = item.type === "switch" && name && label === "脚本开关";
      if (app) apps.add(name);
      else if (name) counts.set(name, (counts.get(name) || 0) + 1);
      return { item, name, label, app };
    });
    for (var entry of entries) {
      var { item, name, label, app } = entry;
      if (app && (apps.size > 1 || counts.has(name))) {
        item.label = name;
        switches.push(item);
      } else if (!app && name && (apps.has(name) || counts.get(name) > 1 ||
                 apps.size > 1 && /[\u3400-\u9fff]/.test(name))) {
        if (!groups.has(name)) groups.set(name, []);
        item.label = label;
        groups.get(name).push(item);
      } else rest.push(item);
    }
    function group(title, rows) {
      if (rows.length) sections.push({ type: "group", title: title, items: rows });
    }
    group("🧩 应用开关", switches);
    groups.forEach(function (rows, name) { group("⚙️ " + name, rows); });
    group("🧩 模块设置", rest);
    return sections;

    function formatChoices(item, label) {
      var options = item.options;
      // 作者自定义的选项文字优先。0/1 也可能是次数或档位，必须有明确的开关语义。
      if (options.some(function (o) { return o.label !== o.value; })) return;
      var values = options.map(function (o) { return o.value.toLowerCase(); });
      if (values.length === 2 && values.includes("0") && values.includes("1")) {
        var hint = /^(?:设置为|设为)\s*([01])\s*(?:则|时)\s*(.+?)\s*[。.]?$/.exec(item.description || "");
        var exact = hint && (hint[2] === label || hint[2] === item.label);
        if (!exact && !(label === "脚本开关" && !item.description)) return;
        item.type = "switch";
        item.onValue = exact ? hint[1] : "1";
        item.offValue = item.onValue === "1" ? "0" : "1";
        item.value = item.value === item.onValue;
        delete item.options;
        if (exact) delete item.description;
        return;
      }
      var labels;
      if (values.includes("show") && values.includes("hide")) labels = {show:"显示", hide:"隐藏", auto:"自动"};
      else if (values.includes("on") && values.includes("off")) labels = {on:"开启", off:"关闭", auto:"自动"};
      else if (/日志(?:等级|级别)|log[ _-]?level/i.test(label)) {
        labels = {error:"错误", warn:"警告", warning:"警告", info:"信息", debug:"调试", trace:"跟踪",
          off:"关闭", none:"无", verbose:"详细", fatal:"致命错误", silent:"静默", default:"默认"};
      }
      if (!labels || !values.every(function (v) { return Object.prototype.hasOwnProperty.call(labels, v); })) return;
      var translated = values.map(function (v) { return labels[v]; });
      if (new Set(translated).size !== values.length) return;
      item.options = options.map(function (o, i) { return { label: translated[i], value: o.value }; });
    }
  }

  // 993+ 的节点、分流面板只看上一次原文。三个入口独立执行，不调用转换器或运行用户脚本。
  function _sourceSchema(schema) {
    function addSelectors(data) {
      var quick = [];
      if (server) {
        var order = map => Array.from(map).sort((a,b) => b[1]-a[1]);
        var regions = order(data.selectable || data.regions).slice(0,64).map(([flag,n]) => {
          var value = regionCode(flag);
          return {label:flag+" "+value+" ｜ "+n+" 条",value};
        });
        var kinds = order(data.available || data.counts).filter(([label]) => !data.hints.has(label))
          .map(([label,n]) => ({label:label+" ｜ "+n+" 条",value:label.toLowerCase()}));
        if (regions.length > 1 || /[#&]node-region=[A-Z]{2}(?:&|$)/.test(fragment)) quick.push(selector("node-region","保留地区","按原节点名称中的旗帜或地区简称筛选，和其他筛选同时生效。",regions,fragment));
        if (kinds.length > 1 || /[#&]node-protocol=[a-z0-9-]{1,16}(?:&|$)/.test(fragment)) quick.push(selector("node-protocol","保留协议","按转换后的节点协议筛选，在改名和编号前执行。",kinds,fragment));
      } else {
        var policies = Array.from(data.originalPolicies);
        if (policies.length > 1 && !/[#&]policy=/.test(link)) {
          quick.push(selector("pick-policy","选用已有策略", (via === "0" ? "从原规则中选一个落地策略，手填的 policy 优先。" : "保存为统一策略 policy。手填的统一策略优先。"),policies.map(value => ({label:value,value}))));
        }
      }
      if (quick.length) {
        var group = schema.sections.find(g => g.title === "⚡️ 快捷选择");
        if (group) group.items = quick;
        else schema.sections.push({type:"group",title:"⚡️ 快捷选择",items:quick});
      }
    }

    var text = resource.content;
    var link = String(resource.link || "");
    var fragment = link.includes("#") ? link.slice(link.indexOf("#")) : "";
    var server = resourceType === "server";
    var localParams = fileSettings(resource,build,previewHash);
    if (resourceType === "filter" && previewHash !== null) fragment = "#" + previewHash;
    if (localParams) fragment = "#" + localParams.merged;
    var relaySource = resourceType === "filter" && /(?:^#|&)relay=[^&]+/.test(fragment);
    if (relaySource) {
      server = true;
      // 不生效的分流参数仍通过 unknown 原样保留，移除 relay 后可再次编辑。
      var inactive = new Set(["policy","pset","fcr","via","hide","dst","pick-policy"]);
      schema.sections = schema.sections.map(group =>
        Object.assign({},group,{items:group.items.filter(it => !inactive.has(it.key))})).filter(g => g.items.length);
      // 中转规则按节点处理。只调整说明，保留参数、候选值与序列化方式。
      schema.sections[0] = _nodeFilterGroup();
      for (var group of schema.sections) for (var item of group.items) {
        if (item.key === "cnt") {
          item.label = "落地节点明细";
          item.description = "cnt=1 会在通知中列出保留节点的完整配置，可能含密码。此设置优先于 ntf。";
        } else if (item.key === "ntf") {
          item.description = "用 ntf 设置通知。正常生成中转规则或筛选无匹配时，默认静默。";
        } else if (item.key === "replace") {
          item.description = "用 replace 替换节点配置，再按替换后的地址生成中转规则。" + replaceHelp;
          item.placeholder = "old.example@new.example";
        } else if (item.key === "type") {
          item.description = "生成中转规则时，请将来源格式 type 保持为「自动识别」。";
        }
      }
      if (build >= 993) {
        var routing = schema.sections.find(g => g.items.some(it => it.key === "relay"));
        routing.title = "🔗 代理链 · 中转规则";
        var hop = routing.items.find(it => it.key === "relay");
        if (previewHash !== null) hop.label = "中转策略";
        hop.description = "relay 填已有中转节点或策略组名。请关闭本资源的「策略偏好」，避免覆盖中转策略。";
        if (/(?:^#|&)(?:policy|pset|via)=[^&]+/.test(fragment)) {
          hop.description += "\n生成中转规则时，原有的分流策略和接口参数不生效。移除 relay 后可再次编辑。";
        }
        var settings = schema.sections.find(g => g.items.some(it => it.key === "UA"));
        if (settings) {
          var agent = settings.items.find(it => it.key === "UA");
          Object.assign(agent, _userAgentItems(true)[0]);
        }
      }
    } else if (resourceType === "filter" && build >= 993) {
      // 开关仅用于面板，保留手填的其他接口。已有自定义接口时不提供竞争开关。
      var via = /(?:^#|&)via=([^&]*)/.exec(fragment)?.[1];
      var policyGroup = schema.sections.find(g => g.items.some(it => it.key === "policy"));
      var network = schema.sections.find(g => g.items.some(it => it.key === "via"));
      if (!via || via === "0") {
        var toggle = {type:"switch",key:"use-relay",label:"启用代理链",
          onValue:"1",offValue:"",value:true,
          description:"先添加中转规则，再把「统一策略」设为落地节点或策略组。开启后写入 via=0。"};
        policyGroup.items.splice(1,0,toggle);
        if (via === "0") {
          policyGroup.title = "🔗 代理链 · 目标分流";
          var exit = policyGroup.items.find(it => it.key === "policy");
          exit.label = "落地策略";
          exit.placeholder = "已有落地节点或策略组";
          exit.description = "policy 填实际落地节点或策略组名。留空沿用原策略，来源无策略时用 Shawn。";
          toggle.description = "落地节点的地址需命中中转规则。关闭仅移除 via=0，保留落地策略。";
          // 仅隐藏添加页中的重复入口。回填和首行继承仍按原始 via 处理。
          if (!saving && previewHash === null) network.items = network.items.filter(it => it.key !== "via");
        }
      } else {
        network.items.find(it => it.key === "via").description = "当前用 via 指定接口。移除此项并保存后，可在「分流策略」中启用代理链。";
      }
    }
    if (server && build >= 993 && !relaySource) {
      schema.sections[0].items.push({type:"switch",key:"del",label:"同名仅留首条",onValue:"1",offValue:"",
        description:"用 del=1 按最终名称去重，同名仅保留第一条。"});
    }
    if (server && build >= 993 && /[#&]node-(?:region|protocol)=/.test(fragment)) {
      // 原文缺失、超限或协议消失后，已有筛选仍可在主页撤销。
      addSelectors({regions:new Map(),counts:new Map(),hints:new Set()});
    }
    if (build < 993 || !Number.isFinite(build) || !text || typeof text !== "string" ||
        (resourceType !== "server" && resourceType !== "filter") || text.length > 1048576) return schema;
    try {
      if (saving && !hasSourceArgs(text, server)) return schema;
      // App 按 UTF-8 大小限制原文。离线模拟或旧缓存也遵守相同上限。
      if (text.length > 349525 && /[^\x00-\x7f]/.test(text)) {
        var bytes = text.length;
        for (var i = 0; i < text.length; i++) {
          var c = text.charCodeAt(i);
          if (c < 128) continue;
          bytes += c < 2048 || c >= 0xd800 && c <= 0xdfff ? 1 : 2;
          if (bytes > 1048576) return schema;
        }
      }
      var current = previewHash === null ? link : link.split("#",1)[0] + "#" + previewHash;
      if (localParams && localParams.merged) current = link.split("#",1)[0] + "#" + localParams.merged;
      var own = sourceArguments(text,server,current,true,false,saving);
      if (own) {
        schema.version = 2;
        schema.sections.unshift({type:"group",title:server || relaySource ? "🧩 订阅设置" : "🧩 分流设置",items:own.items.filter(editableArgument)});
        Object.defineProperty(schema,"bindings",{value:own.items});
        Object.defineProperty(schema,"moduleGroupCount",{value:1});
        text = own.output;
      }
      if (saving) return schema;
      var data = _inspectSource(text, server);
      if (own) { data.disabled = own.disabled; data.preview = null; }
      if (!data.total && !data.header && !data.hints.size) return schema;
      var hidden = new Set();
      if (relaySource) data.relay = true;
      var firstParams = !/^https?:\/\//i.test(link) && !link.includes("#") && /^\s*#[ \t]*[a-z][\w-]*=/i.test(text);
      // 混合配置可同时含节点与规则，识别出分流不应隐藏手动 relay 入口。
      if (server && data.total && !data.partial && !firstParams) {
        if (!data.counts.has("VMess")) hidden.add("aead");
        if (!data.counts.has("SS") && !data.counts.has("SSR")) hidden.add("uot");
        if (data.plain) { hidden.add("cert"); hidden.add("alpn"); }
      }
      if (link.includes("#")) {
        for (var pair of link.slice(link.indexOf("#") + 1).split("&")) {
          var key = pair.split("=", 1)[0].trim();
          hidden.delete(key === "tls-verification" ? "cert" : key);
        }
      }
      addSelectors(data);
      // 仅精简「添加参数」。旧链接、正在编辑的值和保存逻辑始终使用完整定义。
      Object.defineProperty(schema, "sourceInfo", { value: data });
      if (hidden.size) {
        Object.defineProperty(schema, "fullSections", { value: schema.sections });
        schema.sections = schema.sections.map(function (group) {
          return Object.assign({}, group, {items: group.items.filter(it => !hidden.has(it.key))});
        }).filter(group => group.items.length);
      }
    } catch (e) { /* 无法识别时保留原面板 */ }
    return schema;
  }

  function _inspectSource(text, server) {
    var data = {total:0, counts:new Map(), regions:new Map(), policies:new Map(), info:0, flow:{},
      plain:true, partial:false, originalPolicies:new Set(), preview:[], header:"", format:"", otherPolicies:0, hints:new Set()};
    if (server) { data.available = new Map(); data.selectable = new Map(); }
    var formats = new Set(), wrapped = false, limit = 30000;
    var plan = server && flow();
    // 只有回填时才统计去重。添加页和无关键词的主页不建立逐行索引。
    var hasKeywords = previewHash !== null && (/(?:^|&)\s*(?:in|out)=/.test(previewHash) ||
      !previewHash && !/^https?:\/\//i.test(resource.link || "") && /^\s*#\w+=/.test(text));
    if (!hasKeywords) data.preview = null;
    var ruleKeys = !server && hasKeywords ? new Set() : null;
    var destinations = ruleKeys && new Set();
    function count(map, key) { map.set(key, (map.get(key) || 0) + 1); }
    function unquote(s) { return s.trim().replace(/^(["'])(.*)\1$/, "$2"); }
    function displayName(raw) {
      try { return decodeURIComponent(raw); } catch (e) { return ""; }
    }
    // 面板没有 Buffer、atob 或解析主流程的 Base64Code。
    var lookup;
    function decode(input) {
      var s = input.replace(/\s/g,"").replace(/-/g,"+").replace(/_/g,"/").replace(/={1,2}$/,"");
      if (!s || s.length % 4 === 1 || /[^a-z0-9+/]/i.test(s)) return "";
      if (!lookup) {
        lookup = new Uint8Array(128);
        var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        for (var j = 0; j < 64; j++) lookup[alphabet.charCodeAt(j)] = j;
      }
      var decoded = new Uint8Array(Math.floor(s.length * 3 / 4)), n = 0, bits = 0, value = 0;
      for (var i = 0; i < s.length; i++) {
        value = (value << 6) | lookup[s.charCodeAt(i)];
        bits += 6;
        if (bits >= 8) { bits -= 8; decoded[n++] = value >> bits; }
      }
      var bytes = "";
      for (var p = 0; p < n; p += 4096) bytes += String.fromCharCode.apply(null,decoded.subarray(p,p+4096));
      return displayName(bytes.replace(/[%\x80-\xff]/g, c => "%" + c.charCodeAt(0).toString(16)));
    }
    var protocols = protocolNames();
    function node(kind, name, source, plain) {
      var key = typeof kind === "string" ? kind.toLowerCase() : "";
      if (!Object.prototype.hasOwnProperty.call(protocols,key)) { data.partial = true; return; }
      var label = protocols[key];
      if (["TUIC","Hy1","WireGuard","Tailscale"].includes(label) ||
          label === "Hy2" && build < 965 || label === "mieru" && build < 968) {
        data.hints.add(label); data.partial = true;
        if (label === "Tailscale") return;
      }
      count(data.counts,label);
      formats.add(source);
      data.total++;
      if (!plain || !["SS","SSR","HTTP","SOCKS5"].includes(label)) data.plain = false;
      if (typeof name !== "string" || !name || name.length > 512) {
        if (!data.hints.has(label)) count(data.available,label);
        data.preview = null;
        return;
      }
      if (data.preview) data.preview.push(name);
      var tag = name.trim().replace(/^[^\p{L}\p{N}]+/u, "");
      if (/流量|剩[余餘]|[到过過]期|有效期|traffic|bandwidth|data|expir/i.test(tag) && plan.read(name) ||
          /^(?:剩[余餘]流量|流量剩[余餘]|已用流量|[总總]流量|到期|套餐到期|订阅到期|訂閱到期|有效期至|重置|距[离離]下次重置|expires?\b|remaining traffic|(?:官网|官網|电报群|TG群|Telegram)\s*[:：|])/i.test(tag)) {
        data.info++;
        return;
      }
      var flag = regionFlag(name);
      if (flag) count(data.regions,flag);
      if (!data.hints.has(label)) {
        count(data.available,label);
        if (flag) count(data.selectable,flag);
      }
    }
    function nodeLine(line) {
      if (hasKeywords && /[?&](?:type|network|transport)=(?:grpc|h2|httpupgrade|xhttp|splithttp|kcp|quic)(?:[&#]|$)/i.test(line)) data.uncertain = true;
      var uri = /^([\w-]+):\/\/(\S.*)$/.exec(line);
      if (uri) {
        var kind = uri[1].toLowerCase(), body = uri[2], pos = body.indexOf("#");
        if (/^https?$/.test(kind) && !/^(?:[^/?#]*@)?(?:\[[^\]]+\]|[^:/?#]+):\d+(?:[?#]|\/?(?:[?#]|$))/.test(body)) {
          data.partial = true; return;
        }
        var name = pos < 0 ? "" : displayName(body.slice(pos + 1));
        if (kind === "mierus" && !name) {
          var profile = /[?&]profile=([^&]+)/.exec(body);
          if (profile) name = displayName(profile[1]);
        } else if (kind === "vmess" && !name) {
          try {
            var record = JSON.parse(decode(body.split("?",1)[0]));
            name = record.ps;
            if (/^(?:grpc|h2|kcp|quic|httpupgrade|xhttp)$/i.test(record.net)) data.uncertain = true;
          } catch (e) {}
        } else if (kind === "ssr" && !name) {
          var remark = /[?&]remarks=([^&]+)/.exec(decode(body));
          if (remark) name = decode(remark[1]);
        }
        node(kind, name, "URI", /^(ss|ssr|http|socks5?)$/.test(kind) && !/[?]/.test(body));
        return;
      }
      var pair = /^([^=]+)=([^,]+),/.exec(line);
      if (!pair) { data.partial = true; return; }
      var tag = /,\s*tag\s*=\s*(.+)$/i.exec(line);
      var noTLS = !/tls|obfs|plugin|security|reality/i.test(line.replace(/,\s*over-tls\s*=\s*false\b/i,""));
      if (tag || /:\d+\s*$/.test(pair[2])) {
        var type = pair[1].trim();
        if (/^shadowsocks$/i.test(type) && /,\s*ssr-protocol\s*=/i.test(line)) type = "ssr";
        if (/^http$/i.test(type) && /,\s*over-tls\s*=\s*true/i.test(line)) type = "https";
        node(type, tag && tag[1], "Quantumult X", noTLS);
      } else node(pair[2].trim(), unquote(pair[1]), "代理配置", noTLS);
    }
    function rule(kind, policy, match) {
      count(data.counts,kind);
      data.total++;
      if (policy) {
        if (typeof policy !== "string" || policy.length > 40 || /[=:@/?#%\\\x00-\x1f]|[a-z0-9_-]{28,}|tskey-|token|password|bearer/i.test(policy)) {
          policy = "自定义";
        }
        if (data.originalPolicies.size < 12 && policy !== "自定义" && !/[,{}$&\x7f]|^reject-(?:drop|tinygif)$/i.test(policy)) data.originalPolicies.add(policy);
        if (/^(?:direct|reject|proxy|reject-drop|reject-tinygif)$/i.test(policy)) policy = policy.toUpperCase();
        if (data.policies.size < 12 || data.policies.has(policy)) count(data.policies,policy);
        else data.otherPolicies++;
      }
      if (!match || match.length > 512) data.preview = null;
      if (data.preview) data.preview.push(match);
    }
    function ruleLine(row) {
      if (row.length > 8192) { data.partial = true; return; }
      var s = unquote(row.replace(/^\{#.*?#\}\s*/, "").replace(/^-\s+/,"").replace(/\s+#.*$/,""));
      if (!s) return;
      if (ruleKeys && data.preview) {
        if (ruleKeys.has(row)) {
          if (!data.duplicates) data.duplicates = new Set();
          data.duplicates.add(data.total);
        } else ruleKeys.add(row);
      }
      var comma = s.indexOf(",");
      if (comma < 0) {
        if (/^(?:\d{1,3}\.){3}\d{1,3}(?:\/\d+)?$|^[a-f0-9]*:[a-f0-9:]+(?:\/\d+)?$/i.test(s)) rule("IP","",s);
        else if (/^(?:\+?\.)?[\p{L}\p{N}*?_.-]+\.[\p{L}\p{N}_-]+\.?$/u.test(s)) rule("域名","",s);
        else data.partial = true;
        return;
      }
      var key = s.slice(0,comma).trim().replace(/_/g,"-").toLowerCase();
      var fields = s.split(",",4), policy = unquote(fields[2] || "");
      var modifier = /^(?:no-resolve|pre-matching|extend(?:ed)?-matchi(?:n)?g)$/i;
      if (modifier.test(policy.replace(/_/g,"-"))) {
        policy = unquote(fields[3] || "");
        if (modifier.test(policy.replace(/_/g,"-"))) policy = "";
      }
      if (/^via-interface=/i.test(policy)) policy = "";
      if (fields.length > 3 || /\s+#/.test(row)) data.preview = null;
      var match = unquote(fields[1]);
      if (destinations && data.preview && !data.duplicates?.has(data.total)) {
        var identity = key.replace(/^domain(?=-|$)/,"host").replace(/^ip-cidr6$/,"ip6-cidr") + "," + match;
        if (destinations.has(identity)) data.uncertain = true;
        destinations.add(identity);
      }
      formats.add(/^host(?:-|$)/.test(key) ? "Quantumult X" : "规则列表");
      if (/^(?:host|domain)(?:-suffix|-keyword|-wildcard)?$/.test(key)) rule("域名",policy,match);
      else if (/^(?:ip-cidr6?|ip6-cidr|geoip|ip-asn)$/.test(key)) rule("IP",policy,match);
      else if (/^(?:match|final)$/.test(key)) rule("兜底", match);
      else if (/^(?:process-name|process-path|user-agent|rule-set|url-regex|domain-regex|and|or|not|src-port|dest-port|dst-port|src-ip-cidr)$/.test(key)) {
        rule("其他", /^(?:and|or|not|url-regex|domain-regex)$/.test(key) ? "" : policy);
        data.hints.add(key.toUpperCase());
      } else data.partial = true;
    }
    // 只读取规则集自身的短文本字段，不枚举或展示规则正文中的任意键值。
    function metadata(key, value) {
      if (!/^(?:name|title|author|date|updated?|updated[_-]?at|last[_-]?update[dr]?|version|desc|description|homepage|homepage-url|repo|repository)$/i.test(key) ||
          typeof value !== "string" || value.length > 512 || /[\r\n]/.test(value) || data.header.length >= 16384) return;
      data.header += "\n# " + key + ": " + value;
    }
    function jsonSource(obj) {
      if (!obj || typeof obj !== "object") return false;
      if (server) {
        var list = Array.isArray(obj) ? obj : obj.proxies || obj.servers || obj.outbounds;
        if (!Array.isArray(obj)) for (var k of Object.keys(obj)) metadata(k,obj[k]);
        if (!list && obj.id && obj.add) list = [obj];
        if (obj["proxy-providers"] && typeof obj["proxy-providers"] === "object") {
          list = Array.isArray(list) ? list.slice() : [];
          for (var provider of Object.values(obj["proxy-providers"])) {
            if (provider?.type === "inline" && Array.isArray(provider.payload)) {
              for (var item of provider.payload) list.push(item);
            } else data.partial = true;
          }
        }
        if (!Array.isArray(list)) return false;
        for (var entry of list) {
          if (typeof entry === "string") { nodeLine(entry); continue; }
          if (!entry || typeof entry !== "object") { data.partial = true; continue; }
          var kind = entry.add && entry.id && !entry.protocol ? "vmess" : entry.type || entry.protocol || (entry.method ? "ss" : "");
          if (obj.outbounds && /^(direct|freedom|reject|block|blackhole|dns|selector|urltest)$/i.test(kind)) continue;
          if (/(?:grpc|xhttp|quic|kcp|httpupgrade)/i.test(entry.network || entry.streamSettings?.network || "")) data.uncertain = true;
          node(kind,entry.name || entry.ps || entry.remarks || entry.tag, obj.proxies || obj["proxy-providers"] ? "Clash / Stash" :
            entry.ps && entry.add ? "VMess JSON" : obj.servers && entry.method ? "SIP008" : "JSON", false);
        }
      } else {
        var list = Array.isArray(obj) ? obj : obj.payload || obj.rules;
        if (!Array.isArray(list)) return false;
        data.format = "JSON";
        if (!Array.isArray(obj)) {
          for (var key of Object.keys(obj)) metadata(key,obj[key]);
        }
        for (var entry of list) {
          if (typeof entry === "string") { ruleLine(entry); continue; }
          if (!entry || (!Array.isArray(entry.ip) && !Array.isArray(entry.domain))) { data.partial = true; continue; }
          data.format = "v2rayN";
          if (entry.enabled === false || /^(?:2|dns)$/i.test(entry.ruleType)) continue;
          for (var field of ["domain","ip"]) if (Array.isArray(entry[field])) {
            for (var term of entry[field]) {
              if (typeof term !== "string" || !term || term.startsWith("#")) continue;
              rule(field === "ip" ? "IP" : "域名",entry.outboundTag || "");
            }
          }
          if (entry.process?.length) data.hints.add("进程条件");
        }
      }
      return true;
    }
    // 仅提取代理列表顶层的 name / type，不把网络选项中的 type 当作协议。
    function yamlProxy(line) {
      var item = {};
      if (line.length > 8192 || !line.includes("}")) { data.partial = true; return; }
      for (var field of fields(line.slice(line.indexOf("{") + 1, line.lastIndexOf("}")))) {
        var part = /^["']?(name|type)["']?\s*:\s*(.+)$/.exec(field);
        if (part) item[part[1]] = unquote(part[2]);
      }
      node(item.type,item.name,"Clash / Stash",false);
    }
    // 把明确声明为 inline 的 payload 交给同一个列表扫描器。忽略远程 URL 和嵌套选项。
    function yamlNodes(lines) {
      if (!/^proxy-providers\s*:/im.test(text) && !/^(?:title|name|description|updated|author|homepage|version):/im.test(text)) return yamlList(lines);
      var inside = false, level = 0, prop = 0, inline = false, payload = [], collecting = false;
      function finishProvider() {
        if (inline && payload.length) yamlList(payload);
        else if (level) data.partial = true;
        payload = []; prop = 0; inline = collecting = false;
      }
      for (var line of lines) {
        if (!line || /^\s*#/.test(line)) continue;
        if (/^\S/.test(line)) {
          if (inside) finishProvider();
          level = 0;
          inside = /^proxy-providers\s*:/i.test(line);
          var meta = /^([a-z][\w-]*):\s*(.+)$/i.exec(line);
          if (meta && meta[2].length < 512) metadata(meta[1],unquote(meta[2]));
          continue;
        }
        if (!inside) continue;
        var depth = line.search(/\S/);
        if (depth < 0) continue;
        if (!level || depth <= level) {
          if (level) finishProvider();
          level = depth;
          var compact = /^\s*[^:]+:\s*\{(.+)\}\s*(?:#.*)?$/.exec(line);
          if (compact) for (var field of fields(compact[1])) {
            if (/^["']?type["']?\s*:\s*["']?inline["']?$/i.test(field)) inline = true;
            var list = /^["']?payload["']?\s*:\s*(\[.*\])$/i.exec(field);
            if (list) payload.push("proxies: " + list[1]);
          }
          continue;
        }
        if (!prop) prop = depth;
        if (collecting && (depth > prop || depth === prop && /^\s*-/.test(line))) { payload.push(line); continue; }
        if (depth !== prop) continue;
        collecting = false;
        if (/^\s*type:\s*["']?inline["']?\s*(?:#.*)?$/i.test(line)) inline = true;
        if (/^\s*payload\s*:/i.test(line)) {
          payload.push(line.trimStart().replace(/^payload/i,"proxies"));
          collecting = true;
        }
      }
      if (inside) finishProvider();
      yamlList(lines);
    }
    function yamlList(lines) {
      var open = false, indent, current, propertyIndent;
      function flush() {
        if (current) node(current.type,current.name,"Clash / Stash",false);
        current = null;
      }
      for (var line of lines) {
        if (!line.trim() || /^\s*#/.test(line)) continue;
        if (/^proxies\s*:/i.test(line)) {
          flush();
          var inline = /^proxies\s*:\s*\[(.*)\]\s*(?:#.*)?$/i.exec(line);
          indent = undefined;
          open = !inline;
          if (inline) {
            for (var record of fields(inline[1])) if (record) yamlProxy(record);
          } else if (!/^proxies\s*:\s*(?:#.*)?$/i.test(line)) data.partial = true;
          continue;
        }
        if (!open) continue;
        if (hasKeywords && /\bnetwork\s*:\s*["']?(?:grpc|h2|httpupgrade|xhttp|kcp|quic)\b/i.test(line)) data.uncertain = true;
        if (/^[^\s-]/.test(line)) { flush(); open = false; continue; }
        var start = /^(\s*)-\s+/.exec(line);
        if (start && (indent == null || start[1].length <= indent)) {
          flush();
          indent = start[1].length;
          propertyIndent = start[0].length;
          current = {};
          line = line.slice(propertyIndent);
        } else if (!current || line.search(/\S/) !== propertyIndent) continue;
        if (line.length > 8192) { data.partial = true; continue; }
        if (/^\s*\{/.test(line)) {
          yamlProxy(line);
          current = null;
        } else {
          var part = /^\s*(name|type)\s*:\s*(.+?)\s*$/.exec(line);
          if (part) current[part[1]] = unquote(part[2].replace(/\s+#.*$/,""));
        }
      }
      flush();
    }

    text = text.trim();
    if (server && text.length >= 12 && !/[.:,#]/.test(text)) {
      var decoded = decode(text);
      if (decoded) { text = decoded.trim(); wrapped = true; }
    }
    if (!text) return data;
    var first = 0;
    while (first < text.length && first < 16384) {
      var end = text.indexOf("\n",first);
      var head = text.slice(first, end < 0 ? text.length : end).trim();
      if (head && !/^(?:#|;|\/\/)/.test(head)) break;
      first = end < 0 ? text.length : end + 1;
    }
    if (first <= 16384) data.header = text.slice(0,first);
    text = text.slice(first).trim();
    if (server && first && text.length >= 12 && !/[.:,#]/.test(text)) {
      var decoded = decode(text);
      if (decoded) { text = decoded.trim(); wrapped = true; }
    }
    if (/^(?:\{(?!#)|\[\s*["{\]])/.test(text)) {
      try { if (jsonSource(JSON.parse(text))) return finish(); } catch (e) { data.partial = true; }
    }
    var lines = text.split(/\r?\n/,limit + 1);
    if (lines.length > limit) { lines.pop(); data.limited = limit; data.partial = true; }
    if (!server && !data.limited && /^(?:0\.0\.0\.0|127\.0\.0\.1|::)[ \t]/m.test(text)) {
      var hosts = HostsBlockRows(text);
      if (hosts) {
        for (var row of hosts) ruleLine(row);
        data.format = "Hosts";
        return finish();
      }
    }
    if (server && /^(?:proxies|proxy-providers)\s*:/im.test(text)) yamlNodes(lines);
    else {
      var area = "", yaml = !server && /^(?:payload|rules):/mi.test(text);
      if (yaml) data.format = "Clash / Stash";
      for (var raw of lines) {
        var line = raw.trim();
        if (!line || /^(?:#|;|\/\/)/.test(line)) continue;
        var section = /^\[([\w -]+)\]$/.exec(line);
        if (section) { area = section[1].trim().toLowerCase(); continue; }
        if (yaml && !/^(?:payload|rules):/i.test(raw) && /^[a-z][\w-]*:/i.test(raw)) {
          var pair = /^([a-z][\w-]*):\s*(.*)$/i.exec(raw);
          if (pair) metadata(pair[1],unquote(pair[2]));
          area = "other";
          continue;
        }
        var inline = yaml && /^(?:payload|rules):\s*\[(.*)\]\s*(?:#.*)?$/i.exec(raw);
        if (inline) {
          for (var record of fields(inline[1])) if (record) ruleLine(record);
          area = "other";
          continue;
        }
        if (yaml && /^(payload|rules):\s*(?:#.*)?$/i.test(raw)) { area = "rules"; continue; }
        if (area && !(server ? /^(proxy|server_local)$/ : /^(rule|rules|filter|filter_local)$/).test(area)) continue;
        if (line.length > 8192) { data.partial = true; continue; }
        if (server) nodeLine(line);
        else ruleLine(line);
      }
    }
    return finish();
    function finish() {
      var values = plan && plan.result();
      if (values) {
        var left = values.remaining;
        if (left === undefined && values.used !== undefined && values.total !== undefined) left = values.total - values.used;
        if (left !== undefined) {
          var unit = 0;
          while (left >= 1024 && unit < 4) { left /= 1024; unit++; }
          data.flow.remaining = Number(left.toFixed(2)) + ["B","KB","MB","GB","TB"][unit];
        }
        data.flow.expiry = values.day;
      }
      var format = data.format || (formats.size === 1 ? formats.values().next().value : "");
      if (format === "规则列表" || format === "代理配置" || format === "URI") format = "";
      data.format = [wrapped && "Base64", format].filter(Boolean).join(" / ");
      return data;
    }
  }

  function selector(key,label,description,options,fragment) {
    var current = fragment && fragment.slice(1).split("&").find(p => p.startsWith(key+"="));
    if (current && key.startsWith("node-")) {
      var value = current.slice(key.length+1);
      if (value && /^[a-z0-9-]{1,16}$/i.test(value) && !options.some(o => o.value === value))
        options.push({label:value+"（当前未识别）",value});
    }
    return {type:"select",key,label,description,value:"",options:[{label:key.startsWith("node-")?"全部":"不更改",value:""}].concat(options)};
  }
  function _overrideOptions() {
    return [
      { label: "沿用来源", value: "" },
      { label: "强制开启", value: "1" },
      { label: "强制关闭", value: "-1" }
    ];
  }
  function _emojiOptions() {
    return [
      { label: "沿用旗帜", value: "" },
      { label: "🇭🇰 添加旗帜", value: "1" },
      { label: "添加旗帜（国行）", value: "2" },
      { label: "移除旗帜", value: "-1" }
    ];
  }
  function _ptnOptions() {
    return [
      { label: "原样", value: "" },
      { label: "🅰🅱 实心方块", value: "1" },
      { label: "🄰🄱 描边方块", value: "2" },
      { label: "𝐀𝐁 加粗", value: "3" },
      { label: "𝗮𝗯 加粗小写", value: "4" },
      { label: "𝔸𝔹 双线", value: "5" },
      { label: "𝕒𝕓 双线小写", value: "6" },
      { label: "ᵃᵇ 小写上标", value: "7" },
      { label: "ᴬᴮ 大写上标", value: "8" }
    ];
  }
  function _nptOptions() {
    return [
      { label: "原样", value: "" },
      { label: "①②③ 圈号", value: "1" },
      { label: "❶❷❸ 实心圈号", value: "2" },
      { label: "⓵⓶⓷ 双圈", value: "3" },
      { label: "𝟙𝟚𝟛 双线", value: "4" },
      { label: "¹²³ 上标", value: "5" },
      { label: "₁₂₃ 下标", value: "6" },
      { label: "𝟏𝟐𝟑 粗体", value: "7" },
      { label: "𝟷𝟸𝟹 等宽", value: "8" }
    ];
  }

  function _notificationItems(node) {
    return [
      { type: "select", key: "ntf", label: "解析通知",
        description: "用 ntf 设置解析通知。正常导入及筛选无匹配项时默认静默。",
        options: [
          { label: "异常提醒（默认）", value: "" },
          { label: "仅关键提醒", value: "0" },
          { label: "显示汇总", value: "1" }
        ] },
      { type: "switch", key: "cnt", label: node ? "节点明细" : "规则预览",
        description: node ? "用 cnt 列出保留节点的完整配置，优先于解析通知设置。" :
          "用 cnt 查看最多 10 条输出规则的位置和类型，优先于解析通知设置。",
        onValue: "1", offValue: "" }
    ];
  }

  function _userAgentItems(relay) {
    var link = resource.link;
    if ((build > 0 && build < 921) ||
        (typeof link === "string" && link && !/^https?:\/\//i.test(link))) return [];

    var automatic = resourceType === "server" || relay;
    var presets = [
      { label: "Surge iOS", agent: "Surge iOS/3618" },
      { label: "Stash", agent: "Stash" },
      { label: "Loon iOS", agent: "Loon/991 CFNetwork/3896.100.1.1.1 Darwin/27.0.0" },
      { label: "Mihomo（Clash.Meta）", agent: "clash.meta" },
      { label: "Clash Verge Rev", agent: "clash-verge/v2.5.10" }
    ];
    return [{
      type: "select", key: "UA", label: "UA 替换",
      description: grouped ? (automatic ? "默认先用 Quantumult X，无法识别时自动换 UA 重试一次。自定义请在链接中填写 user-agent。" +
        (build >= 993 ? "更改后保存资源会重新下载。" : "") :
        "UA=1 使用 Shadowrocket。自定义请在链接中填写 user-agent。" + (resourceType === "rewrite" ? "保存后需手动更新资源才会重新下载。" :
          resourceType === "filter" && build >= 993 ? "更改后保存资源会重新下载。已停用的分流等启用后再更新。" : "")) :
        (automatic ? "默认先用 Quantumult X。节点订阅无法导入且符合条件时自动换 UA 重取一次。" : "") +
        "build 921+ 的远程 HTTP(S) 资源可用所选 UA 重取一次。Shadowrocket 对应 UA=1，自定义使用 user-agent。",
      options: [
        { label: automatic ? "自动重试（默认）" : "Quantumult X 默认", value: "" },
        { label: "Shadowrocket", value: "UA=1" }
      ].concat(presets.map(function (preset) {
        return { label: preset.label, value: "user-agent=" + encodeURIComponent(preset.agent) };
      }))
    }];
  }

  function _ruleFilterGroup(rewrite) {
    var regexTarget = rewrite ? "规则正文和主机名" : "规则正文";
    return {
      type: "group",
      title: "🔎 规则筛选",
      items: [
        { type: "tags", key: "in", label: "保留规则",
          description: "用 in 保留正文命中任一关键词的规则。", placeholder: "weibo" },
        { type: "tags", key: "out", label: "排除规则",
          description: "用 out 排除正文命中任一关键词的规则。" + (grouped ? "与 in 同时命中时，排除优先。" : ""), placeholder: "ad.example.com" },
        { type: "select", key: "hide", label: "筛除处理", value: "1",
          description: grouped && rewrite ? "hide=0 将关键词筛除的规则保留为禁用。全部筛空时，可禁用的规则仍会保留为关闭状态。" :
            (rewrite ? "hide=0 将关键词筛除的规则保留为禁用。build 991+ 若全部筛空，可禁用的重写会保留为关闭状态。" :
            "同时使用 in 和 out 时，hide=0 仅将 out 命中的规则保留为禁用。正则筛除直接移除。"),
          options: [
            { label: "移除（默认）", value: "1" },
            { label: "保留为禁用", value: "0" }
          ] },
        { type: "text", key: "regex", label: "正则保留",
          description: "用 regex 匹配" + regexTarget + "，保留命中的条目。", placeholder: "weibo|bilibili" },
        { type: "text", key: "regout", label: "正则排除",
          description: "用 regout 匹配" + regexTarget + "，排除命中的条目。", placeholder: "ad|tracking" }
      ]
    };
  }

  var formatHelp = "用 type 手动指定来源格式，默认自动识别。";
  var replaceHelp = "填写 正则@替换文本。多项用 + 连接。正则中的 @ 写作 %40，替换文本中的 + 写作 %2B。";
  function _nodeFilterGroup() {
    return { type: "group", title: "🔎 节点筛选",
          items: [
            { type: "tags", key: "in", label: "保留节点",
              description: "用 in 按节点名匹配，命中任一标签即可保留。同一标签内用 . 连接时须同时命中，字面点写作 \\.",
              placeholder: "香港.IPLC" },
            { type: "tags", key: "out", label: "排除节点",
              description: grouped ? "用 out 排除命中的节点。与 in 同时命中时，排除优先。" : "用 out 按节点名排除，关键词写法同 in。", placeholder: "BGP.试用" },
            { type: "text", key: "regex", label: "正则保留",
              description: grouped ? "用 regex 匹配整条配置，在改名和排序前保留命中的节点。" : "用 regex 匹配整条配置，保留命中的节点。", placeholder: "香港|IPLC" },
            { type: "text", key: "regout", label: "正则排除",
              description: grouped ? "用 regout 匹配整条配置，在改名和排序前排除命中的节点。" : "用 regout 匹配整条配置，排除命中的节点。", placeholder: "试用|到期" }
          ] };
  }
  if (resourceType === "server" || resourceType === "uri") {
    return _sourceSchema({
      version: 1,
      sections: [
        _nodeFilterGroup(),
        { type: "group", title: "🏷️ 命名排序",
          items: [
            { type: "text", key: "rename", label: "节点改名",
              description: "用 rename 改名，填 旧名@新名、前缀@ 或 @后缀。多项用 + 连接，末尾加 ☠️ 可删除片段。",
              placeholder: "香港@HK+@[1X]" },
            { type: "text", key: "rrname", label: "前置改名",
              description: "用 rrname 先于正则替换和节点改名执行，写法同 rename。",
              placeholder: "香港@HK" },
            { type: "select", key: "emoji", label: "地区旗帜",
              description: "用 emoji 添加、移除或沿用节点名中的旗帜。",
              options: _emojiOptions() },
            { type: "select", key: "ptn", label: "字母样式",
              description: "用 ptn 调整节点名中的英文字母。", options: _ptnOptions() },
            { type: "select", key: "npt", label: "数字样式",
              description: "用 npt 调整节点名中的数字。", options: _nptOptions() },
            { type: "text", key: "sort", label: "节点排序",
              description: "用 sort 在改名与旗帜处理后排序。1 正序，-1 逆序，x 随机，0 沿用原序。用 > 或 < 连接关键词或正则，按整条配置分组。",
              placeholder: "🇭🇰>🇯🇵>🇺🇸" }
          ] },
        { type: "group", title: "🔌 连接设置",
          items: [
            { type: "select", key: "udp", label: "UDP 中继",
              description: "用 udp 为支持的协议设置 UDP 中继，留空沿用来源。", options: _overrideOptions() },
            { type: "select", key: "tfo", label: "TCP Fast Open",
              description: "用 tfo 为支持的协议设置 TCP Fast Open，留空沿用来源。", options: _overrideOptions() },
            { type: "switch", key: "uot", label: "UDP over TCP",
              description: "用 uot 为 SS/SSR 节点启用 UDP over TCP（build 665+）。",
              onValue: "1", offValue: "" },
            { type: "select", key: "aead", label: "VMess AEAD",
              description: "用 aead 调整 VMess AEAD，留空沿用来源。", options: _overrideOptions() },
            { type: "text", key: "cert", label: "证书校验",
              description: grouped ? "cert 优先于来源设置。填 1 开启、-1 关闭，或指定独立的校验域名。" : "cert 填 1 开启，-1 关闭。build 938+ 可填独立于握手 SNI 的校验域名。",
              placeholder: "1 / -1 / cert.example.com" },
            { type: "text", key: "host", label: "主机名",
              description: "用 host 替换 TLS 或混淆主机名。协议支持时，末尾加 ☠️ 可补写缺失字段。",
              placeholder: "cdn.example.com" },
            { type: "text", key: "alpn", label: "TLS ALPN",
              description: "alpn 用于标准 TLS（含 WSS），可填 h2、http/1.1 或有效十六进制。",
              placeholder: "h2" },
            { type: "text", key: "checkurl", label: "测速地址",
              description: "checkurl 填完整测速 URL，可含查询参数。",
              placeholder: "https://example.com/ping", keyboard: "url" }
          ] },
        { type: "group", title: "🔔 通知与流量",
          items: _notificationItems(true).concat([
            { type: "switch", key: "info", label: "订阅流量",
              description: "用 info 显示有效流量数据，可并入解析通知。",
              onValue: "1", offValue: "" },
            { type: "text", key: "flow", label: "手填流量",
              description: "手填优先，缺少的流量或日期由响应头、订阅数据或订阅提示补充。flow 可填到期日或 到期日:总量:已用量（GB）。",
              placeholder: "2027-06-30:1000:54" }
          ]) },
        { type: "group", title: "⚙️ 高级设置",
          items: _userAgentItems().concat([
            { type: "select", key: "type", label: "来源格式",
              description: formatHelp,
              options: [
                { label: "自动识别", value: "" },
                { label: "节点订阅", value: "nodes" },
                { label: "节点列表", value: "list" },
                { label: "Clash", value: "clash" }
              ] },
            { type: "text", key: "replace", label: "正则替换",
              description: "用 replace 对整条节点配置做正则替换。" + replaceHelp,
              placeholder: "Example@Sample" }
          ]) }
      ]
    });
  }

  var isFilter = resourceType === "filter";
  var sections = [_ruleFilterGroup(!isFilter)];
  if (isFilter) {
    sections.push(
      { type: "group", title: "🧭 分流策略",
        items: [
          { type: "text", key: "policy", label: "统一策略",
            description: "用 policy 统一策略。留空沿用原策略，来源无策略时用 Shawn。",
            placeholder: "Proxy" },
          { type: "text", key: "pset", label: "策略映射",
            description: grouped ? "先应用 policy，再用 pset 映射。填 正则@策略，多项用 + 连接。字面 @ 和 + 分别写 %40 和 %2B。" : "pset 在 policy 之后生效。填 正则@策略，多项用 + 连接。正则中的 @ 写作 %40，策略名中的 + 写作 %2B。",
            placeholder: "weibo@Proxy" }
        ] },
      { type: "group", title: "🔗 网络路由",
        items: [
          { type: "select", key: "fcr", label: "接口模式",
            description: "用 fcr 设置分流规则的网络接口模式。",
            options: [
              { label: "沿用来源", value: "" },
              { label: "强制蜂窝数据", value: "1" },
              { label: "混合接口", value: "2" },
              { label: "负载均衡", value: "3" }
            ] },
          { type: "text", key: "via", label: "指定接口",
            description: "用 via 指定接口名，填 0 使用 %TUN%。" + (build >= 993 ? "使用「启用代理链」开关时无需另填。" : ""),
            placeholder: "0" },
          { type: "text", key: "relay", label: "生成中转规则",
            description: "将落地节点订阅添加到分流后，relay 填中转节点或策略组名。" +
              (build >= 993 ? "网站分流请用「启用代理链」。" : "请关闭中转规则的「策略偏好」。"),
            placeholder: "已有中转节点或策略组名" }
        ] }
    );
  } else {
    sections.push(
      { type: "group", title: "🌐 主机筛选",
        items: [
          { type: "tags", key: "inhn", label: "保留主机名",
            description: "用 inhn 保留 hostname 列表中命中任一关键词的主机名。", placeholder: "api.example.com" },
          { type: "tags", key: "outhn", label: "排除主机名",
            description: "用 outhn 排除 hostname 列表中命中任一关键词的主机名。", placeholder: "ad.example.com" }
        ] },
      { type: "group", title: "✏️ 规则编辑",
        items: [
          { type: "text", key: "replace", label: "正则替换",
            description: "用 replace 对规则正文和合并后的主机名做正则替换。" + replaceHelp,
            placeholder: "example@sample" },
          { type: "switch", key: "cdn", label: "链接转 CDN",
            description: "用 cdn 将重写规则中的 GitHub Raw 链接改为 jsDelivr 链接。",
            onValue: "1", offValue: "" }
        ] }
    );
  }

  sections.push({
    type: "group",
    title: "🔔 通知设置",
    items: _notificationItems(false)
  });
  var typeOptions = [{ label: "自动识别", value: "" }];
  if (isFilter) {
    typeOptions.push({ label: "分流规则", value: "rule" }, { label: "域名集合", value: "domain-set" });
  } else {
    typeOptions.push({ label: "Surge 模块", value: "module" }, { label: "Loon 插件", value: "loon" });
  }
  var conversion = [
    { type: "select", key: "type", label: "来源格式", description: formatHelp, options: typeOptions },
    { type: "select", key: "dst", label: "转换目标",
      description: "用 dst 指定转换目标，默认将 Surge 模块转为重写，规则集转为分流。",
      options: [
        { label: "自动转换", value: "" },
        { label: "重写", value: "rewrite" },
        { label: "分流", value: "filter" }
      ] }
  ];
  if (isFilter) {
    conversion.push({ type: "text", key: "replace", label: "正则替换",
      description: "用 replace 对规则正文做正则替换，保留行首说明。" + replaceHelp,
      placeholder: "example@sample" });
  }
  if (resourceType === "rewrite" && /^https?:\/\//i.test(resource.link || "") &&
      build >= 991 &&
      (/[#&]script-base=/.test(resource.link) || String(resource.content || "").includes("./") && /(?:script-path\s*=|script\(|\burl:)\s*["']?\.\.?\//i.test(resource.content || ""))) {
    conversion.push({ type: "text", key: "script-base", label: "相对脚本目录", keyboard: "url",
      description: "用 script-base 固定 ./ 和 ../ 的起点。仅当资源有跳转且保存后脚本路径变化时填写可信目录。",
      placeholder: "https://cdn.example.com/module/" });
  }
  sections.push({ type: "group", title: "⚙️ 高级设置", items: conversion.concat(_userAgentItems()) });
  // 快捷选择只生成已有的 inhn 参数。排除项、变量及含凭据的地址不进入选项。
  if (!saving && resourceType === "rewrite" && build >= 993 && typeof resource.content === "string" && !/[#&]inhn=/.test(resource.link || "")) {
    var hosts = new Set(), sample = resource.content.slice(0,65537);
    for (var row of sample.split("\n").slice(0,sample.length > 65536 ? -1 : undefined)) {
      var declared = /^\s*hostname\s*=\s*(?:%[a-z]+%\s*)?(.+)$/i.exec(row);
      if (!declared || declared[1].length > 8192) continue;
      for (var text of declared[1].split(",")) {
        var host = text.trim().replace(/:\d+$/,"");
        if (/^(?!-)[a-z0-9_.*?-]{1,128}\.[a-z0-9_-]+$/i.test(host) && !/[a-z0-9_-]{28,}/i.test(host)) hosts.add(host);
        if (hosts.size >= 32) break;
      }
      if (hosts.size >= 32) break;
    }
    if (hosts.size > 1) sections.push({type:"group",title:"⚡️ 快捷选择",items:[
      selector("pick-host","选用主机名","保存为保留主机名 inhn，按关键词匹配。手填主机名优先。",Array.from(hosts,value => ({label:value,value})))
    ]});
  }
  if (resourceType === "rewrite" && typeof resource.content === "string" && resource.content &&
      (resource.content.includes("#!") || resource.content.includes("[") && /\[\s*argument\s*\]/i.test(resource.content) ||
       resource.content.includes("arguments:") || resource.content.includes("arguments-version:"))) {
    var argInfo = new Map();
    var items = _moduleItems(resource.content, argInfo);
    if (items.length) {
      // 只隐藏所有引用都能确定与本次转换无关的参数。未知或混合用途保留。
      var unused = Object.create(null), active = Object.create(null);
      var stash = items[0].binding.source === "stash";
      var area = "";
      if (stash || items.some(function (item) { return item.binding.source === "surge"; })) {
        var lines = stash ? resource.content.match(/^(?:[\w-]+:.*|[^\r\n]*\$\{args\..*)$/gm) :
          resource.content.match(/^.*\{\{\{.*$/gm);
        if (!lines) lines = [];
        for (var row of lines) {
          if (/^\s*(?:[#;]|\/\/)/.test(row)) continue;
          if (stash) {
            var section = /^([\w-]+):/.exec(row);
            if (section) area = section[1];
          }
          if (!row.includes(stash ? "${args." : "{{{")) continue;
          var blocked = stash ? /^(dns|proxies|proxy-groups|rules|rule-providers|proxy-providers)$/.test(area) :
            /^\s*\S+\s+\S+\s+header(?:\s+(?:#|;|\/\/).*)?\s*$/i.test(row);
          var refs = stash ? /\$\{args\.([\w.-]+)\}/g : /\{\{\{([^{}]+)\}\}\}/g;
          var match;
          while ((match = refs.exec(row))) (blocked ? unused : active)[match[1]] = true;
        }
      }
      var editable = items.filter(function (item) {
        var name = item.binding.name;
        item.binding.hidden = !!unused[name] && !active[name];
        return !item.binding.hidden && editableArgument(item);
      });
      var moduleGroups = grouped ? _moduleGroups(editable) :
        editable.length ? [{ type: "group", title: "🧩 模块设置", items: editable }] : [];
      // 分组和控件类型确定后再附加说明，避免说明文字影响 0/1 选项的显示方式。
      if (argInfo.size) {
        for (var group of moduleGroups) for (var control of group.items) {
          var binding = control.binding;
          if (argInfo.has(binding.name)) control.description = argInfo.get(binding.name);
        }
      }
      var schema = { version: 2, sections: moduleGroups.concat(sections) };
      Object.defineProperty(schema, "bindings", { value: items });
      Object.defineProperty(schema, "moduleGroupCount", { value: moduleGroups.length });
      return schema;
    }
  }
  return _sourceSchema({version: 1, sections: sections});
};

// hashToUI：回填已声明的字段，保留未识别参数的原文。
$parser.hashToUI = function (hash) {
  hash = hash || "";

  var schema = arguments[1] || $parser.hashSchema("preview",hash);
  var definitions = schema.fullSections || schema.sections;
  var allItems = Object.create(null);
  definitions.forEach(function (g) {
    g.items.forEach(function (it) { allItems[it.key] = it; });
  });

  // 可见性与继承分离。未显示的正文值不进入 URL 或 unknown，执行时仍从原文件读取。
  var panelResource = typeof $resource === "object" && $resource;
  var state = $parser.hashSchema("local", arguments[1] ? undefined : hash);
  var inherited = !!(state && state.first.length), omitted = false;
  if (state) {
    var safe = (arguments[1] ? state.first : state.inherited).filter(function (part) {
      var eq = part.indexOf("="), key = part.slice(0,eq).trim();
      if (key === "tls-verification") key = "cert";
      if (key.startsWith("arg.")) {
        try { key = "arg." + encodeURIComponent(decodeURIComponent(key.slice(4))); } catch (e) {}
      }
      if (eq > 0 && allItems[key] && !/^(?:user-agent|UA|checkurl|script-base|sfilter|srename|pick-host|pick-policy)$/.test(key)) {
        try {
          var value = decodeURIComponent(part.slice(eq + 1));
          if (value.length <= 512 && !/[\x00-\x1f\x7f\u2028\u2029]|:\/\/|(?:token|secret|password|auth|key)\s*[:=]|[a-z0-9_-]{28,}/i.test(value)) return true;
        } catch (e) {}
      }
      omitted = true;
      return false;
    });
    hash = (arguments[1] ? [] : state.path).concat(safe).join("&");
  }
  var pairs = hash.split("&");
  var values = Object.create(null);
  var unknown = [];
  var repairs = Object.create(null);
  var customUserAgent;
  var decodedTextKeys = ["script-base", "checkurl", "regex", "regout", "policy", "relay"];

  pairs.forEach(function (p) {
    if (!p) return;
    var eq = p.indexOf("=");
    var k = eq < 1 ? "" : p.substring(0, eq).trim();
    if (k === "pick-policy" || k === "pick-host" || k === "use-relay") { unknown.push(p); return; }
    if (k.startsWith("arg.") && !allItems[k]) {
      try { k = "arg." + encodeURIComponent(decodeURIComponent(k.slice(4))); } catch (err) {}
    }
    if (k === "tls-verification" && allItems.cert) k = "cert";
    var raw = p.substring(eq + 1);
    if (k === "user-agent" && allItems.UA) {
      if (customUserAgent === undefined) customUserAgent = raw;
      return;
    }
    var meta = allItems[k];
    if (!meta) {
      unknown.push(p);
      return;
    }
    if (k in values) return;
    if ((k === "type" && raw === "X") || (k === "flow" && /^[01]+$/.test(raw) && Number(raw) <= 1)) {
      // 预置诊断值只在原始链接里保留。dbg 未声明，已由同一透传机制处理。
      values[k] = undefined;
      unknown.push(p);
      return;
    }
    if (k.startsWith("arg.")) {
      try {
        var value = decodeURIComponent(raw);
        if (meta.binding.validate(value)) throw new Error();
        values[k] = meta.type !== "switch" ? value :
          meta.onValue === "true" ? /^(true|1|yes|on)$/i.test(value) : value === meta.onValue;
      } catch (err) {
        // 已知参数的错误值必须能被默认值覆盖，不能在 __unknown 中再次带回来。
        values[k] = meta.value;
        repairs[k] = (meta.type !== "switch" && meta.binding.validate(String(meta.value))) || "原值已失效，保存后采用当前选择。";
      }
      return;
    }
    if (meta.type === "switch") {
      // CDN 以非空值开启。其他开关兼容手写的 0。
      if (raw === meta.onValue || raw === meta.offValue || (raw === "0" && k !== "cdn")) {
        values[k] = raw === meta.onValue;
      } else {
        values[k] = undefined;
        unknown.push(p);
      }
      return;
    }
    try {
      values[k] = meta.type === "tags" ? raw.split("+").filter(Boolean).map(decodeURIComponent) :
        decodedTextKeys.includes(k) ? decodeURIComponent(raw) : raw;
    } catch (err) {
      // 保存时原样交还无法解码的值，避免改变旧链接的含义。
      values[k] = undefined;
      unknown.push(p);
    }
  });

  if (state && unknown.length) {
    omitted = true;
    unknown = unknown.filter(p => state.path.includes(p));
  }
  if (arguments[1]) return inherited ? values : null;

  if (allItems["use-relay"]) {
    if (values.via === "0") {
      delete values.via;
      values["use-relay"] = true;
      if (!("policy" in values)) values.policy = "";
    } else if (values.policy) values["use-relay"] = false;
  }

  // 单选项携带对应的 UA 参数，保留旧链接中预设与自定义值的组合。
  if (values.UA !== undefined) {
    var defaultUA = values.UA === "0" && !values.relay &&
      (typeof $resource === "undefined" || String($resource?.type || "").toLowerCase() !== "server");
    values.UA = values.UA && !defaultUA ? "UA=" + values.UA : "";
  }
  if (customUserAgent !== undefined) {
    try {
      var agent = decodeURIComponent(customUserAgent);
      var blank = !agent.trim() && !/[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(agent);
      customUserAgent = blank ? "" : encodeURIComponent(agent);
    } catch (err) {
      // 保留无法解码的原值，选择新预设时会替换它。
    }
    if (customUserAgent) values.UA = [values.UA, "user-agent=" + customUserAgent].filter(Boolean).join("&");
    else if (values.UA === undefined) values.UA = "";
  }

  // 缓存不含最终地址或下载文件名。把相关入口前移，不将猜测写入链接。
  if (panelResource && panelResource.type === "rewrite" && /^https?:\/\//i.test(panelResource.link) && panelResource.content &&
      typeof $environment === "object" && Number(String($environment?.version || "").split("build")[1]) >= 991) {
    if (allItems["script-base"] && !("script-base" in values)) values["script-base"] = "";
    if (!("type" in values) && !/\.(?:sgmodule|module|snippet|lpx|plugin)$/i.test(panelResource.link.split(/[?#]/)[0]) &&
        /^\[url rewrite\]\s*$/im.test(panelResource.content) && /^\S+\s+reject(?:-200|-img|-dict|-array)?\s*$/im.test(panelResource.content) &&
        !/^\s*(?:\[argument\]|#!(?:plugin-url|raw-url)\s*=.*\.(?:lpx|plugin)\b)/im.test(panelResource.content)) values.type = "";
  }
  var sections = [];

  definitions.forEach(function (g) {
    var items = [];
    g.items.forEach(function (it) {
      if (it.key.startsWith("arg.") && !(it.key in values)) values[it.key] = it.value;
      if (values[it.key] === undefined) return;

      var clone = JSON.parse(JSON.stringify(it));
      clone.value = values[it.key];
      if (repairs[it.key]) clone.description = [clone.description, repairs[it.key]].filter(Boolean).join("\n");
      if (it.type === "select") {
        if (it.key === "udp" || it.key === "tfo") {
          var number = Number(clone.value);
          if (number === 0 || number === 1 || number === -1) clone.value = number === 0 ? "" : String(number);
        } else if (it.key === "aead" && clone.value !== "") {
          clone.value = clone.value == -1 ? "-1" : "1";
        }
        if (!clone.options.some(function (option) { return option.value === clone.value; })) {
          var label = "保留现有值（" + clone.value + "）";
          if (it.key === "UA") label = clone.value === "UA=0" ? "已关闭自动重试" : "保留现有 UA";
          clone.options.push({ label: label, value: clone.value });
        }
      }

      if (it.key.startsWith("arg.") && it.value !== clone.value) {
        var defaultLabel = it.type === "switch" ? (it.value ? "开启" : "关闭") :
          it.type === "select" ? it.options.find(option => option.value === it.value)?.label : it.value;
        if (defaultLabel && defaultLabel.length <= 48) {
          clone.description = (clone.description ? clone.description + "\n" : "") + "默认值为 " + defaultLabel;
        }
      }
      items.push(clone);
    });

    if (items.length) {
      sections.push({
        type: "group",
        title: g.title,
        description: g.description,
        items: items
      });
    }
  });

  // build 991+ 的只读行仅在主页显示，不参与参数保存。
  var resource = typeof $resource === "object" && $resource;
  var build = typeof $environment === "object" && $environment ?
    Number(String($environment.version || "").split("build")[1]) : 0;
  var panelVersion = schema.version;
  if (resource && build >= 991) {
    var rewrite = resource.type === "rewrite", server = resource.type === "server" || !!schema.sourceInfo?.relay || !!values.relay;
    var info = [];
    var controls = sections.reduce(function (n, g) { return n + g.items.length; }, 0);
    var moduleGroups = schema.moduleGroupCount || 0;
    var moduleCount = sections.slice(0, moduleGroups).reduce(function (n, g) { return n + g.items.length; }, 0);
    var active = controls - moduleCount;
    if (rewrite && resource.content) moduleInfo(String(resource.content));
    if (schema.sourceInfo) {
      try { info = sourceInfo(schema.sourceInfo); } catch (e) { info = []; }
    } else if (build >= 993 && (server || resource.type === "filter") && !resource.content) {
      // 尚未更新和超过 1 MB 时客户端都传空串，不能据此判定下载失败。
      info.push({ type: "info", label: server ? "暂无订阅原文" : "暂无分流原文",
        description: "仍可编辑参数。可更新" + (resource.type === "server" ? "节点订阅" : "分流资源") + "后重试。原文超过 1 MB 时无法显示概览。" });
    }
    // 992 起说明跟随各自控件，主页与添加页复用同一份分组和说明。
    if (build < 992) {
      var tips = [], origin = host(resource.link);
      if (values.in?.length && values.out?.length) tips.push("同时命中保留和排除时，排除优先。");
      if (values.regex || values.regout) tips.push("正则匹配" + (server ? "整条节点配置，先筛选再改名和排序。" : rewrite ? "规则正文和主机名。" : "规则正文。"));
      if (server && values.cert) tips.push("证书校验以这里的设置为准。");
      if (values.cnt && values.ntf !== undefined) tips.push("明细优先于通知设置，关闭明细后恢复原选项。");
      if (rewrite && values.UA) tips.push("保存时沿用缓存。手动更新资源后才会使用新 UA 下载。");
      if (values.policy && values.pset) tips.push("先统一策略，再应用策略映射。");
      if (active && (tips.length || active >= 3)) {
        var tag = clean(resource.tag || "", 36);
        if (/[\/?#@=]|%[a-f0-9]{2}|[a-z0-9_-]{28,}/i.test(tag)) tag = "";
        var identity = [tag, origin].filter(Boolean).join(" · ");
        info.push({type: "info", label: "解析器设置", value: active + " 项",
          description: [identity].concat(tips).filter(Boolean).join("\n")});
      }
    }
    // 只说明当前入口的行为，不读取或展示 relay 的原值，也不推断其他资源是否已添加。
    if (build >= 993 && (resource.type === "server" || rewrite) &&
        /(?:^|&)\s*relay\s*=/.test(state ? state.merged : hash)) {
      info.unshift({type:"info",label:"代理链参数",value:rewrite ? "relay" : "已忽略 relay",
        description:rewrite ? "仅当来源是节点订阅时，relay 才用于生成中转规则。建议从分流入口添加该订阅。" :
          "此处只导入节点。要生成中转规则，请将同一订阅另加到分流，并保留 relay。"});
    }
    var pair = build >= 993 && /^🔗 (.{1,40}) · (落地节点|中转规则)$/u.exec(resource.tag || "");
    var pairedNode = pair && resource.type === "server" && pair[2] === "落地节点";
    if (pairedNode || pair && values.relay && pair[2] === "中转规则") {
      var pairName = clean(pair[1],40);
      if (pairName && !/[\/?#@=%]|[\w-]{28,}/.test(pair[1])) {
        var identityRow = {type:"info",label:"配对标签",value:pairName,description:pairedNode ?
          "标签只用于识别两份资源，不会创建策略组。目标分流请填实际落地节点或策略组名。" :
          "两份资源独立更新。修改筛选条件或 UA 后，请同步检查同标签的落地订阅。"};
        var hopGroup = !pairedNode && sections.find(g => g.items.some(i => i.key === "relay"));
        (hopGroup ? hopGroup.items : info).unshift(identityRow);
        panelVersion = 2;
      }
    }
    if (inherited) info.push({type:"info", label:"文件首行参数", description: omitted ?
      "只保存改动项。未显示的设置仍从文件读取，首行脚本不会执行。" : "沿用文件首行，路径只保存改动项。移除某项即取消继承该项。"});
    if (info.length) {
      var title = rewrite ? "📦 模块概览" : build < 993 ? "📋 设置说明" :
        pairedNode ? "🔗 代理链 · 落地节点" : server ? "📦 订阅概览" : "📦 规则集概览";
      sections.splice(moduleGroups, 0, { type: "group", title: title, items: info });
      panelVersion = 2;
    }
    if (build >= 993 && resource.type === "filter" && (values.relay || values["use-relay"])) {
      var role = sections.findIndex(g => g.items.some(it => it.key === "relay" || it.key === "use-relay"));
      if (role > moduleGroups) sections.splice(moduleGroups, 0, sections.splice(role, 1)[0]);
    }
  }

  function host(url) {
    var match = /^https?:\/\/([a-z0-9._-]+)(?::\d+)?(?:[\/?#]|$)/i.exec(url);
    return match && match[1].length <= 96 ? match[1] : "";
  }
  function clean(value, max) {
    var text = String(value).replace(/\\n|[\x00-\x1f\x7f\u0085\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, " ").trim();
    if (/(?:token|password|secret|authorization|api[-_]?key)\s*[:=]|tskey-|bearer\s/i.test(text)) return "";
    text = text.replace(/https?:\/\/[^\s\]）)]+/gi, function (url) { return host(url); });
    var chars = Array.from(text);
    return chars.length > max ? chars.slice(0, max - 1).join("") + "…" : text;
  }
  // 仅使用作者明确声明的页面。避免把订阅、下载地址和访问参数变成面板链接。
  function pageLink(text) {
    if (build < 992 || !text) return "";
    var page = text.split(/[?#]/, 1)[0];
    if (page.length > 256 || !/^https?:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,}(?::\d{1,5})?(?:\/[a-z0-9._~+\/-]*)?$/i.test(page) ||
        /\/(?:sub|subscribe|subscription|token|auth|private|secret|password)(?:\/|$)|\/[a-z0-9_-]{28,}|\/\.{1,2}(?:\/|$)|\.$/i.test(page)) return "";
    return page;
  }
  function stat(label, count, unit) {
    return count ? label + " " + count + " " + (unit || "条") : "";
  }
  // 普通统计短项每行最多三项。地区分布交给系统换行。
  function statLines(parts) {
    var items = parts.filter(Boolean), lines = [];
    for (var start = 0; start < items.length;) {
      var end = start, width = 0;
      while (end < items.length && end - start < 3) {
        var size = items[end].replace(/[\u{1f1e6}-\u{1f1ff}]{2}/gu, "xxx").replace(/[^\x00-\x7f]/g, "xx").length;
        if (end > start && width + 4 + size > 40) break;
        width += size + (end > start ? 4 : 0);
        end++;
      }
      lines.push(items.slice(start, end).join(" ｜ "));
      start = end;
    }
    return lines.join("\n");
  }
  function sourceInfo(data) {
    var rows = [];
    function add(label, value, description) {
      var item = {type:"info", label:label};
      if (value) item.value = value;
      if (description) item.description = description;
      rows.push(item);
    }
    function sortedCounts(map) {
      return Array.from(map).sort((a,b) => b[1] - a[1]);
    }
    function distribution(map, unsupported) {
      return sortedCounts(map).map(([label, n]) => stat(label, n) + (unsupported?.has(label) ? " ❌" : ""));
    }
    function regionText(map) {
      // 国旗、数量和分隔线用窄不换行空格连接，允许在分隔线后换行。
      return sortedCounts(map).map(([flag,n]) => flag + "\u202f" + n + "\u202f条").join("\u202f|\u2009");
    }
    if (data.header) {
      var meta = Object.create(null);
      for (var line of data.header.split(/\r?\n/)) {
        var field = /^\s*(?:#!?|;|\/\/)\s*@?([\w\u3400-\u9fff-]+)\s*[:：=]\s*(.+)$/.exec(line);
        if (!field) continue;
        var key = field[1].toLowerCase(), raw = field[2].trim();
        if (/^(?:homepage|homepage-url|repo|repository|主页|项目主页)$/.test(key)) {
          meta.page ||= pageLink(raw);
          continue;
        }
        if (/^(?:author|作者)$/.test(key)) {
          var profile = /\[(https?:\/\/[^\]]+)\]/i.exec(raw);
          if (profile) { meta.profile = pageLink(profile[1]); raw = raw.replace(profile[0],""); }
        }
        if (/(?:\w+:\/\/|[\w-]{28,}|%[0-9a-f]{2}|[?&][^ ]+=|[\w.-]+:[^ ]+@)/i.test(raw)) continue;
        var value = clean(raw,80);
        if (/^(?:name|title|名称|规则名称)$/.test(key)) meta.name ||= value;
        if (/^(?:author|作者)$/.test(key)) meta.author ||= value;
        if (/^(?:version|版本)$/.test(key)) meta.version ||= value;
        if (/^(?:date|updated?|updated[_-]?at|last[_-]?update[dr]?|更新时间|更新日期|更新)$/.test(key)) meta.date ||= value;
        if (/^(?:desc|description|说明|简介)$/.test(key)) meta.desc ||= value;
      }
      if (meta.name || meta.desc) add(meta.name ? "名称" : "说明", meta.name, meta.desc !== meta.name && meta.desc);
      if (meta.author) add("作者",meta.author,meta.profile);
      if (meta.version) add("版本",meta.version);
      if (meta.date) add("更新",meta.date);
      if (meta.page && meta.page !== meta.profile) add("主页","",meta.page);
    }
    if (!data.total && !data.hints.size) return rows;
    var notes = [];
    if (data.total) {
      notes.push(statLines(distribution(data.counts, server ? data.hints : null)));
    }
    if (!server && data.counts.has("兜底") && /^https?:\/\//i.test(resource.link)) {
      notes.push("远程分流忽略兜底 " + data.counts.get("兜底") + " 条。请在本地分流设置 FINAL。");
    }
    if (data.relay) notes.push("先筛选落地节点，再按地址生成中转规则。同一地址的不同端口共用一条规则。");
    if (data.disabled) notes.push("按上次保存的开关停用 " + data.disabled + " 条。");
    if (data.limited) notes.push("仅统计前 " + data.limited + " 行可识别的条目。");
    else if (data.partial && !(server && data.hints.size)) notes.push("仅统计已识别的条目。");
    if (!server && data.hints.size) notes.push("含特殊规则 " + Array.from(data.hints).join("、"));
    if (server && data.hints.has("Tailscale")) notes.push("Tailscale 请在 VPN 设置中启用。");
    if (data.total) {
      var total = (data.partial ? "已识别 " : "") + data.total + " 条";
      if (server && data.info) total += "（含 " + data.info + " 条订阅提示）";
      add(server ? "原始节点" : "原始规则", total, notes.join("\n"));
    } else if (notes.length) add("识别说明","",notes.join("\n"));
    if (server) {
      if (data.regions.size) add("地区分布","",regionText(data.regions));
      var flow = data.flow;
      if (flow.remaining || flow.expiry) add("套餐信息","订阅原文",
        statLines([flow.remaining && "🛜 " + flow.remaining, flow.expiry && "⌛️ " + flow.expiry]));
      if (allItems.UA) {
        var opt = allItems.UA.options.find(o => o.value === (values.UA || ""));
        var ua = opt ? opt.label : values.UA === "UA=0" ? "使用 Quantumult X，不重试" : "自定义";
        add("UA 设置", ua, data.info === data.total && data.total ? "仅识别到订阅提示，请检查订阅或尝试切换 UA。" : "");
      }
    } else if (data.policies.size) {
      var policy = statLines(distribution(data.policies).concat(stat("其他策略", data.otherPolicies)));
      if (values.policy) {
        var same = !data.otherPolicies && data.policies.size === 1 && !data.policies.has("自定义") &&
          data.policies.has(values.policy.trim());
        var policyLabel = values["use-relay"] ? "落地策略" : "统一策略";
        policy += same ? "\n" + policyLabel + "与原策略一致。" : "\n已设置" + policyLabel + "，将覆盖原策略。";
      }
      if (values.pset) policy += "\n另有策略映射，按匹配结果调整。";
      if (values["use-relay"]) policy += "\n若设置了「策略偏好」，以该设置为准。";
      add("策略分布","",policy);
    }
    if (data.total && data.format) add("资源格式", data.format);
    // 原文里能复现的关键词筛选才预估。正则作用于转换后的整行，面板不执行正则或脚本。
    var include = values.in || [], exclude = values.out || [];
    var combined = include.concat(exclude);
    if (values["node-region"] || values["node-protocol"]) {
      add("筛选说明","","地区和协议按转换后的节点筛选，保存后查看实际结果。");
      return rows;
    }
    if (!combined.length && !values.regex && !values.regout) return rows;
    var exact = data.total && data.preview && !data.partial && !data.hints.size &&
      !values.regex && !values.regout && !values.relay && !values.replace &&
      !/(?:^|&)\s*(?:sfilter|srename|regex|regout|profile|dst|delreg|replace)\s*=[^&]/.test(hash) &&
      !unknown.some(p => /^\s*(?:in|out)=/.test(p)) && combined.length <= 32 &&
      combined.every(s => s.length <= 128 && !/\$(?:type|emoji|tag|index)/.test(s));
    if (!server && exact) {
      var other = "domain,domain-suffix,domain-keyword,domain-wildcard,host,host-suffix,host-keyword,host-wildcard,ip-cidr6,ip6-cidr,geoip,ip-asn,no-resolve,Shawn,DIRECT," +
        Array.from(data.policies.keys()).join(",") + "," + (values.policy || "");
      if (data.otherPolicies || data.policies.has("自定义") || combined.some(t => /[,\s+*?]/.test(t) || other.toUpperCase().includes(t.toUpperCase()))) exact = false;
    }
    if (!exact) {
      add("筛选说明","",data.relay ? "此处筛选只影响中转规则，不会改动落地订阅。" : "当前条件需结合转换结果，未估算保留数量。");
      return rows;
    }
    function keywords(list) {
      if (!server) return s => list.some(word => s.includes(word));
      var groups = list.map(s => s.toUpperCase().replace(/\\\./g,"\0").split(".").map(w => w.replace(/\0/g,".")));
      return s => groups.some(g => g.every(word => s.includes(word)));
    }
    var keep = keywords(include), drop = keywords(exclude), filtered = 0;
    var deleteDuplicates = server && (values.del === true || /(?:^|&)\s*del=1(?:&|$)/.test(hash));
    var dedup = deleteDuplicates && !/(?:^|&)(?:emoji|rename|rrname|cap|ptn|npt|suffix)=/.test(hash);
    var names = dedup && new Set(), repeated = 0;
    var uncertain = data.uncertain || deleteDuplicates && !dedup;
    for (var i = 0; i < data.preview.length; i++) {
      var raw = data.preview[i], match = server ? raw.toUpperCase() : raw;
      if ((include.length && !keep(match)) || (exclude.length && drop(match))) filtered++;
      else if (!uncertain) {
        if (names) {
          var key = raw.trim();
          if (names.has(key)) repeated++;
          else names.add(key);
        } else if (data.duplicates?.has(i)) repeated++;
      }
    }
    var detail = [stat("关键词筛除",filtered),stat("重复",repeated)].filter(Boolean).join(" ｜ ");
    add(uncertain ? "关键词命中" : server ? "预计保留" : "预计启用", (data.total - filtered - repeated) + " 条",
      (detail ? detail + "。" : "") + (uncertain ? "仅按原文统计，实际导入以转换结果为准。" : "按上次原文预估，保存后重开面板更新。"));
    return rows;
  }

  function moduleInfo(content) {
    var meta = Object.create(null), links = Object.create(null);
    var header = content.slice(0, 16384).replace(/^\uFEFF/, "");
    if (build >= 992 && content.length > 16384 && content[16384] !== "\n") {
      header = header.slice(0, Math.max(0, header.lastIndexOf("\n")));
    }
    var stash = /^(?:arguments-version|http):/m.test(header) && /^(?:arguments-version:|[ \t]+(?:url-rewrite|body-rewrite|script):)/m.test(header);
    for (var line of header.split(/\r?\n/)) {
      var pair = /^[ \t]*(?:#!|#|;|\/\/)[ \t]*@?([\w-]+)[ \t]*(?:=|:|：|\s)[ \t]*(.+)$/i.exec(line);
      if (!pair && stash) pair = /^([\w-]+):[ \t]*(.+)$/.exec(line);
      if (!pair) {
        if (!stash && !/^\s*(?:[#;]|\/\/|$)/.test(line)) break;
        continue;
      }
      var key = pair[1].toLowerCase();
      if (!/^(name|author|version|desc|description|date|updated|category|homepage|support|requirement)$/.test(key)) continue;
      var text = pair[2].trim().replace(/^(["'])(.*)\1$/, "$2");
      if (key === "homepage" || key === "support") {
        if (!meta[key]) links[key] = pageLink(text);
        text = host(text);
      } else if (build >= 992 && key === "author" && !meta.author) {
        var profile = /\[(https?:\/\/[^\]]+)\]/i.exec(text);
        links.author = profile && pageLink(profile[1]);
      }
      if (key === "author") text = text.replace(/\[https?:\/\/[^\]]+\]/ig, "");
      text = clean(text, /^(desc|description)$/.test(key) ? 160 : 60);
      if (text && !/^[|>][-+]?$/.test(text) && !meta[key]) meta[key] = text;
    }
    var intro = meta.desc || meta.description;
    for (var [key, label] of [["name", "名称"], ["author", "作者"], ["version", "版本"]]) {
      if (!meta[key]) continue;
      var entry = { type: "info", label: label, value: meta[key] };
      if (key === "author" && links.author) entry.description = links.author;
      info.push(entry);
    }
    if (intro && intro !== meta.name) {
      if (!info.length) info.push({ type: "info", label: "说明" });
      info[0].description = [intro, info[0].description].filter(Boolean).join("\n");
    }
    var updated = meta.updated || meta.date;
    if (updated) info.push({type: "info", label: "更新", value: updated});
    var notes = [];
    if (meta.category) notes.push("分类 " + meta.category);
    if (meta.requirement) notes.push("来源要求 " + meta.requirement);
    for (var [field, title] of [["homepage", "主页"], ["support", "支持"]]) {
      if (links[field]) {
        if ((meta.author && links[field] === links.author) || (field === "support" && links.support === links.homepage)) continue;
        info.push({type: "info", label: title, description: links[field]});
      } else if (meta[field] && !(field === "support" && meta.support === meta.homepage)) {
        notes.push(title + " " + meta[field]);
      }
    }
    var relative = !!allItems["script-base"];
    if (build < 993 && !info.length && !notes.length && !controls && !relative && !schema.bindings &&
        !/\b(?:echo-response|RULE-SET)\b/i.test(header)) return;

    // 统计作者原文，不运行转换器、不读取脚本。大文件只扫描完整的前段行。
    var limit = 65536, partial = content.length > limit;
    var sample = partial ? content.slice(0, Math.max(0, content.lastIndexOf("\n", limit))) : content;
    var urls = 0, scripts = 0, filters = 0, mitm = 0, disabled = 0, transparent = 0, rulesets = 0;
    var echo = false, section = "", yaml = "", block = false;
    var domains = [], seen = Object.create(null);
    var format = stash ? "Stash" : "";
    var source = schema.bindings?.[0]?.binding.source;
    if (source) format = {qx:"Quantumult X", surge:"Surge", loon:"Loon", stash:"Stash"}[source];
    if (values.type === "loon" || values.type === "module") format = values.type === "loon" ? "Loon" : "Surge";
    if (!format && (/\.(lpx|plugin)$/i.test(String(resource.link || "").split(/[?#]/,1)[0]) ||
        /^[ \t]*#!(?:raw-url|plugin-url)\s*=\s*https?:\/\/[^\s?#]+\.(?:lpx|plugin)(?:[?#]|\s|$)/im.test(header))) format = "Loon";
    if (!format && /\.sgmodule(?:[?#]|$)/i.test(resource.link)) format = "Surge";
    for (var raw of sample.split("\n")) {
      var row = raw.trim();
      // 常见原生拦截及跳转行无需再检查插件段落、脚本和主机名语法。
      if (!block && row[0] === "^" && /^\S+\s+url\s+(?:reject(?:-[\w-]+)?|30[27])(?:\s|$)/i.test(row)) {
        urls++;
        continue;
      }
      if (!row || /^(#|;|\/\/)/.test(row)) continue;
      if (block || row.startsWith("/*")) { block = !row.includes("*/"); continue; }
      if (row[0] === "[") { section = row.toLowerCase(); continue; }
      if (section === "[argument]") continue;
      if (stash) {
        var prop = /^(\s*)([\w-]+):/.exec(raw);
        if (prop && (!prop[1] || /^(url-rewrite|body-rewrite|mitm|script)$/.test(prop[2]))) yaml = prop[2];
        if (yaml === "script-providers" && prop?.[2] === "url") recordDomain(row);
        if (!/^-\s/.test(row)) continue;
        if (yaml === "mitm") { mitm++; continue; }
        if (yaml === "script") { scripts++; continue; }
        if (yaml !== "url-rewrite" && yaml !== "body-rewrite") continue;
      }
      row = row.replace(/^\{#.*?#\}\s*/, "");
      if (/^hostname\s*=/i.test(row)) {
        mitm += row.slice(row.indexOf("=") + 1).replace(/%[a-z]+%/ig, "").split(",").filter(function (v) {return v.trim();}).length;
        continue;
      }
      if (/^rule-set\s*,/i.test(row)) { rulesets++; continue; }
      if (/^(?:domain|host|ip(?:6)?|geoip|user-agent|process-name|and|or|not|final|match)(?:-[\w-]+)?\s*,/i.test(row)) { filters++; continue; }
      if (/\s-url\s/i.test(row) || /\benabled?\s*=\s*false\b/i.test(row)) disabled++;
      var script = /(?:\bscript-path\s*=|\bthen\s+script\(|\s+script-(?:request|response|echo)-\S+\s+)/i.exec(row);
      if (script) {
        scripts++;
        recordDomain(row.slice(script.index));
      } else if (stash || /^(?:request|response)\s+if\s+|\s(?:-?url|url-and-header)\s|\s(?:30[27]|reject(?:-[\w-]+)?|header)$/i.test(row) ||
          /^\[(?:url rewrite|rewrite|body rewrite|map local)\]$/.test(section)) {
        urls++;
        if (/^\S+\s+\S+\s+header(?:\s+(?:#|;|\/\/).*)?$/i.test(row)) transparent++;
      } else continue;
      if (!format && /^(?:request|response)\s+if\s+/i.test(row)) format = "Loon";
      // 完整写法的第一个 echo-response 后面是响应头，第二个后面才是正文位置。
      var echoRef = /\surl(?:-and-header)?\s+echo-response\s+(?:\S.*?\s+echo-response(?:\s+|$))?(.*)$/i.exec(row);
      if (echoRef) {
        var bodyRef = echoRef[1].trim().replace(/^(['"])(.*)\1$/, "$2");
        if (bodyRef && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|[<{\[])/i.test(bodyRef)) echo = true;
      }
    }
    function recordDomain(text) {
      var url = /https?:\/\/[^\s"',)]+/i.exec(text), domain = url && host(url[0]);
      if (domain && !seen[domain] && domains.length < 3) { seen[domain] = true; domains.push(domain); }
    }
    var stats = statLines([stat("重写", urls), stat("脚本", scripts, "项"), stat("分流", filters),
      stat("主机", mitm, "个"), stat("参数", moduleCount, "项"), stat("禁用", disabled)]);
    if (stats) notes.unshift(stats);
    if (domains.length) notes.push("脚本来源 " + domains.join("、"));
    if (transparent) notes.push("透明 URL 改写 " + transparent + " 条无法等价转换，已略过。");
    if (echo) notes.push("请确认 echo-response 引用的本地响应文件已就位。");
    if (rulesets) notes.push("规则集引用 " + rulesets + " 条，请核对是否已单独添加。");
    if (relative && !values["script-base"]) notes.push("相对脚本地址可能受重定向影响。可在「相对脚本目录」固定下载目录，或保存后刷新资源。");
    if (partial) notes.push("仅统计文件开头的规则，实际导入数量可能不同。");
    if (build >= 993 && !values.type && !format && /^\[url rewrite\]\s*$/im.test(header) &&
        /^\S+\s+reject(?:-200|-img|-dict|-array)?\s*$/im.test(header) && !/\.(?:sgmodule|module|snippet)(?:[?#]|$)/i.test(resource.link)) {
      notes.push("若原文件为 Loon 插件，可在「来源格式」选定，避免仅改参数时丢失匹配方式。");
    }
    if (notes.length && (build >= 993 || partial || urls !== 1 || moduleCount || scripts || mitm || filters || transparent || echo || rulesets || relative || (meta.homepage && !links.homepage) || meta.category || meta.requirement || (meta.support && !links.support))) {
      // 主机、参数不属于规则，禁用项已包含在各类规则中。
      var total = urls + scripts + filters;
      var summary = {type: "info", label: total ? "原始规则" : "模块说明", description: notes.join("\n")};
      if (total) summary.value = (partial ? "已识别 " : "") + total + " 条";
      info.push(summary);
      if (format) info.push({type: "info", label: "资源格式", value: format});
    }
  }

  return {
    version: panelVersion,
    sections: sections,
    unknown: unknown.join("&")
  };
};


// uiToHash：按字段语法写入 fragment，透传未识别参数。
$parser.uiToHash = function (values) {
  var schema = $parser.hashSchema("save");
  var allItems = Object.create(null);
  (schema.fullSections || schema.sections).forEach(function (g) {
    g.items.forEach(function (it) { allItems[it.key] = it; });
  });

  var state = $parser.hashSchema("local");
  // 先恢复真实字段，再比较首行继承，避免无改动保存时写入覆盖值。
  if (allItems["use-relay"] && typeof values["use-relay"] === "boolean") {
    values = Object.assign({}, values);
    if (values["use-relay"] && !values.via) values.via = "0";
    delete values["use-relay"];
  }
  var localValues = state && state.first.length ? $parser.hashToUI("", schema) : null;
  var removed = new Set(state ? state.remove : []);
  var keep = new Set();
  if (localValues) {
    for (var key of Object.keys(localValues)) {
      if (localValues[key] === undefined) continue;
      if (JSON.stringify(values[key]) === JSON.stringify(localValues[key])) {
        keep.add(key);
        removed.delete(key);
      } else {
        removed.add(key);
      }
    }
  }
  var parts = [];
  var decodedTextKeys = ["script-base", "checkurl", "regex", "regout", "policy", "relay", "user-agent"];

  // 面板可能按应用重排。保存时按声明顺序写回模块参数，其他字段保持原位。
  var keys = Object.keys(values);
  if (schema.moduleGroupCount > 1) {
    var declared = schema.bindings.filter(function (it) {
      return allItems[it.key] && Object.prototype.hasOwnProperty.call(values, it.key);
    });
    var pos = 0;
    keys = keys.map(function (key) { return key.startsWith("arg.") && allItems[key] ? declared[pos++].key : key; });
  }
  keys.forEach(function (k) {
    if (k === "__unknown" || keep.has(k)) return;
    var v = values[k];
    if (v == null) return;
    if (k === "pick-policy" || k === "pick-host") {
      var target = k === "pick-policy" ? "policy" : "inhn";
      if (v && allItems[target] && !values[target]?.length) parts.push(target + "=" + encodeURIComponent(v));
      return;
    }
    if (k === "UA") {
      if (/^(?:UA=[^&]*(?:&user-agent=[^&]*)?|user-agent=[^&]*)$/.test(v)) parts.push(v);
      return;
    }
    var meta = allItems[k];
    var serialized;

    if (meta && k.startsWith("arg.")) {
      if (v !== meta.value) {
        if (meta.type === "switch" && typeof v === "boolean") v = v ? meta.onValue : meta.offValue;
        parts.push(k + "=" + encodeURIComponent(String(v)));
      }
      return;
    }
    if (meta && meta.type === "switch") {
      serialized = v ? meta.onValue : meta.offValue;
    } else if (meta && meta.type === "tags") {
      serialized = v.filter(Boolean).map(encodeURIComponent).join("+");
      if (!serialized) return;
    } else {
      serialized = String(v);
      if (k === "policy" && !serialized.trim()) return;
      if (serialized === "" && ["udp", "tfo", "aead", "user-agent", "node-region", "node-protocol"].includes(k)) return;
      if (decodedTextKeys.includes(k)) serialized = encodeURIComponent(serialized);
    }

    // cert= 兼容原有证书参数的逐值回写，显式关闭仍保留 0 或 -1。
    if (meta && (serialized === "" && k !== "cert" || k === "hide" && serialized === "1")) return;
    // 复合字段按原语法处理，保留 + 和 @ 等分隔符。
    parts.push(k + "=" + serialized.replace(/&/g, "%26"));
  });

  if (typeof values.__unknown === "string" && values.__unknown) parts.push(values.__unknown);
  if (state && (state.first.length || state.path.length || state.remove.size ||
      !$resource.content && !values.__unknown && typeof $environment === "object" && $environment &&
      Number(String($environment.version || "").split("build")[1]) >= 951)) {
    for (var part of parts) removed.delete(part.split("=",1)[0]);
    if (removed.size) parts.push("local-off=" + Array.from(removed).sort().join("+"));
    if (parts.length) parts.unshift("local=1");
  }
  return parts.join("&").replace(/[, \r\n]/g, encodeURIComponent);
};

// end ==== Parser Helper UI by Quantumult-X (918+) ====



//beginning 解析器正常使用，調試註釋此部分


//
// 面板入口独立执行。两条路径都取同一套纯函数，不在主流程里加载面板或扫描原文。
const sourceTools = $parser.hashSchema("helpers")
const {FlowExpiry, FlowTagFields, HostsBlockRows, NodeHostname, IsIPv4, IsBareIPv6} = sourceTools

let version = typeof $environment != "undefined" && $environment ? Number(String($environment.version || "").split("build")[1]) : 0

const UA_Retry= "Shadowrocket/3218 CFNetwork/3860.600.12 Darwin/25.5.0 iPhone18,1"
const currentUA = $resource.user_agent;
const inRetry = currentUA && currentUA.length > 0;

let link0 = typeof $resource.link == "string" ? $resource.link : ""
let content0 = typeof $resource.content == "string" ? $resource.content : ""
// 991+ 仅实际下载提供这两项；链接参数始终读原始 link。
const responseHeaders = version >= 991 && $resource.headers || {}
const responseURL = version >= 991 && typeof $resource.url == "string" ? $resource.url : ""
let subinfo = $resource.info
var invalidParameter = false

function DecodeParameter(value) {
  try { return decodeURIComponent(value) }
  catch (err) {
    invalidParameter = true
    return ""
  }
}

const ADDRes = `quantumult-x:///add-resource?remote-resource=url-encoded-json`
const Field = {
  "filter" : "filter_remote",
  "rewrite": "rewrite_remote",
  "server" : "server_remote"
}  

const subtag = typeof $resource.tag != "undefined" ? $resource.tag : "";


// 文件路径的 hash 从 build 951 起可用；旧式本地首行参数必须以 #key= 开头，不能读取说明块中的 #。
const remoteResource = /^https?:\/\//i.test(link0)
var useLinkParameters = remoteResource || (version >= 951 && link0.includes("#"))
var fileParams = !remoteResource && sourceTools.fileSettings($resource, version)
var para = fileParams ? (fileParams.merged ? "#" + fileParams.merged : "") : useLinkParameters ? link0 : ""
var para1 = para.slice(para.indexOf("#") + 1).replace(/\$type/g,"node_type_para_prefix").replace(/\$emoji/g,"node_emoji_flag_prefix").replace(/\$tag/g,"node_tag_prefix").replace(/\$index/g,"node_index_prefix") //防止参数中其它位置也存在"#"
// 分隔后只按完整键名读取，保留值中的等号，转义按各参数的语法处理。
var resourceParams = new Map()
if (para.includes("#")) {
  for (var pair of para1.split("&")) {
    var separator = pair.indexOf("=")
    if (separator < 1) continue
    var key = pair.slice(0, separator).trim()
    if (!resourceParams.has(key)) resourceParams.set(key, pair.slice(separator + 1))
  }
}
const Base64 = new Base64Code()
const escapeRegExp = str => str.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')

function KeywordParameter(key) {
  var terms = (resourceParams.get(key) ?? "").split("+").filter(Boolean)
  return terms.length ? terms.map(DecodeParameter) : null
}
function RegexParameter(key) {
  return resourceParams.has(key) ? DecodeParameter(resourceParams.get(key)).replace(/，/g, ",") : null
}

var assignmentError = ""
function CompileAssignments(key, flags) {
  var input = resourceParams.get(key) ?? ""
  if (!input.trim()) return []
  var start = 0, separator = -1, pairs = []
  try {
    for (var i = 0; i <= input.length; i++) {
      if (input[i] == "\\" && i + 1 < input.length) {
        i++
      } else if (input[i] == "@" && separator < 0) {
        separator = i
      } else if (i == input.length || (input[i] == "+" && separator >= 0)) {
        if (separator <= start) throw new Error("缺少正则或 @")
        var source = decodeURIComponent(input.slice(start, separator))
        var value = decodeURIComponent(input.slice(separator + 1, i)).replace(/\\([+@])/g, "$1")
        if (key == "pset") {
          value = value.trim()
          if (!value || !ValidPolicy(value)) throw new Error("策略无效")
        } else {
          source = source.replace(/，/g, ",")
          value = value.replace(/，/g, ",")
        }
        pairs.push({pattern: new RegExp(source, flags), value})
        start = i + 1
        separator = -1
      }
    }
    return pairs
  } catch (err) {
    assignmentError ||= key + " 参数无效，请检查正则、@ 分隔符和目标值。"
    return []
  }
}

function ValidPolicy(value) {
  return !/[,\x00-\x1f\x7f\u0085\u2028\u2029]/.test(value)
}

var retryUserAgent = ""
var invalidUserAgent = false
// 只改重写链接的 # 时 App 以原文重跑，retry 也拿不到新正文。
const cachedRewrite = version >= 991 && $resource.type == "rewrite" && !responseURL && !$resource.headers
if (remoteResource && version >= 921 && !inRetry && !cachedRewrite) {
  var agent = DecodeParameter(resourceParams.get("user-agent") ?? "")
  invalidUserAgent = /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(agent)
  retryUserAgent = agent.trim() || (resourceParams.get("UA") === "1" ? UA_Retry : "")
}
var Pinfo = resourceParams.get("info") === "1"
var Pin0 = KeywordParameter("in")
var Pout0 = KeywordParameter("out")
var Psfilter = useLinkParameters && resourceParams.get("sfilter") ? Base64.decode(resourceParams.get("sfilter"), true) : ""
var Preg = RegexParameter("regex")
var Pregout = RegexParameter("regout")
var Pregdel = RegexParameter("delreg")
var Phin0 = KeywordParameter("inhn")
var Phout0 = KeywordParameter("outhn")
var Preplace = CompileAssignments("replace", "gmi")
var Pemoji = resourceParams.get("emoji") ?? null
var Pdbg = resourceParams.get("dbg") === "1"
var Pudp0 = resourceParams.get("udp") ?? 0
var Ptfo0 = resourceParams.get("tfo") ?? 0
var Prname = resourceParams.has("rename") ? resourceParams.get("rename").split("+") : null
var Psrename = useLinkParameters && resourceParams.get("srename") ? Base64.decode(resourceParams.get("srename"), true) : ""
var Prrname = resourceParams.has("rrname") ? resourceParams.get("rrname").split("+") : null
var Psuffix = resourceParams.get("suffix") ?? 0
var Ppolicy = DecodeParameter(resourceParams.get("policy") ?? "").trim()
if (!ValidPolicy(Ppolicy)) assignmentError ||= "policy 参数无效，请检查策略名称。"
var Ppolicyset = CompileAssignments("pset", "")
var certKey = [...resourceParams.keys()].find(key => key === "cert" || key === "tls-verification")
var Pcert0 = resourceParams.get(certKey)
var PsortX = resourceParams.get("sortx") ?? 0
var PTls13 = resourceParams.get("tls13") ?? 0
var notificationOption = resourceParams.get("ntf")
var Pntf0 = notificationOption === "0" || notificationOption === "1" ? Number(notificationOption) : 2
var Phide = resourceParams.get("hide") ?? 1
var Pb64 = resourceParams.get("b64") ?? 0
var Pcnt = resourceParams.get("cnt") === "1"
var Pcap = resourceParams.get("cap") ?? ""
var Pptn = resourceParams.get("ptn") ?? ""
var Pnptn = resourceParams.get("npt") ?? ""
var Pcdn = resourceParams.get("cdn") ?? ""
var total = ""
var Pdel = resourceParams.get("del") ?? 0
var typeU = resourceParams.get("type") ?? ""
var Pdst = resourceParams.get("dst")
var Pfcr = resourceParams.get("fcr") ?? ""
var Pvia = resourceParams.get("via") ?? ""
const ruleInterfaceModes = ["force-cellular", "multi-interface", "multi-interface-balance"]
const ruleViaInterface = /^via-interface\s*=\s*\S+$/i
const ruleRegexLine = /^(?:domain|url)-regex\s*,/i
const rewriteProfileSection = /^[ \t]*\[(?:body rewrite|filter(?:_local)?|header rewrite|map local|mitm|rewrite(?:_local)?|rule|script|url rewrite)\][ \t]*\r?$/im
var Paead = resourceParams.get("aead") ?? ""
var Phost = resourceParams.get("host") ?? ""
var Pcsha256 = version >= 646 ? resourceParams.get("csha") ?? "" : ""
var Ppsha256 = version >= 646 ? resourceParams.get("psha") ?? "" : ""
var typeQ = $resource.type ? String($resource.type).toLowerCase() : "unsupported"
const forceLoonRewrite = typeQ == "rewrite" && typeU == "loon"
if (forceLoonRewrite) typeU = "module"
var moduleBase, loonBody, loonScriptArgs, rulePolicyError
// 先看原始入口，再读策略。节点订阅与单个节点都不能返回分流文本。
// URI 中的订阅链接由 OfferRelayPair 单独解析，保留原始片段。
const relayTarget = resourceParams.has("relay") && (typeQ == "filter" || typeQ == "unsupported" ||
  typeQ == "rewrite" && version >= 844 && RewriteRelaySource(content0))
const relayPolicyHint = "请在 relay 中填写已有的中转节点或策略组名。请勿留空或使用逗号、换行等控制字符。"
var relayPolicy = relayTarget ? DecodeParameter(resourceParams.get("relay")) : ""
var PRelay = relayPolicy.trim()
if (relayTarget && (!PRelay || !ValidPolicy(relayPolicy))) {
  assignmentError ||= relayPolicyHint
}
var PUOT = version >= 665 ? resourceParams.get("uot") ?? "" : ""
var PcheckU = DecodeParameter(resourceParams.get("checkurl") ?? "")
typeQ = PRelay != "" ? "server" : typeQ
const nodeTarget = /^(?:server|uri|unsupported)$/i.test(typeQ)
function ResourcePattern(key, pattern, flags = "i") {
  if (!pattern) return null
  try { return new RegExp(pattern, flags) }
  catch (error) {
    assignmentError ||= key + (key == "regex" || key == "regout" ? " 筛选" : " ") + "正则无效，请检查参数。"
    return null
  }
}
Preg = ResourcePattern("regex", Preg)
Pregout = ResourcePattern("regout", Pregout)
Pregdel = nodeTarget && ResourcePattern("delreg", Pregdel, "gmi")
var Psort0 = nodeTarget ? DecodeParameter(resourceParams.get("sort") ?? "") : ""
var sortReverse = Psort0.includes("<")
var sortPatterns = nodeTarget && Psort0 && !["0","1","-1","x"].includes(Psort0) ?
  Psort0.split(sortReverse ? "<" : ">").map(term => ResourcePattern("sort", term || "(?:)")) : null
var typec = ""
var clashRouting, hostsRows, outboundFormat
var Pflow = resourceParams.get("flow") || ""
var PProfile = resourceParams.get("profile") ?? 0
var Palpn = nodeTarget && version >= 712 ? ALPNValue(DecodeParameter(resourceParams.get("alpn") ?? "")) : ""
var Pobfs = version >= 770 ? resourceParams.get("obfs") ?? "" : ""
var Psession = version >= 771 ? resourceParams.get("tsession") ?? "" : ""
// 0/1 代表关闭 session-ticket/reuse，2 表示全部关闭。
var Pmix = version>=844? 1 : 0 // allow rewrite and filter mix from version 844
var Pjsonjq = version>=845? 0 : 1 // allow jsonjq from version 845

// tls-verification 参数修复说明 ⟦2026-07-21 17:47:28 +08⟧
// Quantumult X build 938+ 支持 tls-verification=domain；旧版仍只输出 true/false，避免旧客户端误读域名值。
function TLSCertDomainValue(Pcert0) {
  var raw = Pcert0 === undefined || Pcert0 === null ? "" : String(Pcert0).trim();
  if (raw === "") return "";
  try { raw = decodeURIComponent(raw); } catch (e) {}
  raw = raw.trim();
  var low = raw.toLowerCase();
  if (low === "1" || low === "true") return "true";
  if (low === "-1" || low === "0" || low === "false") return "false";
  if (version >= 938 && /^(?=.{1,253}$)(?!-)(?:[A-Za-z0-9-]{1,63}\.)+[A-Za-z0-9-]{2,63}$/.test(raw)) {
    return raw;
  }
  return "";
}

function TLSCertParam(override, sourceVerification) {
  var value = TLSCertDomainValue(override) || sourceVerification || "true"
  return "tls-verification=" + value
}

function QXNodeField(line, key) {
  var match = new RegExp(",[ \\t]*" + key + "[ \\t]*=([^,]*)", "i").exec(line)
  return match ? match[1].trim() : undefined
}

function TLSFromSkipVerify(value, verifyName) {
  if (typeof value == "string") value = value.trim()
  var skip = NodeBool(value === "" ? undefined : value, false)
  var name = NodeVerifyName(verifyName)
  if (skip && name) NodeInvalid("证书校验开关与校验域名冲突")
  return skip ? "false" : name || "true"
}

function ProxyOption(line, key) {
  var value = QXNodeField(line, key)
  return value === undefined ? value : value.replace(/^(["'])([\s\S]*)\1$/, "$2")
}

function TLSFromProxyLine(line) {
  if (ProxyOption(line, "server-cert-fingerprint-sha256") || ProxyOption(line, "client-cert")) {
    NodeInvalid("当前目标格式无法等价保留 Surge 指纹或客户端证书")
  }
  return TLSFromSkipVerify(ProxyOption(line, "skip-cert-verify"), ProxyOption(line, "server-cert-verify-name"))
}

function ProxyTLSHost(line) {
  var sni = ProxyOption(line, "sni") || ProxyOption(line, "tls-name")
  if (sni && sni.toLowerCase() == "off") NodeInvalid("当前目标格式无法保留禁用 SNI 的设置")
  return TLSHostValue(sni)
}

function TLSHostValue(value) {
  if (value === undefined || value === "") return ""
  if (!NodeSafeValue(value)) NodeInvalid("TLS 握手域名或 WebSocket Host 无法安全表示")
  return value
}

function TLSWebSocketHost(sni, host) {
  sni = TLSHostValue(sni)
  host = TLSHostValue(host)
  if (sni && host && sni.toLowerCase() != host.toLowerCase()) {
    NodeInvalid("当前目标格式无法分别保留 WebSocket Host 和 TLS 握手域名")
  }
  return sni || host
}

function ShareWebSocketTLS(sni, host, verification, override, source, protocol) {
  sni = TLSHostValue(sni)
  host = TLSHostValue(host)
  if (!sni || !host || sni.toLowerCase() == host.toLowerCase()) return {host: sni || host, verification}
  if (sni.toLowerCase() == "off" || !NodeHostname(host)) {
    return {host: TLSWebSocketHost(sni, host), verification}
  }
  if (!Phost) {
    // WSS 以 Host 路由请求。可单独指定证书校验域名时，保留来源的有效校验对象。
    if (!TLSCertDomainValue(override) && !Pcsha256 && !Ppsha256 && (!verification || verification == "true") &&
        sni.includes(".") && NodeHostname(sni)) {
      verification = TLSCertDomainValue(sni) || verification
    }
    source.tlsAdjustment ??= {protocol,
      reason: "已按来源 WebSocket Host 导入，Quantumult X 同时用该域名发起 TLS 握手"}
  }
  return {host, verification}
}

function TLSFromURI(uri) {
  var query = uri.split("#", 1)[0].split("?").slice(1).join("?")
  var verification = ""
  for (var match of query.matchAll(/(?:^|&)(?:allowinsecure|insecure)=([^&]*)/gi)) {
    var value = TLSFromSkipVerify(decodeURIComponent(match[1]))
    if (verification && value != verification) NodeInvalid("URI 证书校验开关冲突")
    verification = value
  }
  var name = /(?:^|&)vcn=([^&]*)/i.exec(query)
  return name ? TLSFromSkipVerify(verification == "false", decodeURIComponent(name[1])) : verification
}

function HasTLSTransport(line) {
  return /,\s*(?:over-tls\s*=\s*true|obfs\s*=\s*(?:over-tls|wss))\s*(?=,|$)/i.test(line)
}

var PNS=0 // 不支持的节点统计
var HY2Supported = Number.isInteger(version) && version >= 965
var MieruSupported = Number.isInteger(version) && version >= 968
const nodeProtocolLabels = {
  hysteria2: "Hysteria 2", hy2: "Hysteria 2", hysteria: "Hysteria",
  mieru: "mieru", mierus: "mieru", tuic: "TUIC", wireguard: "WireGuard", wg: "WireGuard",
  vless: "VLESS", vmess: "VMess", anytls: "AnyTLS", trojan: "Trojan",
  ss: "Shadowsocks", shadowsocks: "Shadowsocks", ssr: "ShadowsocksR", shadowsocksr: "ShadowsocksR",
  ssd: "SSD", http: "HTTP", https: "HTTPS", socks: "SOCKS", socks5: "SOCKS5", ssocks: "SOCKS"
}
const nodeSkipped = new Map()
const nodeOutputSources = []
const preparedNodeSources = []
const noticeExampleLimit = 3
const noticeDetailNumbers = ["1️⃣", "2️⃣", "3️⃣"]
const noticeDetailLimit = noticeDetailNumbers.length
const nodeIssues = []
var hasTailscale = false
var tailPolicies = new Set()
var tailBuiltin = false
const githubRawHint = "请使用 GitHub 原始文件（Raw）链接。"
const clashProviderEntries = new Map()
var loonProfile, loonRemote, loonConnections, rocketProfile
if (nodeTarget && !useLinkParameters && (resourceParams.get("sfilter") || resourceParams.get("srename"))) {
  nodeIssues.push("脚本参数需在资源链接或路径的 #参数 中设置。")
}
const nodeCounts = {filtered: 0, duplicates: 0, renamed: 0, unnamed: 0, emptyList: false}
const noticeSeparator = " | "
const unsupportedProtocolMessage = "Quantumult X 版本暂未支持此协议"
const unsupportedLoonProtocolMessage = "无法等价转换此 Loon 节点协议"
var nodeFlow = "", headerFlow = ""

function ProfileSelection() {
  return PProfile == 0 ? "111" : PProfile == 1 ? "001" : PProfile == 8 ? "010" :
    PProfile == 9 ? "011" : String(PProfile)
}

function ProfileRemoteResources(body) {
  var selection = ProfileSelection()
  var sections = body.split(/^[ \t]*\[([\w-]+)\][ \t]*\r?$/m)
  var resources = {}
  var fields = [Field.server, Field.filter, Field.rewrite]
  fields.forEach(function (field, index) {
    if (selection[index] != "1") return
    var section = sections.findIndex((part, i) => i % 2 == 1 && part.toLowerCase() == field)
    if (section < 0) return
    var rows = sections[section + 1].split("\n").map(row => row.trim()).filter(row => /^https?:\/\/[^/?#\s,]+/i.test(row))
    if (rows.length) resources[field] = rows
  })
  return resources
}

function ReadProxyProfileSections(body) {
  if (!/^(?:[ \t]*(?:(?:[#;]|\/\/)[^\r\n]*)?\r?\n)*[ \t]*\[[a-z][a-z -]*\][ \t]*(?:\r?\n|$)/i.test(body)) return
  var parts = body.split(/^[ \t]*\[([a-z][a-z -]*)\][ \t]*\r?$/im)
  var sections = Object.create(null)
  for (var i = 1; i + 1 < parts.length; i += 2) {
    var key = parts[i].toLowerCase()
    sections[key] = (sections[key] ?? "") + parts[i + 1]
  }
  return sections
}

function ReadLoonProfile(body, sections = ReadProxyProfileSections(body)) {
  if (!sections) return
  var proxyRows = sections.proxy?.split("\n")
  var loonURI = /^[ \t]*(?:ssr?|vmess|vless|trojan|hysteria2|hy2|anytls|mierus):\/\//i
  if (["remote proxy", "remote rule", "remote rewrite", "proxy chain"].some(key => key in sections) ||
      IsLoonPlugin() && sections.rule !== undefined ||
      proxyRows && (sections.dns !== undefined || proxyRows.some(row => IsLoonNode(row)) ||
        proxyRows.some(row => loonURI.test(row)) && proxyRows.every(row => IsRuleMetadata(row) || loonURI.test(row)))) {
    return sections
  }
}

function ReadShadowrocketProfile(sections) {
  if (!sections || IsLoonPlugin() ||
      ["remote proxy", "remote rule", "remote rewrite", "proxy chain", "rewrite"].some(key => key in sections)) return
  var nodeRows = sections.proxy?.split("\n")
  if (nodeRows?.some(ShadowrocketProxyKind) ||
      (sections.proxy !== undefined || sections.rule !== undefined || sections["url rewrite"] !== undefined) &&
      /^[ \t]*(?:always-reject-url-rewrite|dns-direct-system|udp-policy-not-supported-behaviour)[ \t]*=/im.test(sections.general ?? "")) {
    return sections
  }
}

function SelectShadowrocketProfile() {
  var kind = Pdst === "filter" || Pdst === "rewrite" ? Pdst : nodeTarget ? "server" : typeQ
  typec = kind + "-shadowrocket"
  if (kind == "server") {
    content0 = rocketProfile.proxy ?? ""
    return "Subs"
  }
  if (kind == "filter") {
    content0 = rocketProfile.rule ?? ""
    return "Rule"
  }
  content0 = Object.keys(rocketProfile)
    .filter(section => ["url rewrite", "header rewrite", "body rewrite", "map local", "script", "mitm"].includes(section))
    .map(section => "[" + section + "]\n" + rocketProfile[section]).join("\n")
  return "sgmodule"
}

function SelectLoonProfile() {
  var kind = Pdst === "filter" || Pdst === "rewrite" ? Pdst : nodeTarget ? "server" : typeQ
  if (kind == "server" && IsLoonPlugin() && loonProfile.proxy === undefined) {
    typec = "rewrite-loon"
    return "wrong-field"
  }
  loonRemote = LoonRemoteResources(loonProfile, kind == "server" && !PRelay ? ["server", "filter", "rewrite"] : [kind])
  if (kind == "server") {
    typec = "server-loon"
    content0 = loonProfile.proxy ?? ""
    loonConnections = ReadLoonConnections(loonProfile)
    nodeCounts.emptyList = content0.split("\n").every(IsRuleMetadata)
    return "Subs"
  }
  if (kind == "rewrite") {
    typec = "rewrite-loon"
    content0 = Object.keys(loonProfile).filter(section => ["rule", "rewrite", "url rewrite", "script", "mitm"].includes(section))
      .map(section => "[" + section + "]\n" + loonProfile[section]).join("\n")
    return "sgmodule"
  }
  typec = "filter-loon"
  content0 = loonProfile.rule ?? ""
  return "Rule"
}

function LoonRemoteResources(sections, kinds) {
  var result = {resources: {}, count: 0, skipped: 0}
  for (var kind of kinds) {
    var section = {"server": "remote proxy", "filter": "remote rule", "rewrite": "remote rewrite"}[kind]
    var entries = new Set()
    for (var row of (sections[section] ?? "").split("\n")) {
      if (IsRuleMetadata(row)) continue
      try {
        var entry = LoonRemoteEntry(row.trim(), kind)
        entries.add(entry)
      } catch (err) {
        result.skipped++
      }
    }
    if (entries.size) {
      result.resources[Field[kind]] = [...entries]
      result.count += entries.size
    }
  }
  return result
}

function LoonRemoteEntry(row, kind) {
  var parts = SplitLoonFields(row)
  var url = parts.shift()
  var name = ""
  var label = !/^(?:https?:\/\/|")/i.test(url) && /^([^=]+)=\s*(.+)$/.exec(url)
  if (label) {
    name = label[1].trim()
    url = label[2]
  }
  url = LoonUnquote(url).split("#", 1)[0]
  var address = /^https?:\/\/(\[[a-f\d:.]+\]|[a-z\d.-]+)(?::(\d{1,5}))?(?=[/?]|$)/i.exec(url)
  if (!address || url == link0.split("#", 1)[0]) NodeInvalid("Loon 远程资源地址无效")
  NodeHost(address[1])
  if (address[2]) NodePort(address[2])
  var options = ReadLoonOptions(parts)
  var booleanParams = {"udp": "udp", "fast-open": "tfo", "vmess-aead": "aead", "skip-cert-verify": "cert"}
  if (Object.keys(options).some(key => !/^(?:tag|enable|enabled|policy|interval|update-interval|img-url)$/.test(key) &&
      !(kind == "server" && (/^(?:parser-enabled?|block-quic|flexible-sni)$/.test(key) ||
        Object.prototype.hasOwnProperty.call(booleanParams, key))))) {
    NodeInvalid("Loon 远程资源含无法等价保留的选项")
  }
  var parserEnabled = NodeBool(options["parser-enabled"], true)
  if (options["parser-enable"] !== undefined) {
    var alias = NodeBool(options["parser-enable"])
    if (options["parser-enabled"] !== undefined && parserEnabled !== alias) NodeInvalid("Loon 远程解析开关冲突")
    parserEnabled = alias
  }
  var blockQUIC = /^(?:default)?$/i.test(options["block-quic"] ?? "") ? false : NodeBool(options["block-quic"])
  if (NodeBool(options["flexible-sni"], false) ||
      blockQUIC && !/^(?:false|0)$/i.test(options.udp ?? "")) NodeInvalid("Loon 远程资源含无法等价保留的连接选项")
  var parameters = []
  if (kind == "server") {
    for (var [key, parameter] of Object.entries(booleanParams)) {
      var value = options[key]
      if (value !== undefined && !/^default$/i.test(value)) {
        var enabled = NodeBool(value)
        parameters.push(parameter + "=" + ((key == "skip-cert-verify" ? !enabled : enabled) ? "1" : "-1"))
      }
    }
  }
  if (!parserEnabled && parameters.length) NodeInvalid("关闭解析器时无法保留 Loon 订阅连接覆盖参数")
  name = options.tag || name || "Loon 远程资源"
  if (!ValidPolicy(name)) NodeInvalid("Loon 远程资源名称无效")
  var entry = ResourceRemoteEntry(url + (parameters.length ? "#" + parameters.join("&") : ""), name, parserEnabled)
  if (!entry) NodeInvalid("Loon 远程资源地址无效")
  var enabled = NodeBool(options.enabled ?? options.enable, undefined)
  if (enabled !== undefined) entry += ", enabled=" + enabled
  var interval = options["update-interval"] ?? options.interval
  if (interval !== undefined) {
    if (!/^-?\d+$/.test(interval) || !Number.isSafeInteger(Number(interval))) NodeInvalid("Loon 远程资源间隔无效")
    entry += ", update-interval=" + Number(interval)
  }
  if (options.policy) {
    if (kind != "filter" || !ValidPolicy(options.policy)) NodeInvalid("Loon 远程资源策略无法等价保留")
    var remotePolicy = options.policy
    if (TailPolicy(remotePolicy)) {
      if (!Ppolicy) NodeInvalid("Tailscale 无法作为远程规则策略")
      remotePolicy = Ppolicy
    }
    entry += ", force-policy=" + NormalizeRulePolicy(remotePolicy)
  }
  return entry
}

function LoonRemoteAction() {
  return loonRemote?.count && !(version && version < 670) ? AddResourceURL(loonRemote.resources) : undefined
}

function LoonRemoteDetails(action) {
  var details = []
  if (loonRemote?.count) details.push("发现 " + loonRemote.count + " 条 Loon 远程资源。" +
    (action ? "点按通知，在资源添加页确认。" : "请从源配置复制地址后手动添加。"))
  if (loonRemote?.skipped) details.push(loonRemote.skipped + " 条 Loon 远程资源需手动处理，涉及地址或附加设置。")
  return details
}

//
//流量信息
//{bytes_used: 1073741824, bytes_remaining: 2147483648, expire_date: 1653193966}}
var Finfo={}
var manualInfo = {}, headerInfo = {}, payloadInfo = {}
// 手填值与信息节点共用同一套字节计算。未知字段不填占位数。
function FlowInfo(used, remaining, total, expiry) {
  var result = {}
  if (Number.isSafeInteger(total) && total >= 0) {
    if (used === undefined && remaining <= total) used = total - remaining
    if (remaining === undefined && used >= 0) remaining = Math.max(0, total - used)
  }
  if (Number.isSafeInteger(used) && used >= 0) result.bytes_used = used
  if (Number.isSafeInteger(remaining) && remaining >= 0) result.bytes_remaining = remaining
  if (Number.isSafeInteger(expiry) && expiry > 0) result.expire_date = expiry
  return result
}

var flowValues = /^(\d{4}-\d\d-\d\d)(?::(\d+(?:\.\d+)?)(?::(\d+(?:\.\d+)?))?)?$/.exec(Pflow.replace(/%3a/ig, ":"))
if (flowValues) {
  var flowDate = FlowExpiry(flowValues[1])
  var flowTotal = flowValues[2] === undefined ? undefined : Math.round(Number(flowValues[2]) * 1024 ** 3)
  var flowUsed = flowValues[3] === undefined ? undefined : Math.round(Number(flowValues[3]) * 1024 ** 3)
  if (flowDate > 0 && (flowTotal === undefined || Number.isSafeInteger(flowTotal) && (flowUsed === undefined || Number.isSafeInteger(flowUsed)))) {
    Finfo = manualInfo = FlowInfo(flowUsed, undefined, flowTotal, flowDate)
  }
}

//STATUS=🚀↑:0.62GB,↓:15.1GB,TOT:200GB💡Expires:2026-08-02
//status=🚀↑:0.83gb,↓:17.73gb,tot:200gb💡expires:2026-08-02
//2026-05-06 for shadowrocket sub with flow-info-fake server
function Rocket_flow(info) {
  var upload = /↑:\s*(\d+(?:\.\d+)?)gb/i.exec(info)
  var download = /↓:\s*(\d+(?:\.\d+)?)gb/i.exec(info)
  var total = /tot:\s*(\d+(?:\.\d+)?)gb/i.exec(info)
  var expiry = /expires:\s*(\d{4}-\d{2}-\d{2})(?!\d)/i.exec(info)
  var bytes = 1024 ** 3
  var used = upload && download ? (Number(upload[1]) + Number(download[1])) * bytes : NaN
  var quota = total ? Number(total[1]) * bytes : NaN
  var date = expiry ? FlowExpiry(expiry[1]) : NaN
  if (Number.isFinite(used) && Number.isFinite(quota)) {
    payloadInfo = FlowInfo(Math.round(used), undefined, Math.round(quota), date)
  }
}

//花漾字 pattern
var pat=[]
pat[0] = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
pat[1] = ["🅰","🅱","🅲","🅳","🅴","🅵","🅶","🅷","🅸","🅹","🅺","🅻","🅼","🅽","🅾","🅿","🆀","🆁","🆂","🆃","🆄","🆅","🆆","🆇","🆈","🆉"]
pat[2] = ["🄰","🄱","🄲","🄳","🄴","🄵","🄶","🄷","🄸","🄹","🄺","🄻","🄼","🄽","🄾","🄿","🅀","🅁","🅂","🅃","🅄","🅅","🅆","🅇","🅈","🅉"]
pat[3] = ["𝐀","𝐁","𝐂","𝐃","𝐄","𝐅","𝐆","𝐇","𝐈","𝐉","𝐊","𝐋","𝐌","𝐍","𝐎","𝐏","𝐐","𝐑","𝐒","𝐓","𝐔","𝐕","𝐖","𝐗","𝐘","𝐙"]
pat[4] = ["𝗮","𝗯","𝗰","𝗱","𝗲","𝗳","𝗴","𝗵","i","𝗷","𝗸","𝗹","𝗺","𝗻","𝗼","𝗽","𝗾","𝗿","𝘀","𝐭","𝘂","𝘃","𝘄","𝘅","𝘆","𝘇"]
pat[5] = ["𝔸","𝔹","ℂ","𝔻","𝔼","𝔽","𝔾","ℍ","𝕀","𝕁","𝕂","𝕃","𝕄","ℕ","𝕆","ℙ","ℚ","ℝ","𝕊","𝕋","𝕌","𝕍","𝕎","𝕏","𝕐","ℤ"]
pat[6] = ["𝕒","𝕓","𝕔","𝕕","𝕖","𝕗","𝕘","𝕙","𝕚","𝕛","𝕜","𝕝","𝕞","𝕟","𝕠","𝕡","𝕢","𝕣","𝕤","𝕥","𝕦","𝕧","𝕨","𝕩","𝕪","𝕫"]
pat[7] = ["ᵃ","ᵇ","ᶜ","ᵈ","ᵉ","ᶠ","ᵍ","ʰ","ⁱ","ʲ","ᵏ","ˡ","ᵐ","ⁿ","ᵒ","ᵖ","ᵒ⃒","ʳ","ˢ","ᵗ","ᵘ","ᵛ","ʷ","ˣ","ʸ","ᙆ"]
pat[8] = ["ᴬ","ᴮ","ᒼ","ᴰ","ᴱ","ᶠ","ᴳ","ᴴ","ᴵ","ᴶ","ᴷ","ᴸ","ᴹ","ᴺ","ᴼ","ᴾ","ᴼ̴","ᴿ","ˢ","ᵀ","ᵁ","ᵛ","ᵂ","ˣ","ʸ","ᙆ"]

// 花式数字
var patn=[]
patn[0] = ["0","1","2","3","4","5","6","7","8","9"]
patn[1] = [ '⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨' ]
patn[2] = [ '⓪', '❶', '❷', '❸', '❹', '❺', '❻', '❼', '❽', '❾' ]
patn[3] = [ '⓪', '⓵', '⓶', '⓷', '⓸', '⓹', '⓺', '⓼', '⓻', '⓽' ]
patn[4] = [ '𝟘', '𝟙', '𝟚', '𝟛', '𝟜', '𝟝', '𝟞', '𝟟', '𝟠', '𝟡' ]
patn[5] = [ '⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹' ]
patn[6] = [ '₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉' ]
patn[7] = ["𝟎","𝟏","𝟐","𝟑","𝟒","𝟓","𝟔","𝟳","𝟖","𝟗"]
patn[8] = ["𝟶","𝟷","𝟸","𝟹","𝟺","𝟻","𝟼","𝟽","𝟾","𝟿"]


// 花漾字类型标签，索引 8 用于 $type 或 $type8。
const nodeTypeStyles = {
  "shadowsocks": ["𝐬𝐬", "𝐒𝐒", "🅢🅢", "🆂🆂", "ⓢⓢ", "🅂🅂", "𝕊𝕊", "ˢˢ", "SS"],
  "shadowsocksr": ["𝐬𝐬𝐫", "𝐒𝐒𝐑", "🅢🅢🅡", "🆂🆂🆁", "ⓢⓢⓡ", "🅂🅂🅁", "𝕊𝕊ℝ", "ˢˢʳ", "SSR"],
  "vmess": ["𝐯𝐦𝐞𝐬𝐬", "𝐕𝐌𝐄𝐒𝐒", "🅥🅜🅔🅢🅢", "🆅🅼🅴🆂🆂", "ⓥⓜⓔⓢⓢ", "🅅🄼🄴🅂🅂", "𝕍𝕞𝕖𝕤𝕤", "ᵛᵐᵉˢˢ", "VMESS"],
  "trojan": ["𝐭𝐫𝐨𝐣𝐚𝐧", "𝐓𝐑𝐎𝐉𝐀𝐍", "🅣🅡🅞🅙🅐🅝", "🆃🆁🅾🅹🅰🅽", "ⓣⓡⓞⓙⓐⓝ", "🅃🅁🄾🄹🄰🄽", "𝕋𝕣𝕠𝕛𝕒𝕟", "ᵀʳᵒʲᵃⁿ", "TROJAN"],
  "http": ["𝐡𝐭𝐭𝐩", "𝐇𝐓𝐓𝐏", "🅗🅣🅣🅟", "🅷🆃🆃🅿", "ⓗⓣⓣⓟ", "🄷🅃🅃🄿", "𝕙𝕥𝕥𝕡", "ʰᵗᵗᵖ", "HTTP"],
  "socks5": ["𝐬𝐨𝗰𝗸𝐬", "𝐒𝐎𝐂𝐊𝐒", "🅢🅞🅒🅚🅢", "🆂🅾🅲🅺🆂", "ⓢⓞⓒⓚⓢ", "🅂🄾🄲🄺🅂", "𝕤𝕠𝕔𝕜𝕤", "ˢᵒᶜᵏˢ", "SOCKS"],
  "vless": ["𝐯𝐥𝐞𝐬𝐬", "𝐕𝐋𝐄𝐒𝐒", "🅥🅛🅔🅢🅢", "🆅🅻🅴🆂🆂", "ⓥⓛⓔⓢⓢ", "🅅🄻🄴🅂🅂", "𝕍𝕝𝕖𝕤𝕤", "ᵛˡᵉˢˢ", "VLESS"],
  "anytls": ["𝐚𝐧𝐲𝐭𝐥𝐬", "𝐀𝐍𝐘𝐓𝐋𝐒", "🅐🅝🅨🅣🅛🅢", "🅰🅽🆈🆃🅻🆂", "ⓐⓝⓨⓣⓛⓢ", "🄰🄽🅈🅃🄻🅂", "𝔸𝕟𝕪𝕥𝕝𝕤", "ᴬⁿʸᵗˡˢ", "𝖠𝖭𝖸𝖳𝖫𝖲"],
  "hysteria2": ["𝐡𝐲𝟐", "𝐇𝐘𝟐", "🅗🅨❷", "🅷🆈2", "ⓗⓨ②", "🄷🅈2", "𝕙𝕪𝟚", "ʰʸ²", "HY2"],
  "mieru": ["𝐦𝐢𝐞𝐫𝐮", "𝐌𝐈𝐄𝐑𝐔", "🅜🅘🅔🅡🅤", "🅼🅸🅴🆁🆄", "ⓜⓘⓔⓡⓤ", "🄼🄸🄴🅁🅄", "𝕞𝕚𝕖𝕣𝕦", "ᴹⁱᵉʳᵘ", "MIERU"]
}

// 缩写沿用相同的字形顺序，$typeu 直接选用第 7 项。
const shortNodeTypeStyles = {
  "shadowsocks": ["𝐬𝐬", "𝐒𝐒", "🅢🅢", "🆂🆂", "ⓢⓢ", "🅂🅂", "𝕊𝕊", "ˢˢ", "SS"],
  "shadowsocksr": ["𝐬𝐫", "𝐒𝐑", "🅢🅡", "🆂🆁", "ⓢⓡ", "🅂🅁", "𝕊ℝ", "ˢᴿ", "SR"],
  "vmess": ["𝐯𝐦", "𝐕𝐌", "🅥🅜", "🆅🅼", "ⓥⓜ", "🅅🄼", "𝕍𝕄", "ⱽᴹ", "VM"],
  "trojan": ["𝐭𝐫", "𝐓𝐑", "🅣🅡", "🆃🆁", "ⓣⓡ", "🅃🅁", "𝕋ℝ", "ᵀᴿ", "TR"],
  "http": ["𝐡𝐭", "𝐇𝐓", "🅗🅣", "🅷🆃", "ⓗⓣ", "🄷🅃", "ℍ𝕋", "ᴴᵀ", "HT"],
  "socks5": ["𝐬𝐤", "𝐒𝐊", "🅢🅚", "🆂🅺", "ⓢⓚ", "🅂🄺", "𝕊𝕂", "ˢᴷ", "SK"],
  "vless": ["𝐯𝐥", "𝐕𝐋", "🅥🅛", "🆅🅻", "ⓥⓛ", "🅅🄻", "𝕍𝕃", "ⱽᴸ", "VL"],
  "anytls": ["𝐚𝐭", "𝐀𝐓", "🅐🅣", "🅰🆃", "ⓐⓣ", "🄰🅃", "𝔸𝕋", "ᴬᵀ", "AT"],
  "hysteria2": ["𝐡𝐲", "𝐇𝐘", "🅗🅨", "🅷🆈", "ⓗⓨ", "🄷🅈", "ℍ𝕐", "ᴴʸ", "HY"],
  "mieru": ["𝐦𝐢", "𝐌𝐈", "🅜🅘", "🅼🅸", "ⓜⓘ", "🄼🄸", "𝕄𝕀", "ᴹᴵ", "MI"]
}

function getValue(fn, fallback) {
  try {
    return fn();
  } catch (error) {
    return fallback;
  }
}

var type0 = ""
// flag=1,2,3 分别为节点、重写、分流。
var flag = 1
var resourceError = ""
var moduleIssues = null
var disabledWithoutOutput = 0
const preserveDisabled = version >= 991 && typeQ == "rewrite"
var rocketSubscription = nodeTarget && /^shadowrocket:\/\/add\/sub:\/\//i.test(content0.trim())
var rocketLink = rocketSubscription && /^shadowrocket:\/\/add\/(sub:\/\/[^?#\s]+)(?:\?([^#\r\n]*))?(?:#([^\r\n]*))?$/i.exec(content0.trim())
var subscriptionURL = SubscriptionURL(rocketLink ? rocketLink[1] : content0)
// 手动入口有时仅 link 含片段。正文有自己的参数、节点或其他地址时，绝不拼接。
if (typeQ == "uri" && remoteResource && resourceParams.has("relay") &&
    (!content0.trim() || content0.trim() === link0.split("#", 1)[0])) {
  subscriptionURL = SubscriptionURL(link0) || subscriptionURL
}
const autoRetryEligible = remoteResource && version >= 921 && !inRetry && typeQ === "server" &&
  PProfile == 0 && Pdst !== "filter" && Pdst !== "rewrite" &&
  !resourceParams.get("UA") && !retryUserAgent
var autoRetryAgent = ""

// 订阅二维码先引导添加资源，URL 的 #参数留给添加后的订阅解析。
if (subscriptionURL) {
  type0 = "sub-http"
  $done({content: ResourceParse()})
} else if (rocketSubscription) {
  NotifyNodeResult(0, {failed: true, nextStep: "订阅分享链接无效，请检查封装的 HTTP(S) 地址。"})
  $done({error: "订阅分享链接无效，请检查封装的 HTTP(S) 地址。"})
} else if (retryUserAgent && !invalidParameter && !invalidUserAgent && !assignmentError && Palpn !== null) {
  $done({retry: {user_agent: retryUserAgent}})
} else {
  total = Parser()
  if (autoRetryAgent) $done({retry: {user_agent: autoRetryAgent}})
  else $done(resourceError ? {error: resourceError} : {content: total, info: Finfo})
}

function FailResource(reason) {
  resourceError = reason
  return ""
}

// 在格式识别前展开模块声明。面板与主流程共享声明，正文按来源单次替换，不执行模板代码。
function ApplyModuleArguments(text) {
  var schema = $parser.hashSchema()
  var stash = /^http:[ \t]*(?:#.*)?\r?$/m.test(text) && /^[ \t]+(?:url-rewrite|body-rewrite|script):/m.test(text) ||
    /^http:[ \t]*\{[^\r\n]*\b(?:url-rewrite|body-rewrite|script)\s*:/m.test(text)
  if (schema.version !== 2 && !stash) return text
  moduleIssues = RuleFailureLog()
  var args = sourceTools.argumentValues(schema.bindings || [], para)
  if (stash) return StashModuleRewrites(text, args)
  loonScriptArgs = args
  var section = ""
  var expanded = text.split("\n").map(line => {
    var row = line.trim()
    if (!row || /^(#|;|\/\/)/.test(row)) return line
    var header = /^\[([\w -]+)\]/.exec(row)
    if (header) { section = header[1].trim().toLowerCase(); return line }
    if (section == "argument") return ""
    if (section == "rewrite" || section == "script") {
      row = LoonArgumentRow(row, args)
    }
    if (!row.includes("{{{")) return row === line.trim() ? line : row
    var disabled = false, missing = false, emptyMatch = false
    var replaced = row.replace(/\{\{\{([^{}\r\n]+)\}\}\}/g, (token, key, offset) => {
      var arg = args[key]
      if (!arg || arg.source == "loon") { missing = true; return token }
      if (arg.toggle && arg.source == "qx") {
        if (arg.value == "false") disabled = true
        return ""
      }
      // 不允许把缺失的匹配值展开为更宽的拦截；空的行首注释开关可以照常移除。
      if (!arg.value) {
        var prefix = RuleNoteBody(row.slice(0, offset)).trimStart()
        if (prefix && !/\s/.test(prefix) || /(?:^|,)\s*pattern\s*=\s*[^,]*$/i.test(prefix) ||
            !prefix && !/^\^/.test(row.slice(offset + token.length).trimStart())) emptyMatch = true
      }
      return arg.value
    }).trim()
    if (emptyMatch && !disabled) {
      moduleIssues.push({rule: line, reason: "请填写匹配条件中的空参数", compatibility: true})
      return ""
    }
    if (missing) {
      moduleIssues.push({rule: line, reason: "引用了未声明的模块参数", compatibility: true})
      return ""
    }
    if (!disabled) return replaced
    // 官方示例用行首开关控制整条规则。关闭后保留原生禁用行，使全部关闭仍可保存。
    if (emptyMatch) { disabledWithoutOutput++; return "" }
    var off = DisabledRewrite(replaced)
    if (!off) disabledWithoutOutput++
    return off
  }).join("\n")
  if ((moduleIssues.length || disabledWithoutOutput) && expanded.split("\n").every(row => IsRuleMetadata(row) || /^\[.*\]$/.test(row.trim()))) {
    throw new Error(moduleIssues.groups[0]?.reason || "已全部关闭，无法保留带条件的禁用规则。请至少开启一条重写。")
  }
  return expanded
}

// 只折叠独立的布尔门控。其它匹配条件仍由 Loon 转换器判断，不能丢掉复合条件。
function LoonArgumentRow(row, args) {
  if (!row.includes("${")) return row
  var disabled = false
  // 只剥离简单的 && 开关，保留 URL、请求头、或条件和未声明变量。
  var before
  do {
    before = row
    row = row.replace(/^((?:request|response)\s+if\s+)(!)?\$\{([\w.-]+)\}(?:\s*==\s*(true|false))?\s*&&\s*/i, gate)
    row = row.replace(/^((?:request|response)\s+if\s+\$\{url\}\s*~=\s*\/(?:\\.|[^/\\])+\/i?)\s*&&\s*(!)?\$\{([\w.-]+)\}(?:\s*==\s*(true|false))?(?=\s+(?:then\s|&&))/i, gate)
  } while (row.length < before.length && !row.includes("||"))
  function gate(all, prefix, negate, key, expected) {
    var arg = args[key]
    if (arg?.source != "loon" || !arg.toggle || row.includes("||")) return all
    if ((arg.value === (expected || "true").toLowerCase()) === !!negate) disabled = true
    return prefix
  }
  // 不触碰匹配表达式中的 url、请求头等运行时变量。
  var then = /\s+then\s+/i.exec(row)
  if (!then && !/^http-(?:request|response)\b/i.test(row)) return row
  var start = then ? then.index + then[0].length : 0
  // script 的对象参数要按名字取值。保留引用到脚本转换时，避免变成 {true, true}。
  var body = row.slice(start)
  var tokens = /^script\s*\(/.test(body)
    ? /("(?:\\.|[^"\\])*"|`[^`]*`|\{(?:\$\{[^{}]+\}|[^{}])*\})|\$\{([^{}]+)\}/g
    : /("(?:\\.|[^"\\])*")|\$\{([^{}]+)\}/g
  var action = body.replace(tokens, (token, literal, key) => {
    if (literal) return token
    var arg = args[key]
    if (arg?.source != "loon") return token
    if (arg.toggle) return arg.value
    if (arg.numeric && arg.value) return String(Number(arg.value))
    return JSON.stringify(arg.value)
  })
  row = row.slice(0, start) + action
  if (!disabled) return row
  try { return LoonRewrite2QX(row, "modern").replace(" url ", " -url ") }
  catch (err) { disabledWithoutOutput++; return "" }
}

// 先解析 YAML，再替换标量，参数里的冒号、#、逗号不会生成额外字段。
function StashModuleRewrites(text, args) {
  var config
  try { config = new YAML().parse(text) }
  catch (err) {
    // 无关段落损坏时单独读取 http 和它依赖的脚本提供者。
    var blocks = text.split(/^(?=[^ \t\r\n#])/m).filter(block => /^(?:http|script-providers):/.test(block))
    config = new YAML().parse(blocks.join("\n"))
  }
  var http = config?.http
  if (!http || typeof http != "object") return text
  function expand(s, match = false) {
    return s.replace(/(\$?)\$\{args\.([\w.-]+)\}/g, (token, escape, key, offset) => {
      if (escape) return token.slice(1)
      var arg = args[key]
      if (!arg) throw new Error("未声明模块参数「" + key + "」")
      if (arg.error) {
        var failure = new Error(arg.error)
        failure.explicit = arg.explicit
        throw failure
      }
      if (!arg.value && (match === true || match === "rule" && !/\s/.test(s.slice(0, offset).trimStart()))) {
        throw new Error("请填写匹配条件中的「" + key + "」")
      }
      return arg.value
    })
  }
  function skip(rule, err) {
    // 修改已参与转换的参数时指出无效输入，来源中其它缺项只影响引用它的条目。
    if (err.explicit && cachedRewrite) throw err
    moduleIssues.push({rule, reason: err.message, compatibility: true})
  }
  var rows = []
  for (var key of ["url-rewrite", "body-rewrite"]) {
    if (!Array.isArray(http[key])) continue
    for (var rule of http[key]) {
      if (typeof rule != "string" || /[\r\n]/.test(rule)) continue
      try { var row = expand(rule, "rule").trim() }
      catch (err) { skip(rule, err); continue }
      if (key == "body-rewrite") row = row.replace(/^(\S+)\s+(request|response)-jq\s+/, "$1 $2-body-json-jq ")
      rows.push(row)
    }
  }
  // Stash 脚本引用只处理有明确远程地址、阶段和匹配条件的条目。
  if (Array.isArray(http.script)) {
    for (var script of http.script) {
      if (!script || typeof script != "object") continue
      try {
        var provider = config["script-providers"]?.[expand(String(script.name ?? ""), true)]
        var url = ModuleScriptURL(expand(String(provider?.url ?? ""), true))
        var pattern = expand(String(script.match ?? ""), true)
        var phase = expand(String(script.type ?? "")).toLowerCase()
        var body = expand(String(script["require-body"] ?? "false")).toLowerCase()
      } catch (err) { skip(String(script.match || script.name || ""), err); continue }
      if (!/^https?:\/\/[^\s<>"']+$/i.test(url) || !/^\S+$/.test(pattern) ||
          !/^(request|response)$/.test(phase) || !/^(true|false)$/.test(body) ||
          Object.keys(script).some(key => !IgnoreScriptRuntimeOption(key) && !/^(name|type|match|require-body)$/.test(key))) {
        moduleIssues.push({rule: pattern, reason: "Stash 脚本地址、匹配条件或运行参数无法完整转换"})
        continue
      }
      rows.push(pattern + " url script-" + phase + (body == "true" ? "-body " : "-header ") + url)
    }
  }
  if (!rows.length) {
    if (moduleIssues.length) throw new Error(moduleIssues.groups[0].reason)
    return text
  }
  if (Array.isArray(http.mitm)) {
    var hosts = []
    for (var host of http.mitm) {
      if (typeof host != "string" || /[\r\n]/.test(host)) continue
      try { hosts.push(expand(host, true)) }
      catch (err) { skip(host, err) }
    }
    if (hosts.length) rows.push("hostname = " + hosts.join(", "))
  }
  return "[URL Rewrite]\n" + rows.join("\n")
}


function Parser() {
  if (nodeTarget && (subinfo || responseHeaders["subscription-userinfo"])) {
    headerFlow = SubFlow()
    if (Pinfo) nodeFlow = headerFlow
  }
  var parameterError = assignmentError || (invalidParameter ? "资源参数编码无效，请检查百分号转义。" :
    invalidUserAgent ? "自定义 User-Agent 不能包含换行或控制字符。" :
    Palpn === null ? "ALPN 格式无效，请填写 h2、http/1.1 或有效的十六进制。" : "")
  if (parameterError) {
    if (nodeTarget) NotifyNodeResult(0, {failed: true, nextStep: parameterError})
    else NotifyResource("❌ 资源参数无效", [parameterError])
    return FailResource(parameterError)
  }
  try {
    if (/^https?:\/\/(?:www\.)?github\.com\//i.test(link0) && IsHTML(content0)) {
      content0 = ToRaw(content0)
    }
    if (typeQ == "rewrite" && /(?:#!arg|\[\s*argument\s*\]|^\uFEFF?(?:arguments-version|http):)/im.test(content0)) {
      try { content0 = ApplyModuleArguments(content0.replace(/^\uFEFF/, "")) }
      catch (err) { return FailResource("模块参数无效。" + err.message) }
    }
    if ((typeQ === "server" || typeQ === "filter") && (content0.includes("{{{") || content0.includes("${"))) {
      var own = sourceTools.sourceArguments(content0,typeQ === "server",para,false,!!Ppolicy)
      if (own) {
        if (own.error) return FailResource("资源参数无效。" + own.error)
        if (own.empty) return ""
        if (own.policyError) rulePolicyError = own.policyError
        content0 = own.output
      }
    }
    var loonLink = /^(?:https?:\/\/(?:www\.)?nsloon\.com\/openloon\/|loon:\/\/)import\?(plugin|nodelist|rules|sub)=(.+)$/i.exec(link0)
    if (loonLink) {
      var url = /^https?%3a/i.test(loonLink[2]) ? DecodeParameter(loonLink[2]) : loonLink[2]
      var section = {plugin: Field.rewrite, nodelist: Field.server, rules: Field.filter, sub: Field.server}[loonLink[1].toLowerCase()]
      var action = ResourceAddAction(url, section, "Loon 资源")
      NotifyResource("⚠️ 请添加 Loon 原始资源",
        [action ? "点按通知，在资源添加页确认原始链接。" : "请复制资源的原始链接后手动添加。"], "", action)
      return ""
    }
    // 只整理独立段标题，不改写正则、脚本正文或策略名。
    if ((typeQ == "filter" || typeQ == "rewrite") && content0.includes("[")) {
      content0 = content0.replace(/^[ \t]*\[[ \t]*([a-z][\w -]*?)[ \t]*\][ \t]*(?:(?:[#;]|\/\/)[^\r\n]*)?\r?$/gim,
        (_, name) => "[" + name.replace(/ +/g, " ") + "]")
    }
    content0 = SeparateTailscaleSection(content0)
    var body = content0.trim()
    if (/tailscale/i.test(body) && (!nodeTarget || PProfile != 0 || Pdst || /^[ \t]*\[remote rule\]/im.test(body))) ReadTailPolicies(body)
    if (!body) return FailInput("订阅返回空内容", "请检查订阅地址和提供方的返回内容。", body)
    if (body.toLowerCase() == "wrong-link") return FailInput("资源链接无效", "请检查资源地址。")
    if (IsErrorResponse(body)) return FailInput("订阅返回错误信息", "请检查订阅地址、服务状态或 User-Agent。", body)
    // 有可添加条目的配置段优先识别，避免将远程链接当成节点 URI。
    var detectProfile = (!typeU || typeU == "X") && Pdst !== "filter" && Pdst !== "rewrite" && !PRelay &&
      /^(?:[ \t]*(?:[#;][^\r\n]*)?\r?\n)*[ \t]*\[[a-z][\w-]*\][ \t]*(?:\r?\n|$)/i.test(body)
    var profileResources = PProfile != 0 || detectProfile ? ProfileRemoteResources(body) : null
    if ((!profileResources || !Object.keys(profileResources).length) &&
        (!typeU || ["X", "nodes", "list", "rule", "module"].includes(typeU))) {
      var proxySections = ReadProxyProfileSections(body)
      if (proxySections) {
        rocketProfile = ReadShadowrocketProfile(proxySections)
        if (!rocketProfile) loonProfile = ReadLoonProfile(body, proxySections)
      }
    }
    if (PProfile != 0 && loonProfile) {
      var selection = ProfileSelection()
      profileResources = LoonRemoteResources(loonProfile,
        ["server", "filter", "rewrite"].filter((kind, index) => selection[index] == "1")).resources
    }
    var isProfile = PProfile != 0 || (profileResources && Object.keys(profileResources).length)
    var routingRules = isProfile ? undefined : ReadV2rayNRules(body)
    if (routingRules !== undefined) {
      typec = "filter-v2rayn"
      type0 = typeQ == "filter" || typeQ == "unsupported" ? "Rule" : "wrong-field"
      if (type0 == "Rule" && routingRules === null) {
        return FailInput("v2rayN 分流 JSON 无效", "请检查规则数组中的括号、引号和逗号。")
      }
    } else type0 = isProfile ? "profile" : rocketProfile ? SelectShadowrocketProfile() :
      loonProfile ? SelectLoonProfile() : Type_Check(content0)
    if (type0 == "wrong-field") {
      var kind = typec.split("-")[0]
      if (PRelay && kind == "filter") {
        var hint = "当前内容是分流规则，请移除 relay。要生成中转规则，请改用落地节点订阅。"
        NotifyResource("⚠️ 未生成中转规则", [hint])
        return FailResource(hint)
      }
      var category = {server: "节点", rewrite: "重写", filter: "分流"}[kind]
      var targetLink = link0
      if (kind == "filter" && resourceParams.has("relay") && link0.includes("#")) {
        // 误填在节点入口的网站分流，纠正链接时不把 relay 再带回分流入口。
        var splitAt = link0.indexOf("#")
        var rest = link0.slice(splitAt + 1).split("&").filter(part => !/^\s*relay\s*=/.test(part)).join("&")
        targetLink = link0.slice(0, splitAt) + (rest ? "#" + rest : "")
      }
      var action = ResourceAddAction(targetLink, Field[kind], "重新添加的资源")
      var title = nodeTarget ? (PRelay ? "⚠️ 未生成中转规则" : "⚠️ 节点未导入") : "⚠️ 资源添加类型有误"
      NotifyResource(title, [
        category ? "检测为" + category + "资源。" : "请检查资源格式和添加位置。",
        action ? "点按通知，在正确的资源分类中添加。" : "请在对应的资源分类中手动添加。"
      ], "", action)
      return ""
    }
    if (type0 == "web" || type0 == "JS-0") {
      var web = type0 == "web"
      var title = web ? (typeQ === "filter" ? "分流资源" : typeQ === "rewrite" ? "重写资源" : "节点订阅") + "返回网页" : "资源内容为 JavaScript"
      var step = web ? "请检查订阅是否有效，或确认提供方要求的 User-Agent。" : "请使用节点订阅或相应的重写资源链接。"
      return FailInput(title, step, web ? body : undefined)
    }
    if (type0 == "profile") {
      var resources = profileResources || ProfileRemoteResources(body)
      var labels = {server_remote: "节点", filter_remote: "分流", rewrite_remote: "重写"}
      var counts = Object.keys(resources).map(field => labels[field] + " " + resources[field].length + " 条")
      var action = counts.length && !(version && version < 670) ? AddResourceURL(resources) : undefined
      NotifyResource("ℹ️ 检测到完整配置", [
        action ? "点按通知，选择要添加的远程资源。" : "请从配置中复制所需资源并手动添加。"
      ], counts.join(noticeSeparator), action)
      return ""
    }

    return ResourceParse(body, routingRules)
  } catch (err) {
    var kind = flag == 2 || typeQ == "rewrite" ? "重写" : flag == 3 || typeQ == "filter" ? "分流" : "节点"
    var title = kind + "解析中断"
    var reason = err.nodeReason || title + "，请检查资源格式与解析参数。"
    if (kind == "节点") NotifyNodeResult(0, {failed: true, nextStep: reason})
    else NotifyResource("❌ " + title, [reason])
    return FailResource(reason)
  }
}

// 下载提示只在正文无法直接确定格式时使用，不能让错误的 MIME 类型覆盖可用规则。
function ResponseFilename() {
  var field = String(responseHeaders["content-disposition"] || "")
  var extended = /(?:^|;)\s*filename\*\s*=\s*UTF-8'[^']*'([^;]+)/i.exec(field)
  if (extended) {
    try { return decodeURIComponent(extended[1].trim()) } catch (err) {}
  }
  var plain = /(?:^|;)\s*filename\s*=\s*(?:"([^"]+)"|([^;]+))/i.exec(field)
  return plain ? (plain[1] || plain[2]).trim() : ""
}

function IsHTML(content) {
  var body = content.trimStart()
  while (body.startsWith("<!--")) {
    var end = body.indexOf("-->")
    if (end < 0) return false
    body = body.slice(end + 3).trimStart()
  }
  return /^(?:<!doctype\s+html\b|<(?:html|head|body)\b)/i.test(body)
}

function IsErrorResponse(body) {
  if (/^(?:HTTP\/[0-9.]+\s+[45]\d\d(?:[ \t][^\r\n]*)?|(?:(?:401|403|404|429|500|502|503|504)[ \t]+)?(?:Unauthorized|Forbidden|Not Found|Too Many Requests|Internal Server Error|Bad Gateway|Service Unavailable|Gateway Timeout))\.?$/i.test(body)) {
    return true
  }
  if (!/^\{/.test(body) || !/"(?:errors?|message|msg|status|code|success)"\s*:/i.test(body)) return false
  try {
    var response = JSON.parse(body)
    if (Array.isArray(response.proxies) || Array.isArray(response.servers) || Array.isArray(response.payload)) return false
    var providers = response["proxy-providers"]
    var groups = response["proxy-groups"]
    if (response.success !== false && !/^[45]\d\d$/.test(String(response.status ?? response.code)) &&
        (providers && typeof providers == "object" && !Array.isArray(providers) && Object.keys(providers).length ||
         Array.isArray(groups) && groups.some(group => Array.isArray(group?.["use-url"])))) return false
    return ["error", "errors", "message", "msg"].some(key => key in response) ||
      response.success === false || /^[45]\d\d$/.test(String(response.status ?? response.code))
  } catch (err) {
    return false
  }
}

// Tailscale 在 VPN 设置中注册。仅识别明确的配置结构，不根据域名或 IP 猜测。
function SeparateTailscaleSection(text) {
  if (!/^[ \t]*\[tailscale(?:[ \t]+[^\]\r\n]+)?\][ \t]*\r?$/im.test(text)) return text
  var parts = text.split(/(^[ \t]*\[[^\]\r\n]+\][ \t]*\r?$)/m)
  for (var i = 1; i < parts.length; i += 2) {
    if (!/^\[tailscale(?:[ \t]+[^\]]+)?\]$/i.test(parts[i].trim())) continue
    hasTailscale = true
    parts[i] = "[Tailscale]"
    parts[i + 1] = "\n"
  }
  return parts.join("")
}

// 在按资源类型拆段前取得实际代理名。Surge 的 section-name 仅引用注册配置。
function ReadTailPolicies(text) {
  var sections = ReadProxyProfileSections(text)
  var localNames = new Set()
  var groups = []
  if (sections) {
    for (var key of ["proxy", "proxy group", "proxy-group"]) {
      for (var row of (sections[key] || "").split("\n")) {
        var m = /^(?![#;\/])([^=]+)=/.exec(row.trim())
        if (!m) continue
        var name = UnquoteRuleField(m[1].trim())
        if (key == "proxy" && IsTailscaleProxy(row.trim())) tailPolicies.add(name)
        else {
          localNames.add(name)
          if (key != "proxy") {
            var fields = SplitRuleFields(row.slice(row.indexOf("=") + 1))
            if (fields && /^(?:select|fallback|url-test|load-balance)$/i.test(fields[0]))
              groups.push({name, proxies: fields.slice(1).map(UnquoteRuleField)})
          }
        }
      }
    }
  }
  for (var name of localNames) tailPolicies.delete(name)
  AddStaticTailGroups(groups)
  // 仅识别外部分流语法中的内置出口，保留 QuanX 自定义同名策略。
  tailBuiltin = ![...localNames].some(name => /^tailscale$/i.test(name)) &&
    !/^\s*\[(?:filter_local|policy|server_local)\]/im.test(text) &&
    (/^[ \t]*\[rule\][ \t]*\r?$/im.test(text) ||
     !sections && /^(?:[ \t]*\{#.*?#\})?[ \t]*(?:domain(?:-[\w-]+)?|ip-cidr6|rule-set)[ \t]*,/im.test(text))
}

// 只处理成员明确且全部为 Tailscale 的静态组，动态来源和混合组保留原名。
function AddStaticTailGroups(groups) {
  if (!tailPolicies.size) return
  // 由已知出口向父组传播，循环、未知成员和动态组不会满足全部依赖。
  var parents = new Map(), queue = [...tailPolicies]
  for (var group of groups) {
    if (typeof group?.name != "string" || !Array.isArray(group.proxies) || !group.proxies.length ||
        group.use || group["use-url"] || group["include-all"] || group["include-all-proxies"] ||
        group["include-all-providers"] || group["policy-regex-filter"] || group["include-other-group"]) continue
    var pending = {name: group.name, left: group.proxies.length}
    for (var member of group.proxies) {
      if (!parents.has(member)) parents.set(member, [])
      parents.get(member).push(pending)
    }
  }
  for (var i = 0; i < queue.length; i++) {
    for (var parent of parents.get(queue[i]) || []) {
      if (--parent.left || tailPolicies.has(parent.name)) continue
      tailPolicies.add(parent.name)
      queue.push(parent.name)
    }
  }
}

function ClashTailPolicies(config) {
  tailBuiltin = false
  var nodes = Array.isArray(config?.proxies) ? config.proxies.slice() : []
  for (var provider of Object.values(config?.["proxy-providers"] || {})) {
    if (provider?.type == "inline" && Array.isArray(provider.payload)) {
      for (var item of provider.payload) nodes.push(item)
    }
  }
  for (var node of nodes) {
    if (typeof node?.name == "string" && typeof node.type == "string" && /^tailscale$/i.test(node.type)) tailPolicies.add(node.name)
  }
  for (var node of nodes) if (node && (typeof node.type != "string" || !/^tailscale$/i.test(node.type))) tailPolicies.delete(node.name)
  if (Array.isArray(config?.["proxy-groups"])) {
    for (var group of config["proxy-groups"]) tailPolicies.delete(group?.name)
    AddStaticTailGroups(config["proxy-groups"])
  }
}

function TailRuleSet(row, report) {
  if (Ppolicy || !tailBuiltin && !tailPolicies.size || !IsShadowrocketRuleSet(row)) return false
  var policy = SplitRuleFields(RuleNoteBody(row.trim()))?.[2]
  if (!policy || !TailPolicy(UnquoteRuleField(policy))) return false
  report.tailSkipped = (report.tailSkipped || 0) + 1
  report.failures.push({rule: row, compatibility: true, reason: "Tailscale 需在 VPN 设置中启用，无法作为规则集策略"})
  return true
}

function TailPolicy(name) {
  return tailPolicies.has(name) || tailBuiltin && /^tailscale$/i.test(name)
}

// 按替换、筛选后的策略判断，不改变域名、IP、普通出口或用户指定的策略。
function FilterTailPolicies(rows, report) {
  if (Ppolicy || !tailBuiltin && !tailPolicies.size) return rows
  var missing = false
  return rows.filter(row => {
    var body = RuleNoteBody(row)
    if (!/^(?:host(?:-suffix|-keyword|-wildcard)?|ip6?-cidr|ip-asn|geoip|user-agent|final)\s*,/i.test(body)) return true
    var final = /^final\s*,/i.test(body)
    var name = body.split(",")[final ? 1 : 2]?.trim()
    if (!TailPolicy(name) && !(final && missing)) return true
    report.tailSkipped = (report.tailSkipped || 0) + 1
    report.failures.push({rule: row, compatibility: true, reason: TailPolicy(name) ?
      "Tailscale 需在 VPN 设置中启用，无法作为分流策略" : "前置 Tailscale 规则未导入，未保留兜底策略"})
    missing = true
    return false
  })
}

function TailscaleSetup() {
  var hint = (version >= 978 ? "" : "请先更新至 Quantumult X build 978 或更高版本。") +
    "在设置 → 其他设置 → VPN → Tailscale 中注册设备。"
  if (Pntf0 != 0 || Pcnt) NotifyResource("ℹ️ Tailscale 需在设置中启用", [hint], "已导入 0 条")
  return FailResource("未导入节点。Tailscale 需单独设置。" + hint)
}

// 只在筛选和重命名前判断整份订阅。信息条目可能复用可连接的线路，不删除。
function IsSubscriptionInfoNode(row) {
  var name = NodeTagParts(row)[1].trim().replace(/^[^\p{L}\p{N}]+/u, "")
  return /^(?:电报群|電報群|防失联页|防失聯頁|TG群|Telegram\s*(?:群|Group)|官[网網]|备用链接|備用連結|訂閱更新|订阅更新|用[户戶][后後]台|website|dashboard)\s*[:：|｜-]?\s*(?:https?:\/\/|t\.me\/|@)\S+$/i.test(name) ||
    !!FlowTagFields(name) ||
    /^(?:流量重置(?:日期|时间|時間)?|下次重置|reset\s+date)\s*[:：]?\s*\d{4}[-/.]\d{1,2}[-/.]\d{1,2}$/i.test(name) ||
    /^(?:(?:距[离離]下次重置(?:剩[余餘])?|流量重置|重置剩[余餘])\s*[:：]?\s*\d+\s*天|(?:traffic\s+)?resets?\s+in\s+\d+\s+days?)$/i.test(name)
}

function RequestNodeUARetry(body) {
  if (!autoRetryEligible || body === undefined) return false
  if (body && (/^\[\s*\]$/.test(body) || body.split("\n").every(IsRuleMetadata))) return false
  var message = body.slice(0, 4096)
  if (message.startsWith("{") && message.length === body.length) {
    try {
      var response = JSON.parse(message)
      var error = response.error
      message = [response.status, response.code, response.message, response.msg, error, error?.code, error?.message]
        .filter(value => typeof value == "number" || typeof value == "string")
        .map(value => String(value).trim()).join("\n")
    } catch (err) {}
  } else if (IsHTML(message)) {
    var headings = [...message.matchAll(/<(title|h1)\b[^>]*>([^<]*)<\/\1\s*>/gi)]
    message = headings.length ? headings.map(match => match[2].trim()).join("\n") :
      message.replace(/<!--[\s\S]*?-->|<[^>]*>/g, " ").trim()
  }

  message = message.replace(/_/g, " ")
  if (/^(?:HTTP\/[\d.]+[ \t]+)?(?:401|429|5\d\d)(?=[:\s.]|$)/im.test(message) ||
      /\b(?:too many requests|rate limit(?:ed| exceeded)|internal server error|bad gateway|service unavailable|gateway timeout)\b/i.test(message)) return false
  if (/^(?:expired|login|log in|sign in)(?:[.!]?$|[ \t]+[-–|][ \t]+)/im.test(message) ||
      /\b(?:unauthorized|(?:subscription|account|link|token) (?:has |is )?expired|(?:invalid|expired) (?:credentials|subscription|token)|(?:please|must) (?:log in|sign in)|login required)\b/i.test(message) ||
      /(?:订阅|訂閱|套餐|令牌|账号|帳號)(?:链接|連結)?(?:已经|已經|已)?(?:过期|過期|到期|失效|无效|無效)|(?:请|請)(?:先|重新)?(?:登录|登入)|请求过多|請求過多|服务不可用|服務不可用/.test(message)) return false

  // 仅从明确的客户端要求选择内置 UA。
  var hint = /(?:\b(?:please use|must use|requires?|only supports?)\s+|(?:请使用|請使用|请改用|請改用|仅支持|僅支援|只支持|只支援|必须使用|必須使用)\s*)(shadowrocket|surge|stash|loon|mihomo|clash\.meta|clash verge rev)(?![\w-]|\.\w)/i.exec(message)
  var presets = {
    shadowrocket: UA_Retry, surge: "Surge iOS/3618", stash: "Stash",
    loon: "Loon/991 CFNetwork/3896.100.1.1.1 Darwin/27.0.0",
    mihomo: "clash.meta", "clash.meta": "clash.meta", "clash verge rev": "clash-verge/v2.5.10"
  }
  autoRetryAgent = hint ? presets[hint[1].toLowerCase()] : UA_Retry
  return true
}

function ResourceAddAction(url, field, tag) {
  if (!field || version && version < 670) return
  var entry = ResourceRemoteEntry(url, tag)
  if (entry) return AddResourceURL({[field]: [entry]})
}

function ResourceRemoteEntry(url, tag, parserEnabled = true) {
  if (!/^https?:\/\/[^/?#]+(?:[/?#]|$)/i.test(url) || /[\s\x00-\x1f\x7f<>"\\]/.test(url)) return ""
  return url.replace(/,/g, "%2C") + (parserEnabled ? ", opt-parser=true" : "") + ", tag=" + tag
}

function AddResourceURL(resources) {
  return {"open-url": ADDRes.replace("url-encoded-json", encodeURIComponent(JSON.stringify(resources)))}
}

// 仅手动 URI / 扫码入口配对。正式资源刷新时绝不再发起配对，不依赖持久化。
function OfferRelayPair(url, title) {
  if (!/^uri$/i.test($resource.type) || !url.includes("#")) return false
  var split = url.indexOf("#"), base = url.slice(0, split)
  var policy, label, common = []
  for (var part of url.slice(split + 1).split("&")) {
    if (!part) continue
    var eq = part.indexOf("="), key = eq > 0 ? part.slice(0, eq).trim() : ""
    if (key === "relay") policy ??= part.slice(eq + 1)
    else if (key === "tag") label ??= part.slice(eq + 1)
    else common.push(part)
  }
  if (policy === undefined) return false
  var transit = getValue(() => decodeURIComponent(policy), "")
  if (!transit.trim() || !ValidPolicy(transit)) {
    $notify("⚠️ 未添加代理链资源", "请检查中转策略", relayPolicyHint)
    return true
  }
  if (version && version < 670) {
    $notify("🔗 请手动添加代理链资源", "当前版本不支持批量添加", "将同一订阅分别添加到节点和分流。节点去掉 relay，分流保留 relay。目标分流另设落地策略和 via=0。")
    return true
  }
  // 不从订阅路径或查询串取名。通知和 tag 不带地址、凭据或额外配置字段。
  function display(value) {
    return value && ValidPolicy(value) && !/["'\\<>\/?#@=%\u0080-\u009f\u202a-\u202e\u2066-\u2069]|tskey-|[\w-]{28,}/i.test(value) &&
      Array.from(value).length <= 40 ? value.trim() : ""
  }
  var name = display(label == null ? title : getValue(() => decodeURIComponent(label), "")) ||
    "线路 " + String(Date.now()).slice(-5)
  var pair = "🔗 " + name + " · "
  var node = ResourceRemoteEntry(base + (common.length ? "#" + common.join("&") : ""), pair + "落地节点")
  common.push("relay=" + encodeURIComponent(transit.trim()))
  var rule = ResourceRemoteEntry(base + "#" + common.join("&"), pair + "中转规则")
  if (!node || !rule) return false
  var action = AddResourceURL({[Field.server]:[node], [Field.filter]:[rule]})
  var hop = display(transit)
  $notify("🔗 添加代理链资源", (hop ? "中转 " + hop + " | " : "") + "配对标签 " + name,
    "点按确认添加落地节点和中转规则。请关闭中转规则的「策略偏好」。\n" +
    (version >= 993 ? "目标分流还需指定落地节点或策略组，并启用代理链。" : "再为目标分流设置落地策略和 via=0。"), action)
  return true
}

function FailInput(title, step, body) {
  if (RequestNodeUARetry(body)) return ""
  var reason = title + "。" + step
  if (nodeTarget) NotifyNodeResult(0, {failed: true, nextStep: reason})
  else NotifyResource("❌ " + title, [step])
  return FailResource(reason)
}

function ResourceParse(body, routingRules) {
  var ruleReport = {failures: moduleIssues || RuleFailureLog(), hostnameFailures: [], changes: new Map(), warnings: [],
    filtered: 0, duplicates: 0, hostnameFiltered: 0, hostnameEmpty: false,
    ignoredRegex: false, rewriteRequired: false}
  //预处理，分流/重写等处理完成
  if (type0 == "Subs") {
    //$notify("subs","",content0+Pudp0+Ptfo0+Pcert0+PTls13)
    total = Subs2QX(content0, Pudp0, Ptfo0, Pcert0, PTls13, preparedNodeSources);
  } else if (type0 == "QuanX" || type0 == "Clash" || type0 == "Surge") {
    var normalizedSources = []
    var normalized = isQuanX(content0, preparedNodeSources, normalizedSources)
    total = Subs2QX(normalized.join("\n"), Pudp0, Ptfo0, Pcert0, PTls13, normalizedSources, true);
  } else if (type0 == "sgmodule" || type0 == "rewrite") {
    flag = 2
    ruleReport.surgeBodyRows = new Set()
    total = Rewrite_Filter(isQuanXRewrite(content0.split("\n"), ruleReport), Pin0, Pout0, ruleReport)
    if (Preplace.length) {
      var before = total.length
      total = CarryRuleChanges(total, ReplaceReg(total, Preplace), ruleReport).filter(Boolean)
      ruleReport.surgeBodyRows = new Set(ReplaceReg([...ruleReport.surgeBodyRows], Preplace))
      ruleReport.filtered += before - total.length
    }
    total = FilterTailPolicies(total, ruleReport)
    var unique = []
    var seen = new Set()
    for (var row of total) {
      // Surge 正文替换按顺序执行，重复条目仍可能改变上一步的结果。
      if (ruleReport.surgeBodyRows.has(row) || !seen.has(row)) unique.push(row)
      seen.add(row)
    }
    ruleReport.duplicates = total.length - unique.length
    if (Pcdn) unique = CarryRuleChanges(unique, CDN(unique), ruleReport)
    ruleReport.warnings = RetainedRuleChanges(unique, ruleReport)
    if (preserveDisabled && (disabledWithoutOutput || ruleReport.noDisabledForm) &&
        !unique.some(row => !/^hostname\s*=/i.test(RuleNoteBody(row)))) {
      return FailResource("没有可保留的重写，带条件的规则无法直接禁用。请至少保留一条重写。")
    }
    total = unique.join("\n")
  } else if (type0 == "Rule") {
    flag = 3
    var sourceRows = routingRules ? V2rayNRuleRows(routingRules, ruleReport) :
      clashRouting ? ClashRoutingRows(clashRouting, ruleReport) : hostsRows || FilterResourceRows(content0, ruleReport)
    if (!clashRouting && (tailBuiltin || tailPolicies.size)) sourceRows = sourceRows.map(row => TailRuleSet(row, ruleReport) ? null : row)
    if (!clashRouting && !routingRules && (typec == "filter-shadowrocket" ||
        /(?:^|\n)\s*(?:\{#.*?#\}\s*)?rule-set\s*,/i.test(content0))) {
      sourceRows = ShadowrocketRuleSets(sourceRows, ruleReport)
    }
    total = Rule_Handle(sourceRows, Pout0, Pin0, ruleReport)
    if (Preg || Pregout) {
      var active = total.filter(row => !RuleNoteBody(row).startsWith("-")).length
      total = FilterRuleRegex(total)
      ruleReport.filtered += active - total.filter(row => !RuleNoteBody(row).startsWith("-")).length
    }
    if (Preplace.length) {
      var before = total.length
      total = CarryRuleChanges(total, ReplaceReg(total, Preplace), ruleReport).filter(Boolean)
      ruleReport.filtered += before - total.length
    }
    if (Ppolicyset.length) total = CarryRuleChanges(total, policy_sets(total, Ppolicyset), ruleReport).filter(Boolean)
    total = FilterTailPolicies(total, ruleReport)
    var unique = Array.from(new Set(total))
    ruleReport.warnings = RetainedRuleChanges(unique, ruleReport)
    ruleReport.duplicates = total.length - unique.length
    total = unique.join("\n")
  } else if (type0 == "sub-http") {
    var name = rocketLink ? getValue(() => {
      var options = NodeQuery(rocketLink[2], false)
      var title = (options.remark || decodeURIComponent(rocketLink[3] || "")).trim()
      return ValidPolicy(title) && !/["'\\<>]/.test(title) ? title : ""
    }, "") : ""
    if (OfferRelayPair(subscriptionURL, name)) return ""
    var action = ResourceAddAction(subscriptionURL, Field.server, name || "扫码订阅-" + Date.now())
    NotifyResource("ℹ️ 疑似节点订阅链接", [
      action ? "点按通知，在节点资源添加页确认订阅地址。" : "请复制订阅地址并手动添加到节点资源。"
    ], "", action)
    return ""
  } else if (type0 == "unknown") {
    if (typeQ == "rewrite" && content0.split("\n").every(IsRuleMetadata)) {
      NotifyRuleResult("重写", [], ruleReport, true)
      return ""
    }
    if (hasTailscale && nodeTarget) return TailscaleSetup()
    return FailInput(nodeTarget ? "无法识别节点内容" : "无法识别资源内容",
      "请核对资源地址、返回格式和解析参数。", body)
  }

  if (flag == 1) {
    var keptSources = nodeOutputSources.length ? [] : undefined
    var nodes = isQuanX(total.join("\n"), keptSources ? nodeOutputSources : undefined, keptSources)
    function filterNodes(predicate) {
      if (!keptSources) return nodes.filter(predicate)
      var nextSources = []
      var nextNodes = nodes.filter((node, index) => {
        if (!predicate(node, index)) return false
        nextSources.push(keptSources[index])
        return true
      })
      keptSources = nextSources
      return nextNodes
    }
    var converted = nodes.length
    if (hasTailscale && !converted && !PNS && !nodeIssues.length && !clashProviderEntries.size &&
        !loonRemote?.count && !loonRemote?.skipped) return TailscaleSetup()
    var infoOnly = (autoRetryEligible || inRetry && remoteResource && version >= 921) &&
      converted && !hasTailscale && !clashProviderEntries.size && !loonRemote?.count &&
      !loonRemote?.skipped && nodes.every(IsSubscriptionInfoNode)
    if (infoOnly && RequestNodeUARetry(body)) return ""
    // 只处理最终响应，在筛选、改名之前读取。手填和结构化来源优先。
    if (typeQ == "server" && !PRelay) CompleteFlow(nodes)
    else if (Pinfo && !nodeFlow) nodeFlow = FlowCheck(nodes)
    if (!hasTailscale && !converted && !PNS && !nodeCounts.emptyList && !clashProviderEntries.size && !loonRemote?.count &&
        RequestNodeUARetry(body)) return ""
    var region = resourceParams.get("node-region"), protocol = resourceParams.get("node-protocol");
    if (region && !/^[A-Z]{2}$/.test(region)) region = "";
    if (protocol && !/^(ss|ssr|trojan|vmess|vless|hy2|anytls|http|https|socks5|mieru)$/.test(protocol)) protocol = "";
    if (nodes.length && (Pin0 || Pout0 || Preg || Pregout || region || protocol)) {
      var labels = protocol && sourceTools.protocolNames();
      var includeName = CompileNodeKeywords(Pin0)
      var excludeName = CompileNodeKeywords(Pout0)
      nodes = filterNodes(node => {
        if (protocol) {
          var kind = node.split("=",1)[0].trim().toLowerCase()
          if (kind == "shadowsocks" && /,\s*ssr-protocol\s*=/i.test(node)) kind = "ssr"
          if (kind == "http" && /,\s*over-tls\s*=\s*true/i.test(node)) kind = "https"
          if (labels[kind]?.toLowerCase() !== protocol) return false
        }
        if (includeName || excludeName || region) {
          var tag = NodeTagParts(node)[1]
          if (region && sourceTools.regionCode(sourceTools.regionFlag(tag)) !== region) return false
          var name = tag.toUpperCase()
          if (includeName && !includeName(name) || excludeName && excludeName(name)) return false
        }
        return (!Preg || Preg.test(node)) && (!Pregout || !Pregout.test(node))
      })
    }
    if (nodes.length && Psfilter) {
      var scriptMask = FilterScript(nodes, Psfilter)
      if (scriptMask) nodes = filterNodes((_, index) => scriptMask[index])
    }
    // 保留节点订阅中的提示行，但不给提示地址生成中转规则。筛空和纯提示分开处理。
    if (PRelay && nodes.length) {
      nodes = filterNodes(node => !IsSubscriptionInfoNode(node))
      if (!nodes.length) return FailInput("仅有订阅提示，未生成中转规则", "请检查订阅内容或节点筛选条件。")
    }
    nodeCounts.filtered = converted - nodes.length
    var adjustmentGroups = new Map()
    var relayRules = []

    if (nodes.length) {
      if (Prrname) nodes = nodes.map(CompileRename(Prrname))
      if (Pregdel) {
        var remove = Pregdel
        nodes = nodes.map(row => {
          var [head, name] = NodeTagParts(row)
          return head + name.replace(remove, "")
        })
      }
      if (Psrename) nodes = RenameScript(nodes, Psrename)
      if (Preplace.length) {
        nodes = ReplaceReg(nodes, Preplace)
        nodes = filterNodes(node => {
          if (node.trim()) return NodeTagStart(node) >= 0
          nodeCounts.filtered++
          return false
        })
      }
      if (Prname) nodes = nodes.map(CompileRename(Prname))
      if (Pemoji) {
        if (keptSources) nodes = filterNodes(node => node.includes("tag="))
        nodes = emoji_handle(nodes, Pemoji)
      }
      if (Psuffix == 1 || Psuffix == -1) nodes = nodes.map(Psuffix == 1 ? type_suffix : type_prefix)
      nodes = nodes.map(row => tag_handle(emoji_prefix_handle(type_handle(row))))
      var finalized = FinalizeNodes(nodes, keptSources, adjustmentGroups)
      nodes = finalized.nodes
      relayRules = finalized.rules
      if (PUOT == 1) nodes = nodes.map(UOT)
    }

    var nodeContent = !PRelay || Pcnt ? nodes.join("\n") : ""
    var output = PRelay ? relayRules.join("\n") : nodes.length ? Base64.encode(nodeContent) : ""
    var allFiltered = converted > 0 && nodeCounts.filtered == converted
    var failure = ""
    if (!output && !allFiltered) {
      if (PNS) failure = "未能导入节点，共跳过 " + PNS + " 条。请查看解析通知。"
      else if (!nodeCounts.emptyList || !(clashProviderEntries.size || loonRemote?.count)) {
        if (type0 == "Clash" && (clashProviderEntries.size || nodeIssues.length)) {
          failure = "Clash 资源没有可直接导入的节点。请查看解析通知。"
        } else if (type0 != "Clash" && typec != "server-sip008") {
          failure = "资源中没有可导入的节点。"
        }
      }
    }
    NotifyNodeResult(PRelay ? relayRules.length : nodes.length, {failed: !!failure, filteredOut: allFiltered,
      nodeContent, infoOnly: infoOnly && inRetry, adjustments: [...adjustmentGroups.values()]})
    return failure ? FailResource(failure) : output
  }
  // 说明先随规则完成转换和筛选，输出到不支持说明的客户端时才降级。
  var rows = total.split("\n").map(RuleNoteOutput)
  var empty = !rows.some(row => row.trim())
  var emptyList = empty && (routingRules || clashRouting ? !ruleReport.failures.length && !ruleReport.filtered :
    content0.split("\n").every(IsRuleMetadata))
  if (empty && ruleReport.ignoredRegex && !ruleReport.failures.length && !ruleReport.hostnameFailures.length &&
      !ruleReport.filtered && !ruleReport.hostnameFiltered) {
    return ruleReport.rewriteRequired ? FailResource("拒绝正则请通过重写资源导入。") : ""
  }
  if (empty && ruleReport.tailSkipped && ruleReport.tailSkipped == ruleReport.failures.length &&
      !ruleReport.filtered && !ruleReport.hostnameFailures.length && !ruleReport.hostnameFiltered && !loonRemote?.count && !ruleReport.ruleSets?.length) {
    if (Pntf0 != 0 || Pcnt) NotifyRuleResult(flag == 2 ? "重写" : "分流", rows, ruleReport, false)
    return FailResource("未导入规则。Tailscale 无法作为分流策略，请指定可用策略。")
  }
  NotifyRuleResult(flag == 2 ? "重写" : "分流", rows, ruleReport, emptyList)
  if (empty && !ruleReport.filtered && !ruleReport.hostnameFiltered) {
    if (ruleReport.failures.length) {
      if (rulePolicyError) return FailResource("资源参数无效。" + rulePolicyError)
      return FailResource("未能导入规则，共跳过 " + ruleReport.failures.length + " 条。请查看解析通知。")
    }
    if (ruleReport.hostnameFailures.length) return FailResource("未能导入主机名。请查看解析通知。")
    if (!emptyList && !loonRemote?.count && !ruleReport.ruleSets?.length) return FailResource("资源中没有可导入的规则。")
  }
  return rows.join("\n")
}

function NotifyResource(title, details, counts = "", action, listing = "") {
  var name = typeof subtag == "string" ? subtag : ""
  if (/tskey-/i.test(name) || hasTailscale && /auth[-_]?key["']?\s*[:=]/i.test(name)) name = ""
  // 部分客户端以原始 URL 充当资源名。只显示便于识别的短名称。
  if (/(?:[a-z][\w+.-]*(?::\/\/|%3a%2f%2f)|(?:password|token|secret|uuid|auth|key)\s*(?:=|%3d))/i.test(name) || name == link0) name = ""
  name = name.replace(/[\x00-\x1f\x7f\u0085\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, " ").trim()
  name = Array.from(name).slice(0, 40).join("") || "资源"
  var body = details.slice(0, noticeDetailLimit).map((detail, index) => noticeDetailNumbers[index] + " " + detail).join("\n")
  if (remoteResource && version >= 921 && inRetry && /^(?:❌|⚠️) /.test(title) && !title.startsWith("⚠️ 筛选后无")) {
    body += (body ? "\n" : "") + (currentUA === UA_Retry ? "已使用 Shadowrocket 的 UA 重试。" : "已使用替换后的 UA 重试。")
  }
  if (listing) body = body ? body + "\n\n" + listing : listing
  var subtitle = counts ? name + noticeSeparator + counts : name
  // 其他失败条目仍保留原样，注册密钥不进入通知或锁屏。
  if (/tskey-|tailscale/i.test(body) || hasTailscale) {
    body = body.replace(/tskey-[\w-]+/gi, "[已隐藏]").replace(
      /(\bauth[-_]?key["']?\s*[:=]\s*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^,\s&}]+)/gi, "$1[已隐藏]")
  }
  if (action) $notify(title, subtitle, body, action)
  else $notify(title, subtitle, body)
}

function ShouldNotifyResult(hasResult, skipped, critical, showDetails) {
  return !hasResult || critical || showDetails || Pntf0 == 1 || (Pntf0 != 0 && skipped > 0)
}

function NoticeOmittedLine(label) {
  var digits = label.replace(/\D/g, "").length
  var han = label.length - digits
  // iPhone 17 Pro 通知详情实测正文约 45.6 列，分隔线占用最多 44 列。
  var labelColumns = han * 1.68 + digits
  var dashCount = Math.max(1, Math.floor((44 - labelColumns) / 2))
  var dashes = "-".repeat(dashCount)
  var lineColumns = labelColumns + 2 * dashCount
  var indent = Math.max(0, Math.round((45.6 - lineColumns) / 2))
  return "\u00A0".repeat(indent) + dashes + label + dashes
}

function NoticeFailureDetails(groups, skipped, limit) {
  var visible = groups.slice().sort((a, b) => Number(!!b.critical) - Number(!!a.critical)).slice(0, limit)
  var exampleNumber = 0
  var details = []
  for (var group of visible) {
    var heading = group.label ? group.label + " ×" + group.count + noticeSeparator + group.reason :
      group.reason + noticeSeparator + group.count + " 条"
    var samples = group.samples.map(raw => patn[1][++exampleNumber] + " " + raw)
    var lines = [heading, ...samples]
    var unshown = group.count - samples.length
    if (unshown > 0) lines.push(NoticeOmittedLine(unshown + "条未展开"))
    details.push(lines.join("\n"))
    skipped -= group.count
  }
  if (details.length && skipped > 0) {
    details[details.length - 1] += "\n" + NoticeOmittedLine("其他原因" + skipped + "条未展开")
  }
  return details
}

function NotifyNodeResult(kept, {failed = false, filteredOut = false, nextStep = "", nodeContent = "",
    adjustments = [], infoOnly = false, relay = !!PRelay} = {}) {
  var reasons = Array.from(nodeSkipped.values())
  // 只在已有可用结果时静默协议跳过。保留实际跳过总数，避免这类详情占用其他错误的显示位置。
  if (Pntf0 === 0 && !Pcnt && kept > 0 && !failed && !infoOnly && reasons.length) {
    reasons = reasons.filter(item => item.reason !== unsupportedProtocolMessage && item.reason !== unsupportedLoonProtocolMessage)
  }
  var showSummary = Pntf0 == 1
  var showDetails = showSummary || Pcnt
  if (!showDetails) adjustments = []
  var issues = kept && !showDetails ? nodeIssues.filter(issue => issue !== githubRawHint) : nodeIssues
  var adjusted = adjustments.reduce((sum, group) => sum + group.count, 0)
  var hostAdjusted = adjustments.reduce((sum, group) => sum + (group.label == "VLESS" ? group.count : 0), 0)
  var providerCount = clashProviderEntries.size
  var action = providerCount && !(version && version < 670) ?
    AddResourceURL({server_remote: [...clashProviderEntries.values()]}) : LoonRemoteAction()
  var critical = reasons.some(item => item.critical) || issues.length > 0 || providerCount > 0 ||
    !!(loonRemote?.count || loonRemote?.skipped)
  var showNodes = Pcnt && nodeContent != ""
  var emptyList = nodeCounts.emptyList && !PNS && !critical && !failed
  var hasResult = !failed && (kept > 0 || emptyList || filteredOut)
  if (!ShouldNotifyResult(hasResult, PNS, critical || (infoOnly && kept && Pntf0 != 0), showNodes || !!nodeFlow || (Pcnt && filteredOut))) return

  var title
  if (kept) {
    if (infoOnly) title = "⚠️ 未生成可用节点"
    else if (relay) title = PNS ? "⚠️ 已生成 " + kept + " 条中转规则" : "✅ 中转规则已生成"
    else title = PNS ? "⚠️ 已导入 " + kept + " 条节点" : "✅ 节点导入成功"
  } else if (filteredOut) {
    title = (PNS ? "⚠️ " : "ℹ️ ") + (relay ? "筛选后无中转规则" : "筛选后无节点")
  } else if (emptyList) {
    title = relay ? "ℹ️ 节点列表为空，未生成中转规则" : "ℹ️ 节点列表为空"
  } else if (!failed && (providerCount || loonRemote?.count)) {
    title = relay ? "ℹ️ 暂未生成中转规则" : "ℹ️ 暂无节点导入"
  } else {
    title = relay ? "❌ 中转规则生成失败" : "❌ 节点导入失败"
  }
  var counts = []
  if (infoOnly && kept) counts.push("仅识别到 " + kept + " 条订阅提示")
  else if (!kept || !PNS) counts.push((relay ? "已生成 " : "已导入 ") + kept + " 条")
  if (PNS) counts.push(relay ? "跳过 " + PNS + " 个节点" : "未导入 " + PNS + " 条")
  if (nodeCounts.filtered) counts.push("筛除 " + nodeCounts.filtered + " 条")
  if (nodeCounts.duplicates) counts.push("去重 " + nodeCounts.duplicates + " 条")
  if (nodeCounts.relayDuplicates) counts.push("合并重复地址 " + nodeCounts.relayDuplicates + " 条")
  if (adjusted > hostAdjusted) counts.push("校验调整 " + (adjusted - hostAdjusted) + " 条")
  if (hostAdjusted) counts.push("连接调整 " + hostAdjusted + " 条")

  var details = []
  if (infoOnly && kept) details.push("未识别到实际线路，已保留订阅提示。")
  if (nextStep) details.push(nextStep)
  else if (filteredOut) details.push("请检查节点筛选参数。")
  else if (!kept && !emptyList && !PNS && !providerCount && !issues.length && !loonRemote?.count && !loonRemote?.skipped) {
    details.push("请检查订阅是否包含可转换的节点。")
  }

  if (providerCount) details.push(["发现 " + providerCount + " 个 Clash HTTP 子订阅。",
    action ? "点按通知，在节点资源中确认添加。" : "请从源配置复制子订阅地址，添加为节点资源。"].join(""))
  details.push(...LoonRemoteDetails(action))

  var limit = noticeDetailLimit - Number(!!nodeFlow)
  var detailCount = reasons.reduce((sum, item) => sum + item.count, adjusted)
  details.push(...NoticeFailureDetails(reasons.concat(adjustments), detailCount, limit - details.length))
  details.push(...issues.slice(0, limit - details.length))
  if (showSummary) {
    if (nodeCounts.unnamed) details.push("补全 " + nodeCounts.unnamed + " 个空节点名。")
    if (nodeCounts.renamed) details.push("为 " + nodeCounts.renamed + " 个重名节点添加编号。")
  }
  if (Pntf0 != 0 && (Pdbg || typeU == "X")) {
    var formats = {Subs: "节点列表", QuanX: "QuanX", Clash: outboundFormat || "Clash", Surge: "Surge"}
    if (formats[type0]) details.push("识别格式" + noticeSeparator +
      (typec == "server-loon" ? "Loon" : typec == "server-shadowrocket" ? "Shadowrocket" : formats[type0]))
  }
  details = details.slice(0, limit)
  if (nodeFlow) details.push(nodeFlow)
  var keptNodes = showNodes ? (relay ? "落地节点明细\n" : PNS ? "保留节点\n" : "") + nodeContent : ""
  NotifyResource(title, details, counts.join(noticeSeparator), action, keptNodes)
}

// 响应头信息只读取数值和日期，缺失或无效字段不影响节点解析。
function SubFlow() {
  function fields(source) {
    var data = Object.create(null)
    if (typeof source != "string") return data
    for (var part of source.replace(/^\s*subscription-userinfo\s*:\s*/i, "").split(/[;,]/)) {
      var field = /^\s*(upload|download|total|expire)\s*=\s*(.*?)\s*$/i.exec(part)
      if (!field) continue
      var key = field[1].toLowerCase()
      var value = /^\d+$/.test(field[2]) ? Number(field[2]) : NaN
      data[key] = Number.isSafeInteger(value) && (!(key in data) || data[key] == value) ? value : NaN
    }
    return data
  }
  var values = fields(subinfo)
  var fallback = fields(responseHeaders["subscription-userinfo"])
  for (var key of ["upload", "download", "total", "expire"]) {
    if (!Number.isFinite(values[key]) || key == "total" && values[key] === 0 ||
        key == "expire" && !Number.isFinite(new Date(values[key] * 1000).getTime())) {
      if (Number.isFinite(fallback[key])) values[key] = fallback[key]
    }
  }
  var used = (values.upload === undefined ? 0 : values.upload) + values.download
  var expires = Number.isFinite(new Date(values.expire * 1000).getTime()) ? values.expire : undefined
  headerInfo = FlowInfo(values.total > 0 ? used : undefined, undefined, values.total, expires)
  return FlowSummary(values.total, used, expires)
}

function FlowSummary(total, used, expires, details = []) {
  if (Number.isFinite(total) && Number.isFinite(used) && total > 0 && used >= 0) {
    var gb = 1024 ** 3
    details.push("已用 " + (used / gb).toFixed(2) + " / " + (total / gb).toFixed(2) + " GB")
    details.push("剩余 " + (Math.max(0, total - used) / gb).toFixed(2) + " GB")
  }
  if (expires > 0) {
    var date = new Date(expires * 1000)
    if (Number.isFinite(date.getTime())) {
      var day = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(value => String(value).padStart(2, "0")).join("-")
      details.push(day + " 到期")
    }
  }
  return details.length ? ["流量"].concat(details).join(noticeSeparator) : ""
}

// 从流量信息节点的名称中仅提取可识别的容量和日期。
function NodeFlowInfo(nodes) {
  var flow = sourceTools.flow()
  for (var row of nodes) {
    if (!/流量|剩[余餘]|[到过過]期|有效期|traffic|bandwidth|data|expir/i.test(row)) continue
    flow.read(NodeTagParts(row)[1])
  }
  var values = flow.result()
  return values && FlowInfo(values.used, values.remaining, values.total, values.expiry)
}

// 同一组容量不跨来源拼接，日期独立补齐。只有响应头时保留原生显示。
function CompleteFlow(nodes) {
  var chosen = Object.assign({}, payloadInfo, headerInfo, manualInfo)
  var missingBytes = chosen.bytes_used === undefined && chosen.bytes_remaining === undefined
  var reported = missingBytes || !chosen.expire_date ? NodeFlowInfo(nodes) : undefined
  if (reported) {
    if (missingBytes) Object.assign(chosen, reported, headerInfo, manualInfo)
    else if (!chosen.expire_date && reported.expire_date) chosen.expire_date = reported.expire_date
  }
  // 只手填总量时优先保留已用量，其次取有效剩余量。两者都缺失才沿用旧版已用 0 的约定。
  if (manualInfo.expire_date && flowTotal !== undefined && flowUsed === undefined) {
    var consumed = chosen.bytes_used
    if (consumed === undefined && chosen.bytes_remaining <= flowTotal) consumed = flowTotal - chosen.bytes_remaining
    Object.assign(chosen, FlowInfo(consumed ?? 0, undefined, flowTotal))
  }
  var supplement = Object.keys(manualInfo).length || Object.keys(chosen).some(k => chosen[k] !== headerInfo[k])
  if (!supplement && headerFlow) return
  Finfo = chosen
  if (Pinfo && (reported !== null || Object.keys(chosen).length)) nodeFlow = FlowCheck(nodes)
}

function FlowCheck(nodes) {
  var used = Finfo.bytes_used, left = Finfo.bytes_remaining
  if (used !== undefined || left !== undefined || Finfo.expire_date) {
    if (used + left > 0) return FlowSummary(used + left, used, Finfo.expire_date)
    if (payloadInfo.bytes_used !== undefined && used !== undefined && (left === undefined || left === 0 && !used)) {
      var summary = ["已用 " + (used / 1024 ** 3).toFixed(2) + " GB"]
      if (left === 0) summary.push("剩余 0.00 GB")
      return FlowSummary(undefined, undefined, Finfo.expire_date, summary)
    }
    var amounts = []
    function size(bytes) {
      var unit = 0
      while (bytes >= 1024 && unit < 4) { bytes /= 1024; unit++ }
      return Number(bytes.toFixed(3)) + " " + ["B","KB","MB","GB","TB"][unit]
    }
    if (used !== undefined) amounts.push("已用 " + size(used))
    if (left !== undefined) amounts.push("剩余 " + size(left))
    return FlowSummary(undefined, undefined, Finfo.expire_date, amounts)
  }
  var remaining = "", expires = ""
  for (var node of nodes) {
    var tag = node.match(/,\s*tag=(.*)$/)
    if (!tag) continue
    var capacity = /剩余流量\s*[:：]?\s*(\d+(?:\.\d+)?)\s*([KMGT]i?B|B)\b/i.exec(tag[1])
    var date = /(?:到期时间|过期时间|有效期至)\s*[:：]?\s*(\d{4}-\d{2}-\d{2})(?!\d)/.exec(tag[1])
    if (capacity && Number.isFinite(Number(capacity[1]))) remaining = "剩余 " + Number(capacity[1]) + " " + capacity[2].toUpperCase()
    if (date && Number.isFinite(FlowExpiry(date[1]))) expires = date[1] + " 到期"
  }
  return remaining || expires ? ["流量", remaining, expires].filter(Boolean).join(noticeSeparator) : ""
}

// 行首说明仅作为元数据保留；不跨行、不扫描正文，转换失败时不留下孤立说明。
function RuleNoteSplit(row) {
  if (row.indexOf("{#") < 0) return {note:"",body:row};
  var match = row.match(/^([ \t]*\{#[^\r\n]*?#\}[ \t]*)([^\r\n]*)\r?$/);
  return match ? { note: match[1], body: match[2] } : { note: "", body: row };
}

function RuleNoteBody(row) {
  if (row.indexOf("{#") < 0) return row;
  return RuleNoteSplit(row).body;
}

function RuleNoteJoin(note, body) {
  return body && body.trim() && body.trim() != "-" ? note + body : "";
}

function RuleNoteMap(row, transform) {
  var parts = RuleNoteSplit(row);
  return RuleNoteJoin(parts.note, transform(parts.body));
}

function CarryRuleChanges(before, after, report) {
  if (!report.changes.size) return after
  var changes = new Map()
  before.forEach(function (row, index) {
    var change = report.changes.get(row)
    if (change && after[index]) changes.set(after[index], change)
  })
  report.changes = changes
  return after
}

function RetainedRuleChanges(rows, report) {
  if (!report.changes.size) return []
  return [...new Set(rows)].filter(row => !/^-|^\S+\s+-\s+/.test(RuleNoteBody(row).trim()))
    .map(row => report.changes.get(row)).filter(Boolean)
}

function RuleNoteOutput(row) {
  if (row.indexOf("{#") < 0) return row;
  var parts = RuleNoteSplit(row);
  if (parts.note) { return RuleNoteJoin(version >= 950 ? parts.note : "", parts.body) }
  return /^[ \t]*\{#/.test(row) ? "" : row; // 未闭合说明也不能经未知类型回退输出。
}

function IsRuleMetadata(row) {
  var body = RuleNoteBody(row).trim()
  return !body || /^(?:#|;|\/\/|\{#)/.test(body) ||
    /^\[[a-z][a-z0-9_ -]*\]$/i.test(body) || /^payload:\s*(?:\[\s*\])?$/i.test(body)
}

//判断订阅类型
// 扫码可能传入订阅 URL；仅识别单个、具有订阅特征的链接，不请求其内容。
function SubscriptionURL(content) {
    if (!/^(server|uri|unsupported)$/i.test(typeQ)) { return "" }
    var url = content.trim()
    var wrapped = /^subs?:\/\//i.test(url)
    if (wrapped) {
      var encoded = url.replace(/^subs?:\/\//i, "").split("#")[0]
      if (!/^[a-z0-9+/_-]+={0,2}$/i.test(encoded)) { return "" }
      url = Base64.decode(encoded.replace(/-/g, "+").replace(/_/g, "/")).trim()
    }
    if (/[\s\x00-\x1f\x7f<>"\\]/.test(url)) { return "" }
    var parts = /^https?:\/\/([^/?#]+)(\/[^?#]*)?(\?[^#]*)?(#.*)?$/i.exec(url)
    if (!parts) { return "" }
    // user:pass@host 和 Base64 主机段属于 HTTP(S) 节点 URI，不能改成订阅。
    if (!/^(?:[a-z0-9-]+(?:\.[a-z0-9-]+)+|\[[a-f0-9:.]+\])(?::\d{1,5})?$/i.test(parts[1])) { return "" }
    var path = parts[2] || "", query = parts[3] || ""
    var subscriptionPath = /(?:^|\/)(?:sub|subscribe|subscription|link)(?:[/.]|$)/i.test(path)
    var resourceFile = /\.(?:txt|list|yaml|yml|conf|json|snippet)$/i.test(path)
    var tokenPath = path.split("/").some(function (part) { return /^[a-z0-9_-]{16,}$/i.test(part) && /[a-z]/i.test(part) && /\d/.test(part) })
    var subscriptionQuery = /[?&](?:token|access_token|subscription|subscribe|sub|target)=[^&#]+/i.test(query) || /[?&](?:type|flag|format)=(?:quanx|quantumultx?|clash|surge|v2ray|sing-?box)(?:&|$)/i.test(query)
    // 非标准短路径也允许手动配对，避免把带 #relay=... 标签的 HTTP 代理当成订阅。
    var relayLink = /^uri$/i.test($resource.type) && /(?:^#|&)relay=/.test(parts[4] || "") && !HttpProxyParts(url)
    return wrapped || subscriptionPath || resourceFile || tokenPath || subscriptionQuery || relayLink ? url : ""
}

// HTTP(S) 的认证段、地址段或整个 user:pass@host:port 均可能使用 Base64。
function HttpProxyParts(content) {
  var url = /^(https?):\/\/([^?#\s]+)(?:\?[^#\s]*)?(?:#([^\r\n]*))?$/i.exec(content.trim())
  if (!url) return null
  var authority = url[2].replace(/\/$/, "")
  var encoded = /^[a-z0-9+/_-]+={0,2}$/i
  function unpack(value) {
    var token = getValue(() => decodeURIComponent(value), value)
    return encoded.test(token) ? Base64.decode(token, true) : null
  }
  var packed = !authority.includes("@") && !authority.includes(":") ? unpack(authority) : null
  if (packed != null) authority = packed
  var at = authority.lastIndexOf("@")
  var endpoint = authority.slice(at + 1)
  var user = "", secret = ""
  if (at >= 0) {
    var credentials = authority.slice(0, at)
    var decoded = packed == null && !credentials.includes(":") ? unpack(credentials) : null
    if (decoded != null) credentials = decoded
    var separator = credentials.indexOf(":")
    if (separator < 1) return null
    user = credentials.slice(0, separator)
    secret = credentials.slice(separator + 1)
    if (packed == null && decoded == null) {
      if (credentials.includes("/")) return null
      user = getValue(() => decodeURIComponent(user), user)
      secret = getValue(() => decodeURIComponent(secret), secret)
    }
    if (!LegacyNodeValue(user) || secret && !LegacyNodeValue(secret)) return null
  }
  var address = /^(\[[a-f0-9:.]+\]|[^:/@\s]+)(?::(\d{1,5}))?$/i.exec(endpoint)
  if (!address || !address[2] && !user) return null
  var tls = url[1].toLowerCase() == "https"
  try {
    endpoint = NodeHost(address[1]) + ":" + NodePort(address[2] || (tls ? 443 : 80))
  } catch (err) { return null }
  return {endpoint, user, secret, tls, tag: url[3]}
}

function Type_Check(subs) {
    // 判型使用正文副本；content0 保留原始说明供逐条转换。
    if (typeQ != "server" && typeQ != "uri" && subs.indexOf("{#") != -1) { subs = subs.split("\n").map(RuleNoteBody).join("\n") }
    var type = "unknown"
    var RuleK = ["host,", "-suffix,", "domain,", "domain-regex,", "-keyword,", "ip-cidr,", "ip-cidr6,",  "geoip,", "user-agent,", "ip6-cidr,", "ip-asn", "and,", "or,", "not,"];
    var DomainK = ["domain-set,"]
    var QuanXK = ["shadowsocks=", "trojan=", "vmess=", "http=", "socks5=", "vless=","anytls=","wireguard=","tuic="];
    var SurgeK = ["=ss,", "=vmess,", "=trojan,", "=http,", "=custom,", "=https,", "=shadowsocks", "=shadowsocksr", "=socks5,", "=socks5-tls,","=anytls","=wireguard,","=tuic,"];
    var flowClash = /^\s*\{/.test(subs) && /\b(?:proxies|proxy-providers|proxy-groups)\b/.test(subs) ? FlowMapKeys(subs.trimStart()) : undefined
    var clashDocument = flowClash ? flowClash.has("proxies") || flowClash.has("proxy-providers") :
      /^[ \t]*(?:proxy-providers|proxies|"(?:proxy-providers|proxies)"|'(?:proxy-providers|proxies)')[ \t]*:/m.test(subs)
    var stashGroupURLs = (flowClash ? flowClash.has("proxy-groups") :
      /^[ \t]*(?:proxy-groups|"proxy-groups"|'proxy-groups')[ \t]*:/m.test(subs)) &&
      /(?:^[ \t]*(?:-[ \t]+)?|[,{][ \t]*)(?:use-url|"use-url"|'use-url')[ \t]*:/m.test(subs)
    var RewriteK = [" url 302", " url 307", " url reject", " url script", " url req", " url res", " url echo", " url-and-header 302", " url-and-header 307", " url-and-header reject", " url-and-header script", " url-and-header req", " url-and-header res", " url-and-header echo", " url jsonjq", " url-and-header jsonjq"] // quantumult X 类型 rewrite
    var JsonJQK = [" response-body-json-jq ", " request-body-json-jq ", " response-body-json-del ", " response-body-json-replace ", " http-response-jq ", " http-request-jq "] // 需要转换成 QuanX jsonjq 的 rewrite
    // 新协议 URI 与旧节点共用订阅入口，逐条检查 build。
    var SubK2 = ["ss://", "vmess://", "ssr://", "trojan://", "ssd://", "\nhttps://", "\nhttp://","socks://","ssocks://","socks5://","socks5-tls://","vless://","anytls://","hysteria://","wireguard://","wg://","tuic://","hysteria2://","hy2://","mieru://","mierus://"];
    var ModuleK = ["[Script]", "[Rule]", "[URL Rewrite]", "[Body Rewrite]", "[Map Local]", "\nhttp-r", "script-path"]
    var QXProfile = ["[filter_local]","[filter_remote]","[server_local]","[server_remote]"]
    var html = "DOCTYPE html"
    var subi = subs.replace(/ /g, "")
    const RuleCheck = (item) => subi.toLowerCase().indexOf(item) != -1;
    const NodeCheck = (item) => subi.toLowerCase().indexOf(item.toLowerCase()) != -1;
    const NodeCheck2 = (item) => subi.toLowerCase().indexOf(item.toLowerCase()) != -1; //URI 类型
    const RewriteCheck = (item) => subs.indexOf(item) != -1 ; // quanx 重写判定
    const JsonJQCheck = (item) => (" " + subs.toLowerCase().replace(/\s+/g," ") + " ").indexOf(item) != -1;
    const ProfileCheck = (item) => subs.indexOf(item) != -1; //是否为quanx配置文件
    var subsn = subs.split("\n")
    function hasRewriteAction() {
      if ((moduleIssues || preserveDisabled) && /[ \t]-url[ \t]/i.test(subs)) return true
      if (typeQ == "rewrite" && (rewriteProfileSection.test(subs) ||
          subsn.some(row => /\bscript[-_]path\s*=/i.test(row) || NativeRewriteSpacing(row) != row || /^["']?\^?https?/i.test(row.trim()) && ShortReject(row)))) return true
      if (!RewriteK.some(RewriteCheck)) return false
      return !nodeTarget || subsn.some(row => !NodeNameHasRewriteToken(row) && RewriteK.some(token => row.includes(token)))
    }
    var rewriteRegex = typeQ == "rewrite" && subsn.some(row => ruleRegexLine.test(RuleAlias(row.trim())))
    // 支持混合分流的版本可直接接收独立规则片段，避免由文件扩展名决定转换结果。
    var mixedRules = typeQ == "rewrite" && Pmix && !typeU && subsn.some(row => IsMixedRule(RuleAlias(row.trim()))) &&
      subsn.every(row => IsRuleMetadata(row) || /^[a-z][\w-]*\s*,/i.test(row.trim()))
    var surgeResponseBody = (typeQ == "rewrite" || typeQ == "unsupported") &&
      (/^[ \t]*\[body rewrite\][ \t]*\r?$/im.test(subs) ||
        BeginsSurgeResponseBody(RuleNoteBody(subsn.find(row => !IsRuleMetadata(row)) || "").trim()))
    var loonSection = /^[ \t]*\[rewrite\][ \t]*\r?$/im.test(subs) ? "[rewrite]" : ""
    var loonRewrite = (typeQ == "rewrite" || typeQ == "unsupported") &&
      subsn.some(row => LoonRewriteKind(RuleNoteBody(row).trim(), loonSection))
    var standaloneFinal = /^(?:final|match)[ \t]*,[^,\r\n]+$/i.test(subs.trim())
    var allowNodeExtensions = ["server", "uri", "unsupported"].indexOf(String(typeQ).toLowerCase()) != -1
    if ((typeQ == "filter" || Pdst == "filter") && (!typeU || ["rule", "X", "clash"].includes(typeU))) {
      if ((clashRouting = ClashRoutingDocument(content0))) { typec = "filter-clash"; return "Rule" }
      if ((hostsRows = HostsBlockRows(content0))) { typec = "filter-hosts"; return "Rule" }
    }
    var extendedClash = allowNodeExtensions && !clashDocument && ExtendedClashSnippet(subs)
    var extendedLines = subsn.some(ExtendedNodeLine)
    var vmessRecords, outboundRecords
    var decodedSubscription
    var encodedPayload
    // 明确分段的本地配置只读取目标段。已由专用入口处理的远程资源、Loon 和小火箭保持原路径。
    if ((!typeU || ["X", "module", "nodes", "list", "rule"].includes(typeU)) &&
        /^(?:[ \t]*(?:(?:[#;]|\/\/)[^\r\n]*)?\r?\n)*[ \t]*\[[\w -]+\][ \t]*(?:\r?\n|$)/i.test(content0)) {
      var parts = content0.split(/^[ \t]*\[([\w -]+)\][ \t]*\r?$/m)
      var target = Pdst == "filter" || Pdst == "rewrite" ? Pdst : typeQ
      if (parts.length >= 5) {
        var selected = []
        for (var part = 1; part < parts.length; part += 2) {
          var section = parts[part].toLowerCase()
          if (target == "filter" && /^(rule|filter|filter_local)$/.test(section) ||
              target == "server" && /^(server_local|proxy)$/.test(section)) selected.push(parts[part + 1])
        }
        if (selected.some(value => value.trim())) {
          content0 = selected.join("\n")
          if (target == "server") {
            typec = "server"
            return "Subs"
          }
          var filterRows = content0.split("\n")
          typec = filterRows.some(IsShadowrocketRuleSet) && filterRows.every(row => IsRuleMetadata(row) || IsShadowrocketRuleSet(row)) ?
            "filter-shadowrocket" : "filter"
          return "Rule"
        }
        if (target == "rewrite" && rewriteProfileSection.test(subs)) {
          typec = "rewrite-surge-profile"
          return "sgmodule"
        }
      }
    }
    if (IsHTML(subs)) {
      type = "web";
    } else if (typeQ == "rewrite" && Pdst !== "filter" && (!typeU || typeU == "X" || typeU == "module") &&
        /^[ \t]*\[proxy\][ \t]*\r?$/im.test(subs) && rewriteProfileSection.test(subs)) {
      typec = "rewrite-surge-profile"
      type = "sgmodule"
    } else if ((outboundRecords = ReadOutboundJSON(subs))) {
      typec = "server-outbounds"
      if (!allowNodeExtensions) return "wrong-field"
      content0 = OutboundRows(outboundRecords)
      return "Clash"
    } else if ((vmessRecords = ReadVMessShareJSON(subs))) {
      typec = "server-v2rayn-json"
      type = allowNodeExtensions ? "Subs" : "wrong-field"
      if (type == "Subs") content0 = VMessShareRecords(vmessRecords)
    } else if (extendedClash || clashDocument || stashGroupURLs || typeU == "clash"){ // Clash / Stash 节点转换
      type = (extendedClash && allowNodeExtensions || typeQ == "unsupported" || typeQ =="server")? "Clash":"wrong-field";
      typec = "server"
      if (type == "Clash") {
        try { content0 = Clash2QX(extendedClash || subs, subs, preparedNodeSources, flowClash) }
        catch (err) {
          nodeIssues.push("无法读取 Clash 的 proxies 列表，请检查源配置。")
          throw err
        }
      }
    } else if ( (((ModuleK.some(RewriteCheck) || subsn.some(IsMapLocalInline) || rewriteRegex || mixedRules || loonRewrite || surgeResponseBody || Pdst === "rewrite") && (Pdst !== "filter") && subs.indexOf("[Proxy]") == -1) || typeU == "module") && typeU != "nodes" && typeU != "rule" && typeQ !="filter") { // 模块、插件与混合重写
      typec = mixedRules ? "rewrite-rules" : "rewrite"
      type = (typeQ == "unsupported" || typeQ =="rewrite")? "sgmodule" : "wrong-field"
    } else if ((/(?:^|\n)hostname\s*=/i.test(subi) || hasRewriteAction() || JsonJQK.some(JsonJQCheck) ||
        subsn.some(row => /^["']?\^?https?/i.test(row.trim()) && (ShadowrocketReject(row) || ShadowrocketRedirect(row)))) &&
        Pdst !== "filter" && subi.indexOf("securehostname") == -1 && !/module|nodes|rule/.test(typeU) &&
        !(RuleK.some(RuleCheck) && typeQ == "filter") && !(typeQ != "rewrite" && QXProfile.some(ProfileCheck))) {
      // 2022-07-20 remove constrain && !/\[(Proxy|filter_local)\]/.test(subs)
      typec = "rewrite"
      type = (typeQ == "unsupported" || typeQ =="rewrite")? "rewrite":"wrong-field" //Quantumult X 类型 rewrite/ Surge Script/
    } else if (typeQ == "filter" && (!typeU || typeU == "rule" || typeU == "X") &&
        subsn.some(IsShadowrocketRuleSet) && subsn.every(row => IsRuleMetadata(row) || IsShadowrocketRuleSet(row))) {
      typec = "filter-shadowrocket"
      type = "Rule"
    } else if ((((RuleK.some(RuleCheck) || standaloneFinal) && subs.indexOf(html) == -1) || (typeQ == "filter" && subsn.some(function (row) { return /^[a-z][\w-]*\s*,/i.test(row.trim()) })) || typeU == "rule" || Pdst === "filter") && typeU != "nodes" && !(allowNodeExtensions && extendedLines) && !(typeQ == "server" && (QuanXK.some(NodeCheck) || SurgeK.some(NodeCheck))) ) {
      // rule/filter类型
      // 2022-07-20 remove constrain && !/\[(Proxy|server_local)\]/.test(subs) adter html
      typec = "filter"
      type = (typeQ == "unsupported" || typeQ =="filter")? "Rule":"wrong-field";
    } else if (typeU == "domain-set" || typeU == "clash-domain") {
      typec = "filter-domain-set"
      type = (typeQ == "unsupported" || typeQ =="filter")? "Rule":"wrong-field";
    } else if (subsn.length >= 1 && SubK2.some(NodeCheck2) && !/\[(Proxy|filter_local)\]/.test(subs)) { //未b64加密的多行URI 组合订阅
      typec = "server-uri"
      type= (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri") ? "Subs":"wrong-field"
    } else if ((subi.indexOf("tag=") != -1 && QuanXK.some(NodeCheck) && !/\[(Proxy|filter_local)\]/.test(subs)) || typeU =="list") {
      typec = "server-quanx"
      type = (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri")? "Subs":"wrong-field" // QuanX list
    } else if (allowNodeExtensions && /tailscale/i.test(subs) && subsn.some(IsTailscaleProxy)) {
      typec = "server"
      return "Subs"
    } else if (subs.indexOf("[Proxy]") != -1 && typeU != "nodes") {
      typec= "server-surge"
      type = (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri")? "Surge":"wrong-field"; // Surge Profiles
      if (type == "Surge") content0 = Surge2QX(content0, preparedNodeSources).join("\n");
    } else if (extendedLines || subsn.some(row => IsLoonNode(row))) {
      typec = "server"
      type = allowNodeExtensions ? "Subs" : "wrong-field"
    } else if ((SurgeK.some(NodeCheck)  && !/\[(Proxy|filter_local)\]/.test(subs)) || typeU == "list") {
      typec="server-surge"
      type = (typeQ == "unsupported" || typeQ =="server" || typeQ =="uri")? "Subs":"wrong-field" // Surge proxy list
    } else if (subs.indexOf("[server_local]") != -1 && QuanXK.some(NodeCheck)) {
      //type = "QuanX"  // QuanX Profile
      typec="server-quanx"
      type = (typeQ == "unsupported" || typeQ =="server"|| typeQ =="uri")? "Subs":"wrong-field"
    } else if (/^\s*[\[{]/.test(subs) && /"server_port"\s*:|"servers"\s*:\s*\[/.test(subs)) {
      typec = "server-sip008"
      type = (typeQ == "unsupported" || typeQ == "server") ? "Subs" : "wrong-field"
      if (type == "Subs") content0 = SIP2QuanX(content0, preparedNodeSources)
    } else if ((encodedPayload = NodeSubscriptionPayload(subs)) &&
        (decodedSubscription = DecodeNodeSubscription(encodedPayload))) {
      if (decodedSubscription.outbounds) {
        typec = "server-outbounds"
        if (!allowNodeExtensions) return "wrong-field"
        content0 = OutboundRows(decodedSubscription.outbounds)
        return "Clash"
      }
      if (decodedSubscription.clash) {
        typec = "server"
        if (!allowNodeExtensions) return "wrong-field"
        content0 = Clash2QX(decodedSubscription.clash, decodedSubscription.raw, preparedNodeSources)
        return "Clash"
      }
      var jsonNodes = Array.isArray(decodedSubscription)
      typec = jsonNodes ? "server-v2rayn-json" : "server-b64"
      type = allowNodeExtensions ? "Subs" : "wrong-field"
      if (type == "Subs") {
        if (!jsonNodes) {
          var sections = ReadProxyProfileSections(decodedSubscription)
          if (sections) {
            if ((rocketProfile = ReadShadowrocketProfile(sections))) return SelectShadowrocketProfile()
            if ((loonProfile = ReadLoonProfile(decodedSubscription, sections))) return SelectLoonProfile()
          }
        }
        content0 = jsonNodes ? VMessShareRecords(decodedSubscription) : decodedSubscription
      }
    } else if (allowNodeExtensions && HttpProxyParts(subs)) {
      typec = "server-uri"
      type = "Subs"
    } else if (typeU == "nodes" && typeQ == "server") {
      type = "Subs"
    } else if (typeQ == "filter") {
      typec = subs.indexOf("payload:") == -1 ? "filter-list" : "Clash-Provider"
      type = "Rule"
    } else if (QXProfile.every(ProfileCheck)) {
      typec = "profile"
      type = "profile"  //默认配置类型
    } else if (/\.[cm]?js$/i.test(link0.split(/[?#]/)[0]) ||
        /\.[cm]?js$/i.test(responseURL.split(/[?#]/)[0]) || /\.[cm]?js$/i.test(ResponseFilename()) ||
        /^(?:application|text)\/(?:x-)?(?:java|ecma)script\b/i.test(responseHeaders["content-type"] || "")) {
      type = "JS-0"
    }
    return type
}

function NodeTagStart(row) {
  var offset = row.search(/,\s*tag=/)
  if (offset < 0) {
    NodeSkip(row.split("=")[0].trim(), "缺少节点名字段", false, {format: "QuanX 结果", raw: row})
  }
  return offset
}

function FinalizeNodes(content, sources, adjustments) {
  var entries = []
  var useIndex = para1.includes("node_index_prefix") || para1.includes("%24index")
  for (var rowIndex = 0; rowIndex < content.length; rowIndex++) {
    var row = content[rowIndex]
    var tagAt = NodeTagStart(row)
    if (tagAt < 0) continue
    var item = row.trimEnd()
    var nl = item.slice(tagAt + 1).trim()
    var name = nl.slice(nl.indexOf("=") + 1)
    var head = item.slice(0, -nl.length).trimStart()
    if (!name) {
      var extended = HY2LineKind(item) == "quanx" || MieruLineKind(item) == "quanx"
      var endpoint = item.split("=")[1].split(",")[0]
      var host = extended ? endpoint.replace(/:\d+$/, "") : endpoint.split(":")[0]
      name = (getnode_type(item, 3) + " | " + host).replace("shadowsocks", "ss")
      nodeCounts.unnamed++
    }
    entries.push({row, head, name, source: sources?.[rowIndex]})
  }
  if (Psort0 && Psort0 != "0") entries = QXSort(entries, Psort0, useIndex)

  var nodes = [], rules = []
  var relayKeys = PRelay ? new Set() : null
  var names = new Set()
  var nextSuffix = new Map()
  for (var entry of entries) {
    let {head, name} = entry
    var source = entry.source
    if (useIndex) {
      var replaceIndex = (_, style) => PatternN(String(nodes.length + 1), "", /^[0-8]$/.test(style) ? style : "0")
      name = name.replace(/node_index_prefix(\d?)/g, replaceIndex)
      head = head.replace(/node_index_prefix(\d?)/g, replaceIndex)
    }
    if (Pcap) name = Capitalize(name, Pcap)
    if (Pptn || Pnptn) name = PatternN(name, Pptn, Pnptn)
    var key = name.trim()
    var duplicate = names.has(key)
    var next
    if (duplicate) {
      if (Pdel == 1) {
        nodeCounts.duplicates++
        continue
      }
      var base = name
      next = nextSuffix.get(key) ?? 1
      do { name = base + NoReplace(next++) } while (names.has(name.trim()))
    }
    var finalRow = head + "tag=" + name
    if (PcheckU) finalRow = Add_URL(finalRow)
    if (PRelay) {
      var rule = NodeRelayRule(finalRow, PRelay)
      if (!rule) continue
      // 只合并规则。节点仍参与编号、重名处理及 cnt 明细。
      if (!relayKeys.has(rule.key)) {
        relayKeys.add(rule.key)
        rules.push(rule.text)
      }
    }
    if (duplicate) {
      nextSuffix.set(key, next)
      nodeCounts.renamed++
    }
    names.add(name.trim())
    nodes.push(finalRow)
    var adjustment = source?.tlsAdjustment
    if (adjustment) RecordNodeReason(adjustments, adjustment.protocol, adjustment.reason, false, source)
  }
  if (PRelay) nodeCounts.relayDuplicates = nodes.length - rules.length
  return {nodes, rules}
}

// 为节点添加 server-check-url参数
function Add_URL(cnt) {
  return cnt.replace(/,\s*server_check_url\s*=[^,]*/gi, "") + ", server_check_url=" + PcheckU
}

// 只写入独立字段。路径、密码及名称中可能出现相同文本。
function SetNodeField(row, key, value) {
  var pattern = new RegExp(",\\s*" + key + "\\s*=[^,]*", "i")
  var field = ", " + key + "=" + value
  if (pattern.test(row)) return row.replace(pattern, () => field)
  return row.replace(/,\s*tag\s*=/i, match => field + match)
}

function NodeTagParts(row) {
  var match = /,\s*tag\s*=/.exec(row)
  if (!match) return [row, ""]
  var start = match.index + match[0].length
  return [row.slice(0, start), row.slice(start)]
}

//节点名重名时添加数字序号替换
function NoReplace(cnt) {
  if(cnt){
    for (var i=0;i<10;i++) {
      cnt = cnt.toString().replace(new RegExp(patn[0][i], "gmi"),patn[5][i])
    }
    return " " + cnt + " "
  }
}


// 对节点名pattern化操作
function PatternN(cnt, para,npara) {
  if(cnt){
    if(para!=""){//字符
      for (var i=0;i<26;i++) {
        cnt = cnt.toLowerCase()
        cnt = cnt.replace(new RegExp(pat[0][i], "gmi"),pat[para][i])
      }
    }
    if(npara!=""){ //数字
      for (var i=0;i<10;i++) {
        cnt = cnt.replace(new RegExp(patn[0][i], "gmi"),patn[npara][i])
      }
    }
    return cnt
  }
}


// 大小写样式仅作用于节点名。
function Capitalize(name, style) {
  if (style == 1) return name.toUpperCase()
  if (style == -1) return name.toLowerCase()
  if (style == 0) return titleCase(name)
  return name
}

function titleCase(str) {
  var newStr = str.split(" ");
  for(var i = 0; i<newStr.length; i++){
    newStr[i] = newStr[i].slice(0,1).toUpperCase() + newStr[i].slice(1).toLowerCase();
  }    return newStr.join(" ");
}


// 类型前缀/后缀
function type_prefix(item) {
  if (item.trim() != "") {
    var label = getnode_type(item, 0)
    var parts = NodeTagParts(item)
    return [parts[0], label ? "「" + label + "」" : "", parts[1]].join(" ")
  }
}

function type_suffix(item) {
  if (item.trim() != "") {
    var label = !/^\s*socks5\s*=/.test(item) && getnode_type(item, 0)
    return [item, label ? "「" + label + "」" : ""].join(" ")
  }
}

function getnode_type(item, index, short = false) {
  var type = item.split("=", 1)[0].trim().toLowerCase()
  if (type == "shadowsocks" && item.includes("ssr-protocol")) type = "shadowsocksr"
  var styles = short ? shortNodeTypeStyles[type] : nodeTypeStyles[type]
  return styles && styles[/^[0-7]$/.test(index) ? index : 8]
}

// 先识别完整缩写占位符，再兼容原有 $type 和 $type0～$type8。
function type_handle(item) {
  return item.replace(/node_type_para_prefix(?:([0-8]?s|u)(?=node_(?:type_para|emoji_flag|tag|index)_prefix|[^a-zA-Z0-9]|$)|(\d?))/g, (token, short, index) => {
    if (short) return getnode_type(item, short == "u" ? 7 : short.slice(0, -1), true) || token
    return getnode_type(item, index) || token
  })
}

// 操作emoji占位符
function emoji_prefix_handle(item) {
  if(item.indexOf("node_emoji_flag_prefix")!=-1) {
    item = item.replace(/node_emoji_flag_prefix\d{0,1}/g,getnode_emoji(item,item.split("node_emoji_flag_prefix")[1][0]))
    //console.log(item)
  }
  return item
}

// 获取emoji
function getnode_emoji(item,ind){
  ind = !/^(1|2)$/.test(ind) ? 2 : ind
  if(item.indexOf("tag=")!=-1) {
    return get_emoji(ind,NodeTagParts(item)[1])[1]
  }
}




// 操作订阅的 tag
function tag_handle(item) {
  if(item.indexOf("node_tag_prefix")!=-1) {
    //item = item.replace(/node_tag_prefix/g,subtag)
    //console.log(item.split("node_tag_prefix")[1][1])
    ptnn = /\d/.test(item.split("node_tag_prefix")[1][0])? item.split("node_tag_prefix")[1][0]:""
    nptnn = /\d/.test(item.split("node_tag_prefix")[1][1])? item.split("node_tag_prefix")[1][1]:""
    //console.log(ptnn)
    item = item.replace(/node_tag_prefix\d{0,2}/g,PatternN(subtag,ptnn,nptnn))
  }
  return item
}

// 用于单条 URI 的 tag 参数, 直接指定节点名
function URI_TAG(cnt0,tag0) {
  cnt0 = NodeTagParts(cnt0)[0] + tag0
  return cnt0
}

// 输入已由 NodeHost 验证。展开 IPv6 仅用于比较，输出保留首个地址写法。
function RelayIPv6Key(ip) {
  var expanded = ip.replace(/\d+\.\d+\.\d+\.\d+$/, tail => {
    var octets = tail.split(".").map(Number)
    return (octets[0] * 256 + octets[1]).toString(16) + ":" + (octets[2] * 256 + octets[3]).toString(16)
  })
  var [left, right] = expanded.split("::")
  var head = left ? left.split(":") : []
  var tail = right ? right.split(":") : []
  return head.concat(Array(8 - head.length - tail.length).fill("0"), tail).map(group => parseInt(group, 16)).join(":")
}

function NodeRelayRule(node, policy) {
  var endpoint = /^([a-z][\w-]*)\s*=\s*([^,\s]+):(\d+)\s*(?=,|$)/i.exec(node)
  try {
    if (!endpoint) NodeInvalid("落地节点缺少有效服务器地址或端口")
    var address = NodeHost(endpoint[2])
    NodePort(endpoint[3])
    if (address.startsWith("[")) {
      var ip = address.slice(1, -1)
      return {key: RelayIPv6Key(ip), text: "ip6-cidr," + ip + "/128," + policy}
    }
    address = address.toLowerCase().replace(/\.$/, "")
    var match = IsIPv4(address) ? "ip-cidr," + address + "/32" : "host," + address
    return {key: address, text: match + "," + policy}
  } catch (err) {
    return NodeSkip(endpoint ? endpoint[1] : node.split("=")[0], err.nodeReason || "落地节点地址无效", false, {format: "QuanX 结果", raw: node})
  }
}

// 用于某些奇葩用户不使用 raw 链接的问题
function rawtest(cnt) {
  var Preg0 = RegExp(".*js-file-line\".*?\<\/td\>", "i")
  if (Preg0.test(cnt)) {
    return cnt.replace(/(.*js-file-line\"\>)(.*?)(\<\/td\>)/g,"$2").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").trim()
  }
}

function ToRaw(cnt) {
  var raw = cnt.split("\n").map(rawtest).filter(Boolean).join("\n")
  nodeIssues.push(githubRawHint)
  return raw || cnt
}

function CDN(cnt) {
  return cnt.map(item => RuleNoteMap(item, body => body.replace(/https:\/\/raw.githubusercontent.com\/(.*?)\/(.*?)\/(.*)/gmi,"https://fastly.jsdelivr.net/gh/$1/$2@$3")))
}

// 指定节点 host 参数
function HOST_Handle(cnt, phost) {
  var force = phost.includes("☠️")
  var host = phost.split("☠️")[0]
  var existing = /,\s*((?:tls-|obfs-)?host)\s*=/i.exec(cnt)
  if (existing) return SetNodeField(cnt, existing[1], host)
  if (force && QXNodeField(cnt, "over-tls") == "true") return SetNodeField(cnt, "tls-host", host)
  if (force && QXNodeField(cnt, "obfs")) return SetNodeField(cnt, "obfs-host", host)
  return cnt
}

// 指定节点 obfs=xx-http 参数
function OBFS_Handle(cnt, pobfs) {
  var value = pobfs == "shttp" ? "shadowsocks-http" : pobfs == "vhttp" ? "vmess-http" : ""
  return value && QXNodeField(cnt, "obfs") == "http" ? SetNodeField(cnt, "obfs", value) : cnt
}

// 指定节点 tls-no-session-ticket/reuse 参数
function Session_Handle(cnt,psession) {
  let st = ", tls-no-session-ticket=true"
  let sr = ", tls-no-session-reuse=true"
  if (psession == 0) {
    cnt =cnt + st
  } else if (psession == 1) {
     cnt =cnt + sr
  } else if (psession == 2){ 
    cnt =cnt + st + sr
  }
  return cnt
}

// 只在 TLS 字段上应用资源覆盖。明文与 REALITY 不按普通 TLS 处理。
function ApplyNodePins(cnt, source) {
  var certPin = QXNodeField(cnt,"tls-cert-sha256"), keyPin = QXNodeField(cnt,"tls-pubkey-sha256")
  var injected = Pcsha256 || Ppsha256
  // 重复的原生校验开关只保留首项，避免后项抵消用户明确指定的设置。
  var override = Pcert0 && TLSCertDomainValue(Pcert0)
  if ((injected || override) && /,\s*tls-verification\s*=.*,\s*tls-verification\s*=/i.test(cnt)) {
    var seen = false
    cnt = cnt.replace(/,\s*tls-verification\s*=[^,]*/gi, function (field) {
      if (seen) return ""
      seen = true
      return field
    })
  }
  if (!certPin && !keyPin && !injected) return cnt
  if (QXNodeField(cnt,"reality-base64-pubkey")) NodeInvalid("REALITY 和 TLS 证书指纹不能同时设置")
  if (!HasTLSTransport(cnt) && !/^(?:trojan|anytls)\s*=/i.test(cnt)) return TLS_Check(cnt)
  var verification = QXNodeField(cnt,"tls-verification")
  var notes = []
  var tls = ResolveNodeTLS({verification,certPin,keyPin,standard:true},notes)
  if (notes.length && source) source.tlsAdjustment ??= {protocol:cnt.split("=",1)[0].trim(),reason:notes.join("。")}
  // 保留没有覆盖的原生字段顺序和校验域名。来源关闭验证且附指纹仍诊断。
  if (!injected && !override && !(certPin && keyPin)) return TLS_Check(cnt)
  var out = cnt.replace(/,\s*tls-(?:cert|pubkey)-sha256\s*=[^,]*/gi,"")
  if (tls.verification && tls.verification !== verification) out = SetNodeField(out,"tls-verification",tls.verification)
  if (tls.certPin) out = SetNodeField(out,"tls-cert-sha256",tls.certPin)
  if (tls.keyPin) out = SetNodeField(out,"tls-pubkey-sha256",tls.keyPin)
  return TLS_Check(out)
}

// Quantumult X 使用每项为单字节长度加协议名的十六进制序列。
function ALPNValue(value) {
  value = value.trim()
  if (!value) return ""
  if (value == "h2") return "026832"
  if (value == "http/1.1") return "08687474702f312e31"
  if (!/^(?:(?:[0-9a-f]{2})+|[0-9a-f]{2}(?::[0-9a-f]{2})+)$/i.test(value)) return null
  var hex = value.replace(/:/g, "").toLowerCase()
  for (var i = 0; i < hex.length;) {
    var bytes = parseInt(hex.slice(i, i + 2), 16)
    i += 2 * (1 + bytes)
    if (!bytes || i > hex.length) return null
  }
  return hex
}

function ALPN_Handle(cnt,palpn) {
  var tagAt = cnt.search(/,\s*tag\s*=/)
  var fields = tagAt < 0 ? cnt : cnt.slice(0, tagAt)
  if (!HasTLSTransport(fields) || QXNodeField(fields, "reality-base64-pubkey")) return cnt
  fields = fields.replace(/,\s*tls-alpn\s*=[^,]*/gi, "")
  return fields + ", tls-alpn=" + palpn + (tagAt < 0 ? "" : cnt.slice(tagAt))
}

// Map Local 修复说明 ⟦2026-09-16 11:05 +08⟧
// 正文效果优先：空白正文用 reject-200，空 JSON 用内置响应，其余安全文本用 response-body。
// 正文替换会访问上游，不保证原状态码/响应头，空响应不执行；不附加行尾注释。
// 不创建文件或辅助脚本；非 200、额外响应头及无法安全表达的替换文本仍跳过。
// ⟦2026-09-16 11:17 +08⟧ 仅通知未转换的原始条目及逐条原因，成功转换不再通知。
// 模块修复说明 ⟦2026-09-16 11:55 +08⟧：tiny-gif 用内置 reject-img，不依赖本地文件。
function IsMapLocalInline(row) {
    var text = row.trim()
    return !/^(?:#|;|\/\/)/.test(text) && /^(?:"[^"]+"|\S+)\s+(?:data(?:-type)?|status-code|header)\s*=/i.test(text) && /\sdata-type\s*=\s*(?:"(?:text|tiny-gif)"|'(?:text|tiny-gif)'|text|tiny-gif)(?=\s|$)/i.test(text)
}

function MapLocalInline2QX(row, failures, raw) {
    function skip(reason, critical = false) {
        failures.push({rule: raw, reason, critical})
        return ""
    }
    var rule = row.match(/^("[^"]+"|\S+)(\s+[\s\S]+)$/)
    if (!rule) { return skip("无法识别 URL 匹配表达式或参数部分") }
    var rest = rule[2], options = Object.create(null)
    while (rest.trim()) {
        var field = rest.match(/^\s+(data-type|data|status-code|header)\s*=\s*/i)
        if (!field) { return skip("含未知参数、行尾注释或参数格式错误") }
        var key = field[1].toLowerCase()
        if (options[key] !== undefined) { return skip("参数 " + key + " 重复") }
        rest = rest.slice(field[0].length)
        var quote = rest[0], end = 0, value = ""
        if (quote === '"' || quote === "'") {
            // data="{"no":0}" 的内层引号不结束字段，只在参数边界处结束正文。
            for (end = 1; end < rest.length; end++) {
                if (rest[end] === "\\") { end++; continue }
                if (rest[end] !== quote) { continue }
                if (key !== "data" || /^\s*$|^\s+(?:[a-z][\w-]*\s*=|#|;|\/\/)/i.test(rest.slice(end + 1))) { break }
            }
            if (end >= rest.length) { return skip("参数 " + key + " 的引号未闭合或边界无法识别") }
            value = rest.slice(1, end)
            end++
        } else {
            var token = rest.match(/^[^\s"'\\]+/)
            if (!token) { return skip("参数 " + key + " 缺少有效值") }
            value = token[0]
            end = value.length
        }
        options[key] = value
        rest = rest.slice(end)
        if (rest && !/^\s/.test(rest)) { return skip("参数之间缺少空白分隔") }
    }
    var tinyGif = /^tiny-gif$/i.test(options["data-type"] || "")
    if (!tinyGif && !/^text$/i.test(options["data-type"] || "")) { return skip("data-type 不是 text 或 tiny-gif，无法按内置正文转换", true) }
    if (!tinyGif && options.data === undefined) { return skip("缺少 data 正文参数") }
    var status = options["status-code"] === undefined ? "200" : options["status-code"]
    if (status !== "200") {
        if (/^\d{3}$/.test(status)) return skip("指定状态码为 " + status + "，当前转换仅支持 200", true)
        return skip("状态码格式无效")
    }
    if (options.header !== undefined && !/^Content-Type\s*:\s*[\w.+-]+\/[\w.+-]+(?:\s*;\s*charset\s*=\s*[\w-]+)?\s*$/i.test(options.header)) { return skip("含额外响应头或无法识别的 Content-Type 参数", true) }
    if (tinyGif) {
        if (options.data !== undefined || (options.header !== undefined && !/^Content-Type\s*:\s*image\/gif\s*$/i.test(options.header))) { return skip("tiny-gif 含自定义正文或非 image/gif 响应头，无法用 reject-img 保留", true) }
        return rule[1] + " url reject-img"
    }
    var action = "", simpleJSON = options.header === undefined || /^Content-Type\s*:\s*application\/json(?:\s*;\s*charset\s*=\s*[\w-]+)?\s*$/i.test(options.header)
    if (/^[ \t]*$/.test(options.data)) {
        action = "reject-200"
    } else if (simpleJSON) {
        try {
            var body = JSON.parse(options.data)
            if (body && typeof body === "object" && Object.keys(body).length === 0) { action = Array.isArray(body) ? "reject-array" : "reject-dict" }
        } catch (err) { /* 非 JSON 文本继续尝试原生正文替换。 */ }
    }
    if (action) { return rule[1] + " url " + action }
    // 不猜测 QX 对替换模板的转义规则，避免 $ 分组引用、反斜线、控制符或分隔符改变正文。
    if (/[\\$\x00-\x1f\x7f\u2028\u2029]/.test(options.data)) { return skip("正文含 $、反斜线或控制字符，无法保证原样替换", true) }
    if (options.data !== options.data.trim()) { return skip("非空正文的首尾空白无法保证保留", true) }
    if (/\s(?:response-body|url-and-header)\s/.test(options.data)) { return skip("正文含重写分隔符，可能被 QX 当作规则语法", true) }
    return rule[1] + " url response-body ^[\\s\\S]+$ response-body " + options.data
}

function Mock2QXReject(row, filename) {
    if (/dict/i.test(filename)) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-dict"
    } else if (/array/i.test(filename)) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-array"
    } else if (/(txt|html)/i.test(filename) || filename==null) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-200"
    } else if (/(png|jpg|gif)/i.test(filename)) {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject-img"
    } else {
        return row.replace(/ /g, "").split("data=")[0].split("data-type=")[0] + " url " + "reject"
    }
}

// 旧式 Map Local 转换
function LegacyMapLocal2QX(subs) {
    var nrw = []
    var rw = ""
    subs = subs.split("\n")
    var NoteK = ["//", "#", ";"];  //排除注释项
    for (var i = 0; i < subs.length; i++) {
        const notecheck = (item) => subs[i].indexOf(item) == 0
        if (!NoteK.some(notecheck)) {
        if (subs[i].indexOf("data=") != -1 && subs.indexOf("[Map Local]") != -1){ // Map Local 类型
            // 取subs[i]的文件名
            let fn = subs[i].match(/data=.+\/(.+)"/) ? subs[i].match(/data=.+\/(.+)"/)[1] : null
            if ((!/header=".*content-type/i.test(subs[i]) && /blank/i.test(fn)) || fn==null) {
                rw = Mock2QXReject(subs[i], fn)
            } else {
                rw = subs[i].replace(/ /g, "").split("data=")[0].split("data-type=")[0].replace(/\"/g,"") + " url echo-response text/html echo-response " + subs[i].split("data=")[1].split(" ")[0].replace(/\"/g,"").replace(/ /g, "")//"reject-dict"
                if (subs[i].indexOf("header=")!=-1) {
                    if (subs[i].indexOf("Content-Type:") !=-1) {
                        let tpe = subs[i].split("header=")[1].split("Content-Type:")[1].split(",")[0].replace(/\"/g,"")
                        rw = rw.replace(/text\/html/g,tpe)
                    }
                }
            }
            nrw.push(rw)
        } 
    }
    }
    //$notify("URX","",nrw)
    return nrw
}

/*
JSON-JQ rewrite 转换说明 ⟦2026-07-07 20:24:29 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
新增/扩展以下输入语法转换：
  - pattern response-body-json-jq 'jq expression'      -> pattern url jsonjq-response-body 'jq expression'
  - pattern request-body-json-jq 'jq expression'       -> pattern url jsonjq-request-body 'jq expression'
  - pattern response-body-json-del paths               -> pattern url jsonjq-response-body 'del(...)' / 'delpaths(...)'
  - pattern response-body-json-replace path value, ... -> pattern url jsonjq-response-body 'if ... then setpath(...) else . end'
----------------------------------------------------------
*/
function IsJsonJQRewrite(row) {
  return /^\s*(?:http-(?:request|response)-jq(?:\s|$)|(?:"[^"]+"|'[^']+'|\S+)\s+(?:response-body-json-jq|request-body-json-jq|response-body-json-del|response-body-json-replace)(?:\s|$))/i.test(row);
}

function JsonJQRewrite2QX(row) {
  function stripOuterJQQuotes(str) {
    str = typeof str == "undefined" || str === null ? "" : String(str).trim();
    if (str.length > 1 && ((str[0] == "'" && str[str.length - 1] == "'") || (str[0] == "\"" && str[str.length - 1] == "\""))) {
      return str.slice(1, -1);
    }
    return str;
  }

  function quoteJQExpression(str) {
    return "'" + str.replace(/'/g, "\\'") + "'";
  }

  function normalizeJsonPattern(pattern) {
    pattern = stripOuterJQQuotes(pattern);
    if (/^\^?https?\??/i.test(pattern)) {
      return pattern;
    }
    return pattern;
  }

  function splitTopLevel(str, delimiter) {
    var parts = [];
    var buf = "";
    var quote = "";
    var escaped = false;
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        buf += ch;
        if (quote == "\"" && ch == "\\" && !escaped) {
          escaped = true;
          continue;
        }
        if (quote == "'" && ch == "'" && str[i + 1] == "'") {
          buf += str[++i];
          continue;
        }
        if (ch == quote && !escaped) {
          quote = "";
        }
        escaped = false;
      } else if (ch == "\"" || ch == "'") {
        quote = ch;
        buf += ch;
      } else if (ch == "[" || ch == "{" || ch == "(") {
        depth++;
        buf += ch;
      } else if (ch == "]" || ch == "}" || ch == ")") {
        depth--;
        buf += ch;
      } else if (ch == delimiter && depth == 0) {
        if (buf.trim() != "") {
          parts.push(buf.trim());
        }
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim() != "") {
      parts.push(buf.trim());
    }
    return parts;
  }

  function splitTopLevelCommaOrSemi(str) {
    var commaParts = splitTopLevel(str, ",");
    if (commaParts.length > 1) {
      return commaParts;
    }
    return splitTopLevel(str, ";");
  }

  function splitTopLevelWhitespace(str) {
    var parts = [];
    var buf = "";
    var quote = "";
    var escaped = false;
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        buf += ch;
        if (quote == "\"" && ch == "\\" && !escaped) {
          escaped = true;
          continue;
        }
        if (ch == quote && !escaped) {
          quote = "";
        }
        escaped = false;
      } else if (ch == "\"" || ch == "'") {
        quote = ch;
        buf += ch;
      } else if (ch == "[" || ch == "{" || ch == "(") {
        depth++;
        buf += ch;
      } else if (ch == "]" || ch == "}" || ch == ")") {
        depth--;
        buf += ch;
      } else if (/\s/.test(ch) && depth == 0) {
        if (buf.trim() != "") {
          parts.push(buf.trim());
        }
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim() != "") {
      parts.push(buf.trim());
    }
    return parts;
  }

  function findTopLevelOperator(str, ops) {
    var quote = "";
    var escaped = false;
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (quote) {
        if (quote == "\"" && ch == "\\" && !escaped) {
          escaped = true;
          continue;
        }
        if (ch == quote && !escaped) {
          quote = "";
        }
        escaped = false;
      } else if (ch == "\"" || ch == "'") {
        quote = ch;
      } else if (ch == "[" || ch == "{" || ch == "(") {
        depth++;
      } else if (ch == "]" || ch == "}" || ch == ")") {
        depth--;
      } else if (depth == 0) {
        for (var j = 0; j < ops.length; j++) {
          if (str.slice(i, i + ops[j].length) == ops[j]) {
            return { index: i, op: ops[j] };
          }
        }
      }
    }
    return null;
  }

  function normalizeJsonPath(path) {
    path = stripOuterJQQuotes(path);
    if (path.indexOf("$.") == 0) {
      return "." + path.slice(2);
    }
    if (path[0] != "." && path[0] != "[" && path.indexOf("getpath(") != 0) {
      return "." + path;
    }
    return path;
  }

  function pathToSegments(path) {
    path = stripOuterJQQuotes(path);
    if (path.indexOf("$.") == 0) {
      path = path.slice(2);
    } else if (path[0] == "$") {
      path = path.slice(1);
    }
    if (/^\[[\s\S]*\]$/.test(path)) {
      try {
        var arr = JSON.parse(path);
        return Array.isArray(arr) ? arr : null;
      } catch (err) {
        return null;
      }
    }
    path = path.replace(/\[['"]([^'"]+)['"]\]/g, ".$1").replace(/\[(\d+)\]/g, ".$1");
    if (path[0] == ".") {
      path = path.slice(1);
    }
    if (!/^[^.\s]+(\.[^.\s]+)*$/.test(path)) {
      return null;
    }
    return path.split(".").map(function(part) {
      return /^\d+$/.test(part) ? Number(part) : part;
    });
  }

  function canUseDirectJQPath(path) {
    return /^\.[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/.test(path);
  }

  function jqValueLiteral(value) {
    value = stripOuterJQQuotes(value);
    if (value == "") {
      return "null";
    }
    if (/^(true|false|null)$/i.test(value) || /^[+-]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(value)) {
      return value.toLowerCase();
    }
    if (/^["\[{]/.test(value) || /^(if\s|\.|getpath\(|setpath\(|del\(|delpaths\()/.test(value)) {
      return value;
    }
    return JSON.stringify(value);
  }

  function buildDelJQ(payload) {
    payload = stripOuterJQQuotes(payload);
    if (/^(del|delpaths)\s*\(/.test(payload)) {
      return payload;
    }
    if (/^\[\s*\[/.test(payload)) {
      return "delpaths(" + payload + ")";
    }
    var paths = splitTopLevelCommaOrSemi(payload);
    if (paths.length == 1) {
      var ws = splitTopLevelWhitespace(payload);
      if (ws.length > 1) {
        paths = ws;
      }
    }
    paths = paths.map(function(path) {
      return normalizeJsonPath(path);
    }).filter(Boolean);
    if (paths.length == 0) {
      return "";
    }
    if (paths.every(canUseDirectJQPath)) {
      return "del(" + paths.join(", ") + ")";
    }
    var segments = paths.map(pathToSegments);
    if (segments.every(function(item) { return Array.isArray(item) })) {
      return "delpaths(" + JSON.stringify(segments) + ")";
    }
    return "del(" + paths.join(", ") + ")";
  }

  function parseReplacePair(item) {
    var found = findTopLevelOperator(item, ["=>", "="]);
    if (found) {
      return {
        path: item.slice(0, found.index).trim(),
        value: item.slice(found.index + found.op.length).trim()
      };
    }
    var parts = splitTopLevelWhitespace(item);
    if (parts.length >= 2) {
      return {
        path: parts[0],
        value: parts.slice(1).join(" ")
      };
    }
    return null;
  }

  function buildSafeSetpath(path, value) {
    var segments = pathToSegments(path);
    var literal = jqValueLiteral(value);
    if (!segments || segments.length == 0) {
      return normalizeJsonPath(path) + " = " + literal;
    }
    var parent = segments.slice(0, -1);
    var key = segments[segments.length - 1];
    var typeCheck = typeof key == "number" ? "type == \"array\" and has(" + key + ")" : "type == \"object\" and has(" + JSON.stringify(key) + ")";
    return "if (getpath(" + JSON.stringify(parent) + ")? | " + typeCheck + ") then setpath(" + JSON.stringify(segments) + "; " + literal + ") else . end";
  }

  function buildReplaceJQ(payload) {
    payload = stripOuterJQQuotes(payload);
    if (/^(if\s|setpath\(|getpath\(|reduce\s|map\(|walk\()/.test(payload)) {
      return payload;
    }
    try {
      var obj = JSON.parse(payload);
      if (obj && typeof obj == "object" && !Array.isArray(obj)) {
        return Object.keys(obj).map(function(key) {
          return buildSafeSetpath(key, JSON.stringify(obj[key]));
        }).join(" | ");
      }
    } catch (err) {}
    var items = splitTopLevelCommaOrSemi(payload);
    var expressions = [];
    for (var i = 0; i < items.length; i++) {
      var pair = parseReplacePair(items[i]);
      if (pair) {
        expressions.push(buildSafeSetpath(pair.path, pair.value));
      }
    }
    return expressions.join(" | ");
  }

  // ⟦2026-09-16 11:55 +08⟧ Surge 动作在 URL 前，保留 jq 正文中的空格、引号和运算顺序。
  var surge = row.match(/^\s*http-(request|response)-jq\s+(\"[^\"]+\"|'[^']+'|\S+)\s+([\s\S]+?)\s*$/i);
  if (surge) {
    var surgePattern = normalizeJsonPattern(surge[2]);
    if (/^http-(?:request|response)(?:-jq)?$/i.test(surgePattern) || /\s|^["']/.test(surgePattern)) { return "" }
    var expression = surge[3].trim();
    if ((expression[0] == "'" || expression[0] == '"') && expression.slice(-1) != expression[0]) { return "" }
    row = surge[2] + " " + surge[1].toLowerCase() + "-body-json-jq " + expression;
  }
  var matched = row.match(/^\s*(\"[^\"]+\"|'[^']+'|\S+)\s+(response-body-json-jq|request-body-json-jq|response-body-json-del|response-body-json-replace)\s+([\s\S]+?)\s*$/i);
  if (!matched) { return "" }
  var pattern = normalizeJsonPattern(matched[1]);
  var action = matched[2].toLowerCase();
  var body = matched[3].trim();
  var type = action == "request-body-json-jq" ? "jsonjq-request-body" : "jsonjq-response-body";
  var jq = "";
  if (action == "response-body-json-del") {
    jq = buildDelJQ(body);
  } else if (action == "response-body-json-replace") {
    jq = buildReplaceJQ(body);
  } else {
    jq = stripOuterJQQuotes(body);
  }
  return jq ? pattern + " url " + type + " " + quoteJQExpression(jq) : "";
}

//script&rewrite 转换成 Quantumult X
function ShadowrocketReject(row) {
  return /^("(?:\\.|[^"\\])+"|'(?:\\.|[^'\\])+'|\S+)[ \t]+-[ \t]+(reject(?:-[\w-]+)?)(?:\s+(?:#|;|\/\/).*)?\s*$/i.exec(row.trim())
}

function ShadowrocketRedirect(row) {
  // 部分来源将状态码放在目标之前。HTTP(S) 仍走 Loon 的大小写处理。
  row = row.replace(/^(\S+)[ \t]+(30[27])[ \t]+(?!https?:\/\/)([a-z][\w+.-]*:\/\/\S+)/i, "$1 - $2 $3")
  var match = /^("(?:\\.|[^"\\])+"|'(?:\\.|[^'\\])+'|\S+)[ \t]+(?:-[ \t]+(30[27])[ \t]+(\S+)|(\S+)[ \t]+(30[27]|header))(?:[ \t]+(?:#|;|\/\/).*)?$/i.exec(row.trim())
  if (!match || /^[a-z][\w-]*,/i.test(match[1])) return
  var target = match[3] || match[4]
  var action = (match[2] || match[5]).toLowerCase()
  if (/^(?:https?:\/\/[^/?#\s]+|\$\d|\/[^/\s])/i.test(target) ||
      action != "header" && !/^(?:https?|file|filesystem|javascript|vbscript|data|blob|about):/i.test(target) &&
      /^[a-z][a-z0-9+.-]*:\/\/[\w.$-]+(?:[/?#][^\x00-\x20\x7f<>"\\]*)?$/i.test(target)) {
    return {pattern: UnquoteRuleField(match[1]), target, action}
  }
}

function IsLoonPlugin() {
  if (forceLoonRewrite) return true
  if (typeQ === "rewrite" && resourceParams.get("type") === "module") return false
  // 下载时的文件名在缓存重解析中不可见。只将明确的插件标记当作依据。
  if (typeQ == "rewrite") {
    if (loonBody === undefined) loonBody = /^[ \t\uFEFF]*(?:\[\s*argument\s*\]|#!(?:raw-url|plugin-url)\s*=\s*https?:\/\/[^\s?#]+\.(?:lpx|plugin)(?:[?#]|\s|$)|(?:request|response)\s+if\s+.*\$\{url\}\s*~=)/im.test($resource.content)
    if (loonBody) return true
  }
  if (/\.(?:lpx|plugin)$/i.test(link0.split(/[?#]/,1)[0])) return true
  if (typeQ != "rewrite" || !remoteResource || /\.(?:sgmodule|snippet|module)$/i.test(link0.split(/[?#]/)[0])) return false
  return /\.(?:lpx|plugin)$/i.test(responseURL.split(/[?#]/)[0]) || /\.(?:lpx|plugin)$/i.test(ResponseFilename())
}

function LoonRewriteKind(row, section = "", loonModule = false) {
  if (/^(?:request|response)\s+if\s+/i.test(row)) return "modern"
  if (/^(?:"[^"]+"|'[^']+'|\S+)\s+30[27]\s+https?:\/\/\S+(?:\s+(?:#|;).*)?$/i.test(row)) return "redirect"
  if (section == "[rewrite]" || loonModule && section == "[url rewrite]") {
    if (/^\S+\s+reject(?:-200|-img|-dict|-array)?\s*$/i.test(row)) return "reject"
    if (/^\S+\s+(?:(?:request-|response-)?header(?:-[a-z-]+)?|(?:request-|response-)?body-replace-regex|mock-(?:request|response)-body)\s+/i.test(row)) {
      return "unsupported"
    }
  }
  if (loonModule && section == "[script]") {
    if (/^http-(?:request|response)\s+/i.test(row) && /\bscript-path\s*=/i.test(row)) return "script"
    if (/^(?:cron|network-changed|generic)\b/i.test(row)) return "unsupported"
  }
  return ""
}

function LoonRewritePattern(pattern, ignoreCase) {
  pattern = pattern.replace(/^(['"])(.*)\1$/, "$2").replace(/\\\//g, "/")
  if (!pattern || /[\s\x00-\x1f\x7f]|\$\{/.test(pattern)) NodeInvalid("Loon 重写正则无法安全表示")
  return (ignoreCase ? "(?i)" : "") + pattern
}

// 仅外部模块中明确写成 ./ 或 ../ 的脚本地址按远程路径补全。原生脚本及裸文件名仍走本地。
function ModuleScriptBase() {
  // 固定目录只读用户设置。仅在没有最终下载地址时参考同源的 raw-url。
  var manual = resourceParams.get("script-base")
  var safe = /^(https?:\/\/(?:\[[a-f\d:]+\]|[a-z0-9._-]+)(?::\d+)?)(\/[^?#\\\s,<>"']*)?$/i
  if (manual && typeQ == "rewrite") {
    var dir
    try { dir = decodeURIComponent(manual).trim() } catch (_) {}
    if (!dir || !safe.test(dir) || /[\x00-\x1f\x7f]/.test(dir)) NodeInvalid("请检查 script-base，需填写完整的 HTTP(S) 目录地址")
    return dir.endsWith("/") ? dir : dir + "/"
  }
  // 真实下载的最终位置优先，避免同名声明把可用的 CDN 地址改回跳转入口。
  if (responseURL) return responseURL
  var link = safe.exec(link0.split(/[?#]/)[0])
  var lines = String($resource.content || "").slice(0, 16384).split(/\r?\n/)
  for (var line of lines) {
    if (!/^\s*(?:[#;]|\/\/|$)/.test(line)) break
    var hint = /^\s*#!raw-url\s*=\s*(\S+)\s*$/i.exec(line)
    var canonical = hint && safe.exec(hint[1].split(/[?#]/,1)[0])
    if (link && canonical && canonical[2] && canonical[1].toLowerCase() == link[1].toLowerCase()) return canonical[0]
  }
  return link0
}

function ModuleScriptURL(path) {
  if (!remoteResource || !(version >= 991) || !/^\.\.?\//.test(path) || /[\s\x00-\x1f\x7f<>"\\]/.test(path)) return path
  if (moduleBase === undefined) moduleBase = ModuleScriptBase()
  var base = /^(https?:\/\/[^/?#@\\\s]+)(\/[^?#\\\s]*)?(?:[?#]|$)/i.exec(moduleBase)
  if (!base || /[,<>"]/.test(base[0])) return path
  var parts = (base[2] || "/").split("/")
  parts.pop()
  var target = path.split(/[?#]/, 1)[0]
  for (var piece of target.split("/")) {
    if (piece == ".") continue
    if (piece == "..") {
      if (parts.length > 1) parts.pop()
    } else parts.push(piece)
  }
  return base[1] + parts.join("/") + path.slice(target.length)
}

function LoonRewriteURL(url) {
  if (!/^https?:\/\/[^/?#]+/i.test(url) || /[\s\x00-\x1f\x7f<>"\\]|\$\{/.test(url)) {
    NodeInvalid("Loon 重写或脚本地址无法安全表示")
  }
  return url
}

// 来源客户端的运行选项不参与 QuanX 脚本分派，不据此跳过规则或提醒。
function IgnoreScriptRuntimeOption(key) {
  return /^(?:max[-_]size|timeout|binary(?:[-_]body)?[-_]mode)$/.test(key)
}

// 仅将 script 明确引用的参数写入脚本 URL 的片段，不改变下载地址或查询串。
function LoonScriptURL(url, argument, named) {
  if (!argument) return url
  var values = new Map()
  function decode(s) {
    try { return decodeURIComponent(s) } catch (_) { return s }
  }
  if (named) {
    for (var field of argument.slice(1, -1).split(",")) {
      var key = field.trim().replace(/^\$\{([^{}]+)\}$/, "$1")
      var arg = loonScriptArgs?.[key]
      if (arg?.source !== "loon") NodeInvalid("Loon 脚本引用了未声明的插件参数")
      values.set(key, arg.value)
    }
  } else {
    // 字符串形式的键值对可直接读取。其它文本作为单个 argument 保留。
    var pairs = argument.split("&")
    if (pairs.every(pair => /^[^\s=&?#{}"'/:]+=/u.test(pair))) {
      for (var pair of pairs) {
        var pos = pair.indexOf("=")
        values.set(decode(pair.slice(0, pos)), decode(pair.slice(pos + 1)))
      }
    } else values.set("argument", argument)
  }
  var hash = url.indexOf("#")
  var parts = []
  if (hash >= 0) {
    parts = url.slice(hash + 1).split("&").filter(pair => pair && !values.has(decode(pair.split("=", 1)[0])))
    url = url.slice(0, hash)
  }
  for (var [name, value] of values) parts.push(encodeURIComponent(name) + "=" + encodeURIComponent(value))
  return url + "#" + parts.join("&")
}

function LoonScriptRewrite(phase, pattern, url, options, argument, named) {
  var enabled = NodeBool(options.enable ?? options.enabled, true)
  if (!enabled && !moduleIssues && !preserveDisabled) return ""
  if (Object.keys(options).some(key => !IgnoreScriptRuntimeOption(key) &&
      !/^(?:enable|enabled|tag|img[-_]url|script-path|requires[-_]body|debug)$/.test(key)) || NodeBool(options.debug, false)) {
    NodeInvalid("无法等价保留 Loon 脚本参数或运行选项")
  }
  var stage = NodeBool(options["requires-body"] ?? options.requires_body, false) ? "body" : "header"
  var path = LoonRewriteURL(ModuleScriptURL(url))
  return pattern + (enabled ? " url " : " -url ") + "script-" + phase + "-" + stage + " " + LoonScriptURL(path, argument, named)
}

function LoonRewrite2QX(row, kind) {
  if (kind == "redirect") {
    var match = /^("[^"]+"|'[^']+'|\S+)\s+(30[27])\s+(https?:\/\/\S+)/i.exec(row)
    return LoonRewritePattern(match[1], true) + " url " + match[2] + " " + LoonRewriteURL(match[3])
  }
  if (kind == "reject") {
    var [pattern, action] = row.split(/\s+/)
    return LoonRewritePattern(pattern, true) + " url " + action.toLowerCase()
  }
  if (kind == "script") {
    var match = /^http-(request|response)\s+("[^"]+"|'[^']+'|\S+)\s+(.+)$/i.exec(row)
    if (!match) NodeInvalid("Loon 脚本缺少 URL 匹配条件")
    var options = ReadLoonOptions(SplitLoonFields(match[3]))
    var argument = options.argument
    delete options.argument
    return LoonScriptRewrite(match[1].toLowerCase(), LoonRewritePattern(match[2], true), options["script-path"], options,
      argument, /^\{\s*[\w.-]+(?:\s*,\s*[\w.-]+)*\s*\}$/.test(argument))
  }
  if (kind != "modern") NodeInvalid("无法等价转换此 Loon 重写或脚本动作")
  var match = /^(request|response)\s+if\s+\$\{url\}\s*~=\s*\/((?:\\.|[^/\\])+)\/(i?)\s+then\s+(.+)$/i.exec(row)
  if (!match) NodeInvalid("无法等价保留 Loon 的复合匹配条件或插件变量")
  var phase = match[1].toLowerCase()
  var pattern = LoonRewritePattern(match[2], !!match[3])
  var script = /^script\s*\(\s*("(?:\\.|[^"\\])*")\s*(?:,\s*(\{(?:\$\{[^{}]+\}|[^{}])*\}|"(?:\\.|[^"\\])*"|`[^`]*`)\s*)?\)(?:\s+with\s+(.+))?$/.exec(match[4])
  if (script) {
    var argument = script[2]
    var named = argument?.startsWith("{")
    if (argument && !named) argument = argument.startsWith("`") ? argument.slice(1, -1) : LoonUnquote(argument)
    return LoonScriptRewrite(phase, pattern, LoonUnquote(script[1]), ReadLoonOptions(SplitLoonFields(script[3] ?? "")), argument, named)
  }
  var action = /^([a-z][\w.]*)\((.*)\)$/.exec(match[4])
  if (!action) NodeInvalid("无法等价保留 Loon 的多动作、脚本参数或插件变量")
  var args = SplitLoonFields(action[2])
  if (phase == "request") {
    if (action[1] == "redirect" && args.length == 2 && /^30[27]$/.test(args[0])) {
      return pattern + " url " + args[0] + " " + LoonRewriteURL(LoonUnquote(args[1]))
    }
    // 仅单参数 404 与原生 reject 同为空响应，不能丢掉第二个参数里的自定义正文。
    if (action[1] == "reject" && args.length == 1 && args[0] == "404") return pattern + " url reject"
    if (/^(?:reject|reject_img|reject_dict|reject_array)$/.test(action[1]) && args.length == 1 && args[0] == "200") {
      return pattern + " url " + (action[1] == "reject" ? "reject-200" : action[1].replace("_", "-"))
    }
  }
  var json = new RegExp("^" + phase + "\\.json\\.(jq|delete|replace)$").exec(action[1])
  if (!json || !(version >= 845)) NodeInvalid(json ? "jsonjq 需要 Quantumult X build 845+" : "无法等价转换此 Loon 重写动作")
  if (json[1] == "jq" && args.length == 1 && args[0].startsWith('"')) {
    var expression = LoonUnquote(args[0])
    if (!expression.trim() || /[\x00-\x1f\x7f]|\$\{/.test(expression)) NodeInvalid("Loon jq 表达式无法安全表示")
    return JsonJQRewrite2QX(pattern + " " + phase + "-body-json-jq '" + expression + "'")
  }
  var path = LoonUnquote(args[0])
  if (!/^[a-z_]\w*(?:\.[a-z_]\w*|\[\d+\])*$/i.test(path)) NodeInvalid("Loon JSON 路径无法等价表示")
  var jq = ""
  if (json[1] == "delete" && args.length == 1) {
    jq = JsonJQRewrite2QX(pattern + " response-body-json-del " + path)
  } else if (json[1] == "replace" && args.length == 2 && !/\$\{/.test(args[1])) {
    var value
    try { value = JSON.parse(args[1]) }
    catch (err) { NodeInvalid("Loon JSON 替换值必须是字面量") }
    jq = JsonJQRewrite2QX(pattern + " response-body-json-replace " + JSON.stringify({[path]: value}))
  }
  if (!jq) NodeInvalid("Loon JSON 重写参数无法等价转换")
  return phase == "request" ? jq.replace(" url jsonjq-response-body ", " url jsonjq-request-body ") : jq
}

// 无标题的正文重写片段以 HTTP URL 正则起始，避开 [Script] 的旧式 script-path 行。
function BeginsSurgeResponseBody(row) {
  return /^http-response[ \t]+"?(?:\(\?[a-z-]+\))?\^?https?[^ \t]*[ \t]+\S/i.test(row) &&
    !/[ \t,]script-path[ \t]*=/i.test(row)
}

function SurgeResponseBody2QX(row, note, report, original) {
  // Surge 以空白分隔替换对，行内注释从引号外的字段边界开始。
  var fields = []
  var token = /[ \t]+(?:"((?:\\.|[^"\\])*)"(?=[ \t]|$)|([^ \t]+))/gy
  token.lastIndex = "http-response".length
  while (token.lastIndex < row.length) {
    var match = token.exec(row)
    if (!match) return []
    var [, quoted, plain] = match
    if (plain && /^(?:#|;|\/\/)/.test(plain)) break
    if (plain?.startsWith('"') && !/^"(?:\\.|[^"\\])*"/.test(plain)) return []
    fields.push(plain ?? quoted.replace(/\\(["\\])/g, "$1"))
  }
  var [pattern, ...pairs] = fields
  if (!pattern || /\s/.test(pattern) || !pairs.length || pairs.length % 2 ||
      fields.some(field => !field || field != field.trim() || /[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(field) ||
        / (?:url|url-and-header|response-body) /i.test(" " + field + " "))) return []

  var rewrites = []
  for (var i = 0; i < pairs.length; i += 2) {
    var expression = pairs[i]
    // Surge 的正文锚点默认按行匹配。
    if (/[$^]/.test(expression)) expression = "(?m)" + expression
    var converted = RuleNoteJoin(note, pattern + " url response-body " + expression + " response-body " + pairs[i + 1])
    if (/^(?:\(\?[ims-]+\))*?(?:\^\$|\\A\\[zZ])$/.test(pairs[i])) {
      report.changes.set(converted, {rule: original, critical: true,
        reason: "已导入正文重写，Quantumult X 在响应正文为空时会跳过此规则"})
    }
    rewrites.push(converted)
  }
  return rewrites
}

function SurgeScriptOptions(text) {
  var options = Object.create(null)
  text = text.replace(/,[ \t]*$/, "")
  var field = /[ \t]*([a-z][\w-]*)[ \t]*=[ \t]*/iy
  var separator = /,[ \t]*[a-z][\w-]*[ \t]*=/iy
  for (var cursor = 0; cursor < text.length;) {
    field.lastIndex = cursor
    var match = field.exec(text)
    if (!match) NodeInvalid("Surge 脚本参数无效")
    var key = match[1].toLowerCase()
    if (key == "script_path" || key == "requires_body") key = key.replace("_", "-")
    var previous = options[key]
    var start = field.lastIndex
    var quoted = /^("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')(?=[ \t]*(?:,|$))/.exec(text.slice(start))
    if (quoted) {
      options[key] = quoted[1].slice(1, -1)
      cursor = start + quoted[1].length
      while (cursor < text.length && /[ \t]/.test(text[cursor])) cursor++
    } else {
      var inClass = false, groups = 0
      cursor = start
      for (; cursor < text.length; cursor++) {
        var char = text[cursor]
        if (char == "," && !inClass && !groups) {
          separator.lastIndex = cursor
          if (separator.test(text)) break
        }
        if (key != "pattern") continue
        if (char == "\\") cursor++
        else if (inClass && char == "]") inClass = false
        else if (!inClass && char == "[") inClass = true
        else if (!inClass && char == "(") groups++
        else if (!inClass && char == ")") groups--
      }
      if (groups || inClass) NodeInvalid("Surge 脚本的 URL 正则括号未闭合")
      options[key] = text.slice(start, cursor).trim()
    }
    if (previous && previous !== options[key] && !IgnoreScriptRuntimeOption(key)) {
      if (!options[key] || /^(?:enabled?|requires-body)$/.test(key) && NodeBool(options[key]) == NodeBool(previous)) options[key] = previous
      else NodeInvalid("Surge 脚本参数重复且值不同")
    }
    cursor++
  }
  return options
}

function SurgeHTTPScript(row, original, note, report) {
  if (!/script[-_]path[ \t]*=/i.test(row)) return
  var named = /^[^=\r\n]+=[ \t]*(?=[a-z][\w-]*[ \t]*=)(.*)$/i.exec(row)
  var legacy = /^(http-(?:request|response))[ \t]+("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\S+)[ \t]+(.+)$/i.exec(row)
  if (!legacy && (!named || !/(?:^|,)[ \t]*type[ \t]*=[ \t]*["']?http-(?:request|response)\b/i.test(named[1]))) return
  try {
    var options = SurgeScriptOptions(legacy ? legacy[3] : named[1])
    var phase = /^(?:http-)(request|response)$/i.exec(legacy ? legacy[1] : options.type)?.[1].toLowerCase()
    var pattern = (legacy ? legacy[2] : options.pattern ?? "").replace(/^(["'])(.*)\1$/, "$2")
    var path = ModuleScriptURL(options["script-path"] ?? "")
    if (!phase || !pattern || !path || /[\s\x00-\x1f\x7f]|^["']|["']$/.test(pattern) ||
        /[\s\x00-\x1f\x7f<>"']/.test(path)) NodeInvalid("Surge 脚本缺少可用的 URL 正则或脚本地址")
    var enabled = NodeBool(options.enabled ?? options.enable, true)
    if (!enabled && !moduleIssues && !preserveDisabled) return []
    var body = NodeBool(options["requires-body"], false)
    var converted = RuleNoteJoin(note, pattern + " url script-" + phase + "-" + (body ? "body" : "header") + " " + path)
    if (!enabled) return [RuleNoteMap(converted, body => body.replace(" url ", " -url "))]
    var changes = Object.keys(options).filter(key => !IgnoreScriptRuntimeOption(key) &&
      !/^(?:type|pattern|script-path|requires-body|enable|enabled|tag)$/.test(key) &&
      options[key] !== "" && (!/^(?:full-header-mode|debug)$/.test(key) || NodeBool(options[key], false)))
    if (changes.length) {
      report.changes.set(converted, {rule: original, critical: true,
        reason: "已导入脚本规则，需核对运行设置 " + changes.sort().join("、")})
    }
    return [converted]
  } catch (err) {
    report.failures.push({rule: original, reason: err.nodeReason || "无法读取 Surge 脚本参数"})
    return []
  }
}

function SCP2QX(subs, failures, raw) {
  var nrw = []
  var rw = ""
  var RewriteK = [" url 302", " url 307", " url reject", " url script", " url req", " url res", " url echo", " url-and-header 302", " url-and-header 307", " url-and-header reject", " url-and-header script", " url-and-header req", " url-and-header res", " url-and-header echo", " url jsonjq"] // quantumult X 类型 rewrite
  var rawSubs = subs.split("\n").map(x => x.trim())
  subs = rawSubs.map(x => x.replace(/\s+/g," "))
  //$notify("Script","",subs)
  for (var i = 0; i < subs.length; i++) {
    try {
      //$notify(i,"",subs[i])
      var NoteK = ["//", "#", ";"]; //排除注释项
      const notecheck = (item) => subs[i].indexOf(item) == 0
      const RewriteCheck = (item) => subs[i].indexOf(item) != -1 ; // quanx 重写判定
      if (!NoteK.some(notecheck) && !RewriteK.some(RewriteCheck)){
        if (IsJsonJQRewrite(rawSubs[i])) {
          rw = JsonJQRewrite2QX(rawSubs[i])
          if (rw != "") {
            nrw.push(rw)
          }
        } else if(subs[i].split(" ")[1] == "header-replace") { // rewrite header-replace 类型
          var pget = subs[i].split("header-replace")[1].split(":")[0].trim()
          var pgetn = subs[i].split("header-replace")[1].trim()
          rw = subs[i].split(" ")[0] + " url request-header " +"(.+\\r\\n)"+pget+":.+(\\r\\n) request-header " + "$1" + pgetn + "$2"
          nrw.push(rw)
        } else if(subs[i].indexOf(" _ reject") != -1) { // rewrite reject 类型(surge)
          rw = subs[i].split(" ")[0] + " url reject-200"
          nrw.push(rw)
        } else if(subs[i].split(" ").length == 2 && (/\s(reject)$/.test(subs[i]) || /\s(reject\-)/.test(subs[i]))){ // loon 类型？ http://xxx/yyy reject
          rw = subs[i].replace(" reject", " url reject")
          nrw.push(rw)
        }
      } else if(RewriteK.some(RewriteCheck)) {
        nrw.push(subs[i])
      }
    } catch (err) {
      failures.push({rule: raw, reason: "无法读取重写字段"})
    }
  }
  return nrw
}

// 合并旧式 Map Local 与脚本重写
function SGMD2QX(subs, failures, raw) {
    var nrw0 = LegacyMapLocal2QX(subs)
    var nrw1 = SCP2QX(subs, failures, raw)
    var nrwt = [...nrw0, ...nrw1]
    return nrwt
}

//Rewrite过滤，使用+连接多个关键词(逻辑"或"):in 为保留，out 为排除
function DisabledRewrite(row) {
  // 只转换原生 url 分隔符。url-and-header 无已确认的禁用语法，绝不能丢掉请求头条件。
  return RuleNoteMap(row, body => {
    var action = /^(\S+)[ \t]+-?url[ \t]+(\S+.*)$/i.exec(body)
    return action ? action[1] + " -url " + action[2] : ""
  })
}

function Rewrite_Filter(subs, Pin, Pout, report) {
    var Nlist = [];
    var noteK = ["//", "#", ";"];
    var dwrite = []
    var hostnameRows = []
    //$notify("S0","Content",subs)
    for (var i = 0; i < subs.length; i++) {
        var noteParts = RuleNoteSplit(subs[i].trim());
        subi = noteParts.body;
        if ((moduleIssues || preserveDisabled) && /^\S+\s+-url\s+\S+/.test(subi)) {
            Nlist.push(subs[i])
            continue
        }
        var isHostname = /^hostname\s*=/i.test(subi)
        if (subi != "" && (subi.indexOf(" url ")!=-1 || /^(?:host(?:-suffix|-keyword|-wildcard)?|ip-cidr|ip6-cidr|geoip|ip-asn|user-agent|final)\s*,/i.test(subi) || subi.indexOf(" url-and-header ")!=-1 || isHostname)) {
            const notecheck = (item) => subi.indexOf(item) == 0
            if (noteK.some(notecheck)) { // 注释项跳过 
                continue;
            } else if (isHostname) {
                hostnameRows.push(subs[i]);
            } else { //rewrite 部分
                var inflag = Rcheck(subi, Pin);
                var outflag = Rcheck(subi, Pout);
                if (outflag == 1 || inflag == 0) {
                    // 混合分流沿用独立禁用语法；带请求头条件的条目不能简化成短 reject。
                    var mixed = /^[a-z][\w-]*\s*,/i.test(subi)
                    if (preserveDisabled && !mixed) dwrite.push(DisabledRewrite(subs[i]))
                    else dwrite.push(RuleNoteJoin(noteParts.note, mixed ? "-" + subi : subi.replace(" url "," - ").replace(" url-and-header "," - ")))
                } else if (outflag == 0 && inflag != 0) { //out 未命中 && in 未排除
                    Nlist.push(RuleNoteJoin(noteParts.note, subi));
                } else if (outflag == 2 && inflag != 0) { //无 out 参数 && in 未排除
                    Nlist.push(RuleNoteJoin(noteParts.note, subi));
                }
            }
        }
    }

    var beforeRegex = Nlist.length
    var filtered = FilterRuleRegex(Nlist)
    if (preserveDisabled && (dwrite.length || filtered.length < beforeRegex) &&
        !filtered.some(row => /\s-?url(?:-and-header)?\s/i.test(RuleNoteBody(row)))) {
      // 正常筛选仍删除。仅在重写将被全部删空时，按原顺序保留可禁用的规则。
      var disabled = subs.map(DisabledRewrite).filter(Boolean)
      if (disabled.length) report.disabledFallback = disabled
      else if (!filtered.length && subs.some(row => /\surl-and-header\s/i.test(row))) report.noDisabledForm = true
    }
    Nlist = filtered
    report.filtered += dwrite.length + beforeRegex - Nlist.length
    var hostname = MergeRewriteHostnames(hostnameRows, report)
    if (hostname) Nlist.push(hostname)
    if (report.disabledFallback) {
      if (Phide != 1) Nlist = dwrite.filter(row => /^-[a-z][\w-]*\s*,/i.test(RuleNoteBody(row))).concat(Nlist)
      return report.disabledFallback.concat(Nlist)
    }
    if (Phide == 1) return Nlist
    if (preserveDisabled) {
      dwrite = dwrite.filter(Boolean)
      report.filtered -= dwrite.filter(row => /^\S+\s+-url\s+/.test(RuleNoteBody(row))).length
    }
    return [...dwrite, ...Nlist]
}

// 只回退到最后一个星号，不将外部通配符拼成多段贪婪正则。
function HostnameMatches(pattern, host) {
  var i = 0, j = 0, star = -1, retry = 0
  while (j < host.length) {
    if (pattern[i] == "*") { star = i++; retry = j }
    else if (pattern[i] == "?" || pattern[i] == host[j]) { i++; j++ }
    else if (star < 0) return false
    else { i = star + 1; j = ++retry }
  }
  while (pattern[i] == "*") i++
  return i == pattern.length
}

function MergeRewriteHostnames(rows, report) {
  if (!rows.length) return ""
  var prepend = [], append = [], needsReformat = false, invalidHost = ""
  function validHostname(host) {
    var address = host.replace(/^\[([^\]]+)\]$/, "$1")
    return IsRuleHostname(host) || address.includes(":") && IsBareIPv6(address)
  }
  function hostnameFailure(rule, reason) {
    report.hostnameFailures.push({rule, reason, critical: true})
  }

  for (var raw of rows) {
    var body = RuleNoteBody(raw).trim()
    var value = body.slice(body.indexOf("=") + 1).trim()
    var operator = /^%(APPEND|INSERT)%\s*/i.exec(value)
    if (operator) {
      needsReformat = true
      value = value.slice(operator[0].length)
    }
    if (/^%[^%\s]+%/.test(value)) {
      hostnameFailure(raw, "hostname 使用未识别的模块操作符")
      return ""
    }
    var names = []
    for (var name of value.split(",").map(name => name.trim()).filter(Boolean)) {
      var host = name.replace(/^-/, "")
      // 先识别完整 IPv6，避免把末段当作端口。
      if (!validHostname(host)) {
        var portHost = /^(\[[^\]\s]+\]|[^:\s]+):\d+$/.exec(host)
        if (!portHost || !validHostname(portHost[1])) {
          // 排除项不可静默消失，否则可能扩大通配主机的生效范围。
          if (name.startsWith("-")) {
            hostnameFailure(raw, "hostname 含无法识别的排除项")
            return ""
          }
          invalidHost ||= raw
          needsReformat = true
          continue
        }
        name = (name.startsWith("-") ? "-" : "") + portHost[1]
        needsReformat = true
      }
      names.push(name)
    }
    var target = operator && operator[1].toUpperCase() == "INSERT" ? prepend : append
    target.push({raw, names})
  }
  var seen = new Map(), merged = [], conflicts = new Set()
  for (var entry of prepend.reverse().concat(append)) {
    for (var name of entry.names) {
      var key = name.toLowerCase().replace(/^-/, "").replace(/\.$/, "")
      var excluded = name.startsWith("-")
      if (seen.has(key)) {
        var index = seen.get(key)
        if (excluded != merged[index].startsWith("-")) conflicts.add(index)
        if (excluded) merged[index] = name
        needsReformat = true
        continue
      }
      seen.set(key, merged.length)
      merged.push(name)
    }
  }
  // 同名冲突的排除项必须在可能命中的通配符前生效，其他主机保持相对顺序。
  if (conflicts.size) merged = merged.filter((_, i) => conflicts.has(i)).concat(merged.filter((_, i) => !conflicts.has(i)))
  if (invalidHost && !merged.length) {
    hostnameFailure(invalidHost, "hostname 含无法识别的主机名或模块参数")
    return ""
  }
  if (invalidHost && (Pntf0 == 1 || Pcnt)) hostnameFailure(invalidHost, "已保留可识别主机名，忽略无效项")
  if (!merged.length) return ""
  if (!Phin0 && !Phout0 && !Preg && !Pregout) {
    if (rows.length == 1 && !needsReformat) {
      return RuleNoteBody(rows[0]).trim().replace(/^hostname/i, "hostname")
    }
    return "hostname=" + merged.join(", ")
  }
  var kept = merged.filter(host => (!Phout0 || !Phout0.some(term => host.includes(term))) &&
    (!Phin0 || Phin0.some(term => host.includes(term))))
  kept = FilterRuleRegex(kept)
  // 保留通配范围内的例外，除非用户明确指定删除负项。
  var patterns = kept.filter(host => !host.startsWith("-") && /[*?]/.test(host))
  if (patterns.length && merged.some(host => host.startsWith("-"))) {
    var selected = new Set(kept)
    var matchers = patterns.map(pattern => pattern.toLowerCase().replace(/\.$/, ""))
    var exceptions = merged.filter(host => {
      if (!host.startsWith("-")) return false
      if (selected.has(host)) return true
      if (Phout0 && Phout0.some(term => term.startsWith("-") && host.includes(term))) return false
      var name = host.slice(1).toLowerCase().replace(/\.$/, "")
      return /[*?]/.test(name) || matchers.some(pattern => HostnameMatches(pattern, name))
    })
    kept = exceptions.concat(kept.filter(host => !host.startsWith("-")))
  }
  report.hostnameFiltered = merged.length - kept.length
  report.hostnameEmpty = report.hostnameFiltered > 0 && !kept.length
  return kept.length ? "hostname=" + kept.join(", ") : ""
}

//Rewrite 筛选的函数
function Rcheck(content, param) {
    var name = content.toUpperCase()
    if (param) {
        var flag = 0; //没命中
        const checkpara = (item) => name.indexOf(item.toUpperCase()) != -1;
        if (param.some(checkpara)) {
            flag = 1 //命中
        }
        return flag
    } else { //if param
        return 2
    } //无参数
}

function IsV2rayNRuleGroup(item) {
  return typeof item.enabled == "boolean" || typeof item.remarks == "string" || "ruleType" in item
}

function ReadV2rayNRules(body) {
  body = body.replace(/^(?:(?:#|;|\/\/)[^\n]*\n\s*)+/, "")
  // outboundTag 或与域名/IP 一起出现的 v2rayN 组字段区分于普通 JSON 数组。
  if (!body.startsWith("[")) return
  var hasOutbound = /"outboundTag"\s*:/.test(body)
  var hasMatchAndMetadata = /"(?:domain|ip)"\s*:/.test(body) && /"(?:enabled|remarks|ruleType)"\s*:/.test(body)
  if (!hasOutbound && !hasMatchAndMetadata) return
  try {
    var rules = JSON.parse(body)
    if (Array.isArray(rules) && rules.some(item => item && typeof item == "object" &&
        ("outboundTag" in item || (("domain" in item || "ip" in item) && IsV2rayNRuleGroup(item))))) return rules
  } catch (err) {
    if (/^\[\s*\{/.test(body)) return null
  }
}

function V2rayNRuleRows(rules, report) {
  var rows = []
  var supported = new Set(["id", "type", "remarks", "enabled", "ruleType", "outboundTag", "domain", "ip", "process"])
  var domainKinds = {domain: "host-suffix", full: "host", keyword: "host-keyword"}
  function skip(value, reason, compatibility = false) {
    report.failures.push({rule: JSON.stringify(value), reason, compatibility})
  }

  for (var item of rules) {
    if (!item || typeof item != "object" || Array.isArray(item) ||
        ("enabled" in item && typeof item.enabled != "boolean")) {
      skip(item, "v2rayN 规则对象或启用状态无效")
      continue
    }
    // v2rayN 将 ruleType=2 用于 DNS 规则。
    if (item.enabled === false || item.ruleType === 2 ||
        (typeof item.ruleType == "string" && /^(?:2|dns)$/i.test(item.ruleType))) continue
    var policy = item.outboundTag ?? "proxy"
    if (typeof policy != "string" || !ValidPolicy(policy) || /^["']|(?:^|\s)(?:#|\/\/)/.test(policy.trim())) {
      skip(item, "v2rayN 策略名称无效")
      continue
    }
    policy = policy.trim() || "proxy"
    if (policy == "block") policy = "reject"

    if (Object.keys(item).some(key => !supported.has(key) && item[key] != null && item[key] !== "" &&
        !(Array.isArray(item[key]) && item[key].length == 0))) {
      skip(item, "v2rayN 规则含端口、网络或其他无法等价保留的附加条件")
      continue
    }
    if (["domain", "ip", "process"].some(key => item[key] != null && !Array.isArray(item[key]))) {
      skip(item, "v2rayN 域名、IP 和进程字段须为数组")
      continue
    }
    if (!IsV2rayNRuleGroup(item) && ["domain", "ip", "process"].filter(key => item[key]?.length).length > 1) {
      report.failures.push({rule: JSON.stringify(item), critical: true,
        reason: "路由规则含多种匹配条件，缺少能确认 v2rayN 分组语义的字段"})
      continue
    }

    // v2rayN 依次把 domain、ip、process 展开为独立的路由规则。
    for (var value of item.domain ?? []) {
      if (typeof value == "string" && value.startsWith("#")) continue
      var match = typeof value == "string" && value === value.trim() && /^(?:(domain|full|keyword):)?([^:]+)$/.exec(value)
      var kind = match && (match[1] || "keyword")
      var host = match && match[2]
      if (match && (kind == "keyword" ? /^[\p{L}\p{N}\p{M}_.-]+$/u.test(host) :
          IsRuleHostname(host) && !/[*?]/.test(host))) {
        rows.push(domainKinds[kind] + ", " + host + ", " + policy)
      } else skip(value, "v2rayN 域名匹配无效或无法等价转换")
    }
    var ips = item.ip ?? []
    if (ips.some(value => typeof value == "string" && value.startsWith("!"))) {
      skip(ips, "v2rayN 反向 IP 匹配无法等价转换")
    } else {
      for (var value of ips) {
        var converted = typeof value == "string" && value === value.trim() &&
          /^[0-9a-f:./]+$/i.test(value) && RuleListEntry(value, false, policy)
        if (converted && /^ip6?-cidr,/.test(converted)) rows.push(converted)
        else skip(value, "v2rayN IP 地址或 CIDR 无效，或引用了外部 IP 数据集")
      }
    }
    if (item.process?.length) skip(item.process, "v2rayN 进程匹配无法转换", true)
  }
  return rows
}

//分流规则转换及过滤(in&out)，可用于 surge 及 quanx 的 rule-list
function FilterResourceRows(text, report) {
  // JSON 规则数组和 payload 复用逐行转换，不把嵌套对象或换行文本拼成新规则。
  if (/^\s*\[\s*"/.test(text) || /^\s*\{/.test(text) && /"payload"\s*:/.test(text)) {
    try {
      var data = JSON.parse(text)
      var list = Array.isArray(data) ? data : data.payload
      if (Array.isArray(list) && list.some(item => typeof item == "string")) {
        return list.map(item => {
          if (typeof item == "string" && !/[\r\n]/.test(item)) return item
          report.failures.push({rule: JSON.stringify(item), reason: "列表条目缺少单行规则"})
          return null
        })
      }
    } catch (err) {} // 按普通文本继续
  }
  // 普通逐行规则不需要 YAML 解析。只展开明确的 payload 数组，不拆分规则内部的逗号。
  if (/^(?:[ \t]*(?:#[^\r\n]*)?\r?\n)*[ \t]*payload:[ \t]*/.test(text) &&
      (/^[ \t]*payload:[ \t]*\[/m.test(text) || /^[ \t]*-[ \t]+['"][^,\r\n]+,/m.test(text))) {
    try {
      var yaml = new YAML()
      var rows = yaml.parse(text)?.payload
      if (!yaml.errors.length && Array.isArray(rows) &&
          rows.every(row => typeof row == "string" && row && !/[\r\n]/.test(row))) {
        return rows.map(row => row.startsWith(".") && !row.includes(",") ? '"' + row + '"' : row)
      }
    } catch (err) {} // 非标准订阅继续逐行处理
  }
  return text.split("\n")
}

function Rule_Handle(subs, Pout, Pin, report) {
  var active = []
  var disabled = []
  var hasExclude = Pout && Pout != ""
  for (var i = 0; i < subs.length; i++) {
    // null 是在展开规则集时未能保留的条件，按原顺序阻断其后的兜底。
    if (subs[i] === null) { report.missingCondition = true; continue }
    var raw = subs[i].replace(/\r$/, "")
    var row = subs[i].trim().replace(/^\s*-\s/g, "").trim()
    if (IsRuleMetadata(row)) continue
    // 某些 classical 列表逐行引用完整规则，单独引用的域名仍按列表语义处理。
    if (row[0] == '"' || row[0] == "'") {
      row = row.replace(/^(['"])([a-z][\w-]*\s*,.*?)\1\s*(?:#.*)?$/i, "$2")
    }
    var children = /^OR\s*,/i.test(RuleNoteBody(row)) && SimpleRuleOR(row)
    if (children) for (var child of children) addRule(child, raw)
    else addRule(row, raw)
  }
  function addRule(row, raw) {
    var converted = Rule_Policy(row, report, raw, typec == "filter-domain-set")
    if (!converted) return
    var body = RuleNoteBody(converted)
    var original = typec == "filter-list" ? body : RuleNoteBody(row)
    var excluded = hasExclude && Pout.some(term => original.includes(term))
    var included = !Pin || Pin.some(term => body.includes(term))
    if (excluded || !included) {
      report.filtered++
      // 同时使用 in/out 时，仅保留 out 对应的禁用规则。
      if (excluded || !hasExclude) disabled.push(RuleNoteMap(converted, body => "-" + body))
    } else {
      active.push(converted)
    }
  }
  var nlist = Phide == 1 ? active : [...disabled, ...active]
  var mode = ruleInterfaceModes[Number(Pfcr) - 1]
  if (!mode && !Pvia) return nlist
  var converted = nlist.map(item => RuleNoteMap(item, body => {
    if (/^-?final\s*,/i.test(body)) return body
    // 保留原生附加项及行首说明。
    var fields = body.split(",").map(field => field.trim())
    if (fields.length < 3) return body
    var options = fields.slice(3).filter(option =>
      !(mode && ruleInterfaceModes.includes(option.toLowerCase())) &&
      !(Pvia && ruleViaInterface.test(option))
    )
    if (mode) options.push(mode)
    if (Pvia) options.push("via-interface=" + (Pvia == 0 ? "%TUN%" : Pvia))
    return fields.slice(0, 3).concat(options).join(", ")
  }))
  return CarryRuleChanges(nlist, converted, report)
}

function IsShadowrocketRuleSet(row) {
  return /^rule-set[ \t]*,/i.test(RuleNoteBody(row.trim()))
}

function StripReferenceModifiers(fields) {
  while (fields.length > 3 && /^(?:no-resolve|extend(?:ed)?-matchi(?:n)?g)$/i.test(
      UnquoteRuleField(fields[fields.length - 1]).replace(/_/g,"-"))) fields.pop()
}

function ShadowrocketRuleSets(rows, report, originals) {
  var refs = rows.filter(row => row && IsShadowrocketRuleSet(row))
  if (!refs.length) return rows
  var local = rows.filter(row => row && !IsShadowrocketRuleSet(row))
  var reason = local.some(row => !IsRuleMetadata(row)) ? "RULE-SET 与本地规则混排，需按原顺序手动添加" :
    (Pin0 || Pout0 || Preg || Pregout || Preplace.length || Ppolicyset.length || Pfcr || Pvia) ?
      "RULE-SET 含需逐条应用的资源参数，请手动添加" : ""
  if (!reason) {
    var urls = new Set()
    var entries = []
    for (var row of refs) {
      var fields = SplitRuleFields(RuleNoteBody(row.trim()))
      if (fields) StripReferenceModifiers(fields)
      var url = fields && fields.length == 3 ? UnquoteRuleField(fields[1]) : ""
      var policy = fields && fields.length == 3 ? Ppolicy || UnquoteRuleField(fields[2]) : ""
      var entry = ResourceRemoteEntry(url, "规则集-" + (entries.length + 1))
      if (!entry || /\{\{\{[^{}]+\}\}\}/.test(url) || !policy || !ValidPolicy(policy) || UnresolvedRulePolicy(policy) || /["'\\]/.test(policy) || urls.has(url)) {
        reason = "RULE-SET 地址或策略无法安全保留，或引用重复，请按原顺序手动添加"
        break
      }
      urls.add(url)
      entries.push(entry + ", force-policy=" + policy)
    }
    if (!reason) report.ruleSets = entries
  }
  if (reason) {
    for (var ref of originals || refs) report.failures.push({rule: ref, reason, critical: true})
    return rows.map(row => row && IsShadowrocketRuleSet(row) ? null : row)
  }
  return local
}

// 同策略的域名 OR 可按原顺序展开。遇到附加条件时保留原规则交给现有拒转逻辑。
function SimpleRuleOR(row) {
  var parts = RuleNoteSplit(row.trim())
  var group = /^OR\s*,\s*\(\s*(\([^()]+\)(?:\s*,\s*\([^()]+\))+)\s*\)\s*(?:,\s*([^,()]+))?$/i.exec(parts.body)
  if (!group || group[2] && !ValidPolicy(group[2])) return
  var children = [...group[1].matchAll(/\(([^()]+)\)/g)].map(child => SplitRuleFields(RuleAlias(child[1].trim())))
  // 一层 OR 的每个分支都能表示才按原序展开。任一子项不支持时保留整组失败语义。
  if (!children.every(fields => {
    if (!fields || fields.length != 2) return false
    var value = UnquoteRuleField(fields[1])
    if (/^(?:ip-cidr6?|ip6-cidr)$/i.test(fields[0])) return !!RuleCIDR(value)
    return /^(?:domain|host)(?:-(?:suffix|keyword))?$/i.test(fields[0]) &&
      IsRuleHostname(value) && !/[*?]/.test(value)
  })) return
  return children.map(fields => RuleNoteJoin(parts.note, fields.join(", ") + (group[2] ? ", " + group[2].trim() : "")))
}

function SplitRuleFields(row) {
  var fields = [], start = 0, end = row.length, quote = ""
  var regex = ruleRegexLine.test(row)
  for (var i = 0; i < end; i++) {
    var char = row[i]
    if (quote) {
      if (char == "\\") i++
      else if (char == quote) quote = ""
    } else if (char == ",") {
      fields.push(row.slice(start, i).trim())
      start = i + 1
    } else if ((char == '"' || char == "'") && !row.slice(start, i).trim()) {
      quote = char
    } else if (regex && fields.length == 1 && char == "\\") {
      i++
    } else if (regex && fields.length == 1 && (char == "[" || char == "{")) {
      // 正则字符类和量词内的逗号属于匹配表达式。
      var atom = (char == "[" ? /^\[(?:\\.|[^\]\\])*\]/ : /^\{\d+,\d*\}/).exec(row.slice(i))
      if (atom) i += atom[0].length - 1
    } else if ((char == "#" || char == ";" && !regex && i > start || row.startsWith("//", i)) && (i == start || /\s/.test(row[i - 1]))) {
      end = i
    }
  }
  if (quote) return null
  fields.push(row.slice(start, end).trim())
  return fields
}

function UnquoteRuleField(field) {
  return field.replace(/^(["'])([\s\S]*)\1$/, "$2")
}

// 缺省策略未填写时保留其它可用规则，不把占位符写进分流或远程 RULE-SET。
function UnresolvedRulePolicy(value) {
  return !Ppolicy && /\{\{\{[^{}]+\}\}\}|\$\{[^{}]+\}/.test(value)
}

function NormalizeRulePolicy(policy) {
  return /^(?:reject-tinygif|reject-drop)$/i.test(policy) ? "reject" : policy
}

function DomainRegexRejectPattern(pattern) {
  var startsAtHost = pattern.startsWith("^")
  var endsAtHost = pattern.endsWith("$")
  var body = pattern.slice(startsAtHost ? 1 : 0, endsAtHost ? -1 : undefined)
  var tokens = body.match(/\(\?:|\[\^?(?:\\[.dw]|[a-z0-9_.-])+\]|\\[.dw]|\{\d+(?:,\d*)?\}|[a-z0-9_.()|*+?-]/gi)
  if (!tokens || tokens.join("") != body) return ""
  try { new RegExp(body, "u") }
  catch { return "" }

  var hostChar = "[a-z0-9_.-]"
  var depth = 0, hostPattern = ""
  for (var token of tokens) {
    if (token == "(" || token == "(?:") depth++
    else if (token == ")") depth--
    else if (token == "|" && depth == 0 && (startsAtHost || endsAtHost)) return ""
    // 通配符和字符类只消耗主机字符，避免把端口、路径或查询值当成主机。
    if (token == ".") hostPattern += hostChar
    else if (token.startsWith("[") || /^\\[dw]$/.test(token)) hostPattern += "(?:(?=" + hostChar + ")" + token + ")"
    else hostPattern += token
  }
  var prefix = startsAtHost ? "" : hostChar + "*"
  var suffix = endsAtHost ? "" : hostChar + "*"
  return "^https?://(?i:" + prefix + "(?:" + hostPattern + ")" + suffix + ")(?::[0-9]+)?(?:[/?#]|$)"
}

function IsMixedRule(row) {
  return /^(?:(?:host|domain)(?:-[\w-]+)?|ip-cidr6?|ip6-cidr|ip-asn|geoip|user-agent|process-name|process-path|dest-port|src-port|dst-port|src-ip-cidr|rule-set|final)\s*,\s*\S/i.test(row) ||
    /^(?:AND|OR|NOT)\s*,\s*\(/i.test(row)
}

function RuleAlias(row) {
  if (!/^(?:match|(?:domain|host|ip6?|url|user)_)/i.test(row)) return row
  return row.replace(/^(match|(?:domain|host|ip6?|url|user)_[a-z0-9]+)(?=\s*,)/i,
    kind => /^match$/i.test(kind) ? "final" : kind.replace("_", "-"))
}

function Rule_Policy(content, report, raw = content, exactDomain = false) {
  content = content.startsWith("{#") ? RuleNoteMap(content, RuleAlias) : RuleAlias(content)
  var final = /^final\s*,/i.test(RuleNoteBody(content))
  if (final && report.missingCondition) {
    report.failures.push({rule: raw, reason: "前置条件未导入，未保留后续兜底策略", compatibility: true})
    return ""
  }
  var result = ConvertRule(content, report, raw, exactDomain)
  if (!result && !final) report.missingCondition = true
  return result
}

function ConvertRule(content, report, raw, exactDomain) {
  var parts = RuleNoteSplit(content)
  var body = parts.body
  function skip(reason, critical = false) {
    report.failures.push({rule: raw, reason, critical})
    return ""
  }
  if (/^(?:AND|OR|NOT)\s*,/i.test(body)) return skip("逻辑组合规则无法直接转换，拆开会改变匹配条件", true)
  var fields = SplitRuleFields(body)
  if (!fields) return skip("分流字段引号未闭合")
  if (fields.length == 1) {
    if (typeU == "clash-domain") {
      var value = UnquoteRuleField(fields[0]).split("#", 1)[0].trim()
      fields[0] = value.startsWith(".") ? "*" + value : value
      exactDomain = !value.startsWith("+.")
    }
    var listRule = RuleListEntry(fields[0], exactDomain)
    return listRule ? RuleNoteJoin(parts.note, listRule) : skip("无法识别为分流规则、域名或 IP 地址")
  }

  while (fields.length > 2 && !fields[fields.length - 1]) fields.pop()
  var kind = UnquoteRuleField(fields[0])
  var match = UnquoteRuleField(fields[1])
  if (/^process-name$/i.test(kind) && match) {
    report.failures.push({rule: raw, reason: "PROCESS-NAME 暂无可靠的 Quantumult X 转换", compatibility: true})
    return ""
  }
  var urlRegex = /^url-regex$/i.test(kind)
  var domainRegex = /^domain-regex$/i.test(kind)
  if (kind.toLowerCase() == "final") {
    if (UnresolvedRulePolicy(match)) return skip("请为分流填写策略参数")
    if (fields.length != 2 || !match || match.includes(",")) return skip("FINAL 规则需要一个有效策略")
    return RuleNoteJoin(parts.note, kind + ", " + (Ppolicy || NormalizeRulePolicy(match)))
  }
  if (/\{\{\{[^{}]+\}\}\}/.test(match)) return skip("分流匹配字段含未解析的参数")
  if (!urlRegex && !/^(?:domain(?:-suffix|-keyword|-wildcard|-regex)?|host(?:-suffix|-keyword|-wildcard)?|ip-cidr6?|ip6-cidr|ip-asn|geoip|user-agent)$/i.test(kind)) {
    return skip("当前解析器没有此分流类型的可靠转换", true)
  }
  var modifier = /^(?:no-resolve|pre-matching|extended-matching|extend-matching|extend-matchig)$/i
  var tail = fields.slice(2).filter(part => !modifier.test(UnquoteRuleField(part).replace(/_/g, "-")))
  // URL-REGEX 单独作为重写规则集时沿用既有的缺省拒绝动作。
  var policy = tail.length ? UnquoteRuleField(tail[0]) : IsLoonPlugin() ? "DIRECT" :
    urlRegex && flag == 2 ? "REJECT" : "Shawn"
  var options = tail.slice(1)
  if (UnresolvedRulePolicy(policy)) return skip("请为分流填写策略参数")
  if (!match || !policy) return skip("分流缺少匹配内容或有效策略")
  if ((!urlRegex && !domainRegex && match.includes(",")) || policy.includes(",")) return skip("含逗号的分流字段无法安全转换", true)
  if (domainRegex && /^\^?(?:[a-z0-9_-]|\\\.|\.\*?)+\$?$/i.test(match)) {
    // 简单域名正则可转为 host-wildcard。保留两端的匹配边界。
    var wildcard = match.replace(/^\^|\$$/g, "").replace(/\\\.|\.\*|\./g, token => token == "\\." ? "." : token == ".*" ? "*" : "?")
    kind = "host-wildcard"
    match = ((match[0] == "^" ? "" : "*") + wildcard + (match.endsWith("$") ? "" : "*")).replace(/\*+/g, "*")
  } else if (urlRegex || domainRegex) {
    var reject = /^reject$/i.test(NormalizeRulePolicy(Ppolicy || policy))
    if (reject && !options.length) {
      var pattern = urlRegex ? match : DomainRegexRejectPattern(match)
      if (/^[\x21-\x7e]+$/.test(pattern) && !/^[*+?]/.test(pattern)) {
        if (flag == 2) return RuleNoteJoin(parts.note, pattern + " url reject-200")
        report.rewriteRequired = true
      }
    }
    report.ignoredRegex = true
    return ""
  }
  if (options.some(option => !ruleInterfaceModes.includes(option.toLowerCase()) && !ruleViaInterface.test(option))) {
    return skip("分流参数数量或附加参数无法识别，未擅自删除未知条件", true)
  }
  kind = kind.replace(/^ip-cidr6/i, "ip6-cidr").replace(/^domain/i, "host")
  if (/^(?:ip-cidr|ip6-cidr)$/i.test(kind)) {
    var cidr = RuleCIDR(match)
    if (!cidr) return skip("IP 地址或前缀长度无效")
    kind = cidr.ipv6 ? "ip6-cidr" : /^ip-cidr$/i.test(kind) ? kind : "ip-cidr"
    match = cidr.value
  }
  if (/^host(?:-suffix)?$/i.test(kind)) match = match.replace(/^([^:\s]+):\d+$/, "$1")
  if (/^host-suffix$/i.test(kind)) {
    match = match.replace(/^\+?\./, "")
    if (!match) return skip("分流缺少匹配内容或有效策略")
  }
  return RuleNoteJoin(parts.note, [kind, match, Ppolicy || NormalizeRulePolicy(policy)].concat(options).join(", "))
}

// 将纯列表、Clash domain provider 和显式 domain-set 条目写成分流规则。
function IsRuleHostname(domain) {
  return domain.length <= 254 && /^(?:[\p{L}\p{N}\p{M}_*?-]{1,63}\.)*[\p{L}\p{N}\p{M}_*?-]{1,63}\.?$/u.test(domain)
}

function RuleCIDR(value) {
  var address = value.split("/")
  var ip = address[0].replace(/^\[([^\]]+)\]$/, "$1")
  var ipv6 = ip.includes(":") && IsBareIPv6(ip)
  if (!ipv6 && (ip != address[0] || !IsIPv4(ip))) return
  var bits = ipv6 ? 128 : 32
  var prefix = address[1] ?? String(bits)
  if (address.length > 2 || !/^\d{1,3}$/.test(prefix) || Number(prefix) > bits) return
  return {ipv6, value: ip + "/" + prefix}
}

function RuleListEntry(field, exactDomain, policy = Ppolicy || "Shawn") {
  var quoted = /^['"]/.test(field)
  var value = quoted ? UnquoteRuleField(field) : field.split("#", 1)[0].trim()
  var cidr = RuleCIDR(value)
  if (cidr) return (cidr.ipv6 ? "ip6-cidr, " : "ip-cidr, ") + cidr.value + ", " + policy
  if (/^\d+(?:\.\d+){3}$/.test(value)) return ""
  var leadingDot = value.startsWith(".")
  var domain = value.replace(/^\+?\./, "")
  if (quoted && leadingDot && !exactDomain) domain = "*." + domain
  var wildcard = /[*?]/.test(domain)
  if (!exactDomain && !leadingDot && !domain.includes(".") && domain.toLowerCase() != "localhost") return ""
  if (!IsRuleHostname(domain)) return ""
  var kind = wildcard ? "host-wildcard" : exactDomain && !leadingDot ? "host" : "host-suffix"
  return kind + ", " + domain + ", " + policy
}

// 按顺序应用策略映射。每个正则在读取参数时编译一次。
function policy_sets(rows, mappings) {
  for (var {pattern, value} of mappings) rows = rows.map(row => filter_set(row, pattern, value))
  return rows
}

function filter_set(row, pattern, policy) {
  return RuleNoteMap(row, body => {
    var fields = body.split(",")
    var policyField = /^-?final\s*$/i.test(fields[0]) ? 1 : 2
    if (fields.length > policyField && (pattern.test(fields[1].trim()) || policyField == 2 && pattern.test(fields[2].trim()))) {
      fields[policyField] = policy
    }
    return fields.join(",")
  })
}

function ReplaceReg(rows, replacements) {
  for (var {pattern, value} of replacements) {
    rows = rows.map(item => flag == 2 || flag == 3
      ? RuleNoteMap(item, body => body.replace(pattern, value))
      : item.replace(pattern, value))
  }
  return rows
}

// read parameters 2026-05-17
function Reality_Handle(options) {
  var fields = []
  if (options.pbk) fields.push("reality-base64-pubkey=" + TLSHostValue(options.pbk))
  if (options.sid) fields.push("reality-hex-shortid=" + TLSHostValue(options.sid))
  if (options.flow == "xtls-rprx-vision" || options.xtls == "2") fields.push("vless-flow=xtls-rprx-vision")
  return fields.join(", ")
}

// 只排除节点名称中的重写标记，不能把实际的 URL 重写当成 HTTP 代理。
function NodeNameHasRewriteToken(row) {
  var at = row.search(/ url(?:-and-header)? /)
  if (at < 0) return false
  var head = row.slice(0, at).trimStart()
  if (/^[a-z][\w+.-]*:\/\//i.test(head)) return /#|[?&](?:remarks?|tag)=/i.test(head)
  if (/^(?:shadowsocks|vmess|vless|trojan|anytls|http|socks5|hysteria2|mieru)\s*=/i.test(head) &&
      /,\s*tag\s*=/i.test(head)) return true
  return !head.includes("=") && (isSurge(row) || IsLoonNode(row) || ExtendedNodeLine(row))
}

// 明文或已解码的混合订阅。
function Subs2QX(subs, Pudp, Ptfo, Pcert0, PTls13, sources = [], normalized = false) {
    var structured = Array.isArray(subs)
    var list0 = structured ? subs : subs.split("\n")
    var QuanXK = ["shadowsocks=", "trojan=", "vmess=", "http=","socks5=", "vless=", "anytls="];
    var SurgeK = ["=ss,", "=vmess,", "=trojan,", "=http,", "=https,", "=custom,", "=socks5", "=socks5-tls","=anytls","=wireguard,","=tuic,"];
    var QXlist = [];
    var convertedFormat = ["Clash", "Surge", "QuanX"].includes(type0) ? type0 : typec == "server-sip008" ? "SIP008" : ""
    var decoded = typec == "server-b64"
    for (var i = 0; i < list0.length; i++) {
        var node = ""
        var record = structured ? list0[i] : null
        var raw = record ? sources[i].raw : list0[i].replace(/\r$/, "")
        if (decoded && !ExtendedNodeLine(raw)) {
          list0[i] = list0[i].replace(/&gt;/g, ">").replace(/&lt;/g, "<")
        }
        var row = record ? "" : list0[i].trim()
        if (!record && (row.length <= 3 || /^[;\/#\[]/.test(row))) continue
        var uri = /^([a-z][\w+.-]*):\/\//i.exec(row)
        if (uri) {
          var scheme = uri[1].toLowerCase()
          if (scheme == "socks5") scheme = "socks"
          if (scheme == "socks5-tls") scheme = "ssocks"
          if (scheme != uri[1]) list0[i] = row = scheme + row.slice(uri[1].length)
        }
        if (!uri && !record && IsTailscaleProxy(row)) {
          hasTailscale = true
          continue
        }
        var hy2Kind = HY2LineKind(row)
        var rocket = !uri && typec == "server-shadowrocket" && ShadowrocketProxyKind(row)
        var loon = !uri && !rocket && IsLoonNode(row, typec == "server-loon")
        var format = uri ? "URI" : convertedFormat || (rocket ? "Shadowrocket" : loon ? "Loon" : hy2Kind == "surge" ? "Surge" : "QuanX")
        var source = sources[i] || {format, raw}
        if (hy2Kind) {
          node = LoonProfileEndpoint(HY2Convert(hy2Kind, list0[i], source), source)
          if (node) {
            if (!PRelay && source.tlsAdjustment) nodeOutputSources[QXlist.length] = source
            QXlist.push(node)
          }
          continue
        }
        var mieruKind = MieruLineKind(row)
        if (mieruKind) {
          node = LoonProfileEndpoint(MieruConvert(mieruKind, list0[i], source), source)
          if (node) {
            if (!PRelay && source.tlsAdjustment) nodeOutputSources[QXlist.length] = source
            QXlist.push(Palpn ? ALPN_Handle(node, Palpn) : node)
          }
          continue
        }
        if (record || !row.includes(" url ") || NodeNameHasRewriteToken(row)) {
            var type = record ? "vmess" : list0[i].split("://")[0].trim()
            var sourceType = record ? "vmess" : uri ? uri[1] : (list0[i].match(/^[^=]+=\s*([a-z][\w-]*)\s*,/i) || [])[1] || list0[i].split("=")[0].trim()
            var skippedBefore = PNS
            var listi = record ? "" : list0[i].replace(/ /g, "")
            var tag0 = uri && (/[?&]tag=([^&#]+)/.exec(row.split("#", 1)[0]) || [])[1]
            list0[i] = (type=="ssr") ? list0[i].split(/#|,|，/)[0] : list0[i] // 2023-04-18 remove type == "vmess" ||
            const NodeCheck = (item) => listi.toLowerCase().indexOf(item) != -1;
            const NodeCheck1 = (item) => listi.toLowerCase().indexOf(item) == 0;
            try {
                if (record) {
                    node = V2QX(record, Ptfo, Pcert0, PTls13, source)
                } else if (rocket) {
                    node = ShadowrocketProxyLine(row, rocket, source)
                } else if (loon) {
                    node = Loon2QX(row, source)
                    if (node && PTls13 == 1) node = QX_TLS(node, Pcert0, PTls13)
                } else if (type == "vmess") {
                    var share = ReadShareURI(row)
                    var payload = share.address.trim()
                    if (share.encoded && /^\{/.test(payload)) {
                        node = V2QX(JSON.parse(payload.replace(/&gt;/g, ">").replace(/&lt;/g, "<")), Ptfo, Pcert0, PTls13, source)
                    } else if (share.encoded && payload.includes("over-tls=") && /^[^=]+=[^,]+,/.test(payload)) {
                        node = VQ2QX(row, Pudp, Ptfo, Pcert0, PTls13)
                    } else if (payload.includes("@")) {
                        node = ShadowrocketShareNode(type, row, share, source)
                    }
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "socks" || type == "ssocks") {
                    node = ShadowrocketShareNode(type, row, ReadShareURI(row), source)
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "ssr") {
                    node = SSR2QX(list0[i], Pudp, Ptfo)
                    node = tag0 ? URI_TAG(node, tag0) : node
                } else if (type == "ss") {
                    node = SS2QX(row, Pudp, Ptfo, source)
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (type == "ssd") {
                    node = SSD2QX(list0[i], Pudp, Ptfo)
                } else if (type == "trojan") {
                    node = row.split(/[?#]/, 1)[0].includes("@") ? DirectShareNode(type, row, source) :
                      ShadowrocketShareNode(type, row, ReadShareURI(row), source)
                    if (node && tag0) node = URI_TAG(node, tag0)
                } else if (/^https?$/i.test(type)) {
                    var proxy = HttpProxyParts(row)
                    if (!proxy) {
                      NodeSkip(sourceType, "HTTP(S) 链接未包含可识别的代理地址", false, source)
                      continue
                    }
                    node = HPS2QX(row, proxy, Ptfo, Pcert0, PTls13)
                } else if (type == "vless" && version<821) {
                  NodeSkip("vless", "需要 Quantumult X build 821+", true, source)
                  continue
                } else if (type == "vless" ) { // version 150 support vless 
                  node=DirectShareNode(type, row, source)
                } else if (type == "anytls") { // 2026-04-15 tls 类型支持
                  if (version <914) {
                    NodeSkip("anytls", "需要 Quantumult X build 914+", true, source)
                    continue
                  } else {
                    node=DirectShareNode(type, row, source)
                  }
                } else if (QuanXK.some(NodeCheck1)) { // QuanX type 
                    var native = normalized ? row : isQuanX(list0[i], source)[0]
                    if (native) node = QX_TLS(native, Pcert0, PTls13, source.format == "QuanX")
                } else if (SurgeK.some(NodeCheck) ) { // Surge type, 第2为端口号
                    if (!uri) source.format = "Surge"
                    var surge = Surge2QX(list0[i], undefined, raw)[0]
                    if (surge) node = QX_TLS(surge, Pcert0, PTls13)
                } else if (/^STATUS\=/i.test(listi)) { // 订阅流量元数据
                  Rocket_flow(listi)
                  continue
                } else {
                  if (uri || /^(?:wireguard|tuic)\s*=/i.test(list0[i].trim())) {
                    NodeSkip(sourceType, unsupportedProtocolMessage, true, source)
                  }
                  continue
                }
            } catch (err) {
                if (PNS == skippedBefore) NodeSkip(sourceType, err.nodeReason || "无法读取节点字段", !!err.nodeReason, source)
                continue
            }
            if (!node || Array.isArray(node) && !node.some(Boolean)) {
                if (PNS == skippedBefore) NodeSkip(sourceType, "无法读取节点字段", false, source)
                continue
            }
            for (var candidate of Array.isArray(node) ? node : [node]) {
                if (!candidate) continue
                try {
                    if (Paead != "") candidate = AeadVmess(candidate, Paead)
                    if (Phost != "") candidate = HOST_Handle(candidate, Phost)
                    if (Pobfs != "") candidate = OBFS_Handle(candidate, Pobfs)
                    if (Psession != "") candidate = Session_Handle(candidate, Psession)
                    if (Palpn != "") candidate = ALPN_Handle(candidate, Palpn)
                    candidate = ApplyNodePins(candidate, source)
                    if (Pudp != 0) candidate = XUDP(candidate, Pudp)
                    if (Ptfo != 0) candidate = XTFO(candidate, Ptfo)
                    candidate = LoonProfileEndpoint(candidate, source)
                    if (candidate) {
                      if ((!PRelay && source.tlsAdjustment) || (candidate.startsWith("vmess=") &&
                          candidate.includes("chacha20-poly1305"))) nodeOutputSources[QXlist.length] = source
                      QXlist.push(candidate)
                    }
                } catch (err) {
                    NodeSkip(sourceType, err.nodeReason || "无法处理节点参数", !!err.nodeReason, source)
                }
            }
        }
    }
    return QXlist;
}

// Vmess Aead  关闭-默认开启
function AeadVmess(cnt, aeadp) {
  return /^vmess\s*=/.test(cnt) ? SetNodeField(cnt, "aead", aeadp != -1) : cnt
}

//新版本tls 的检验（存在sha256 参数时）
function TLS_Check(cnt) {
  if (!QXNodeField(cnt, "tls-cert-sha256") && !QXNodeField(cnt, "tls-pubkey-sha256")) return cnt
  if (QXNodeField(cnt, "reality-base64-pubkey")) NodeInvalid("REALITY 和 TLS 证书指纹不能同时设置")
  var verification = QXNodeField(cnt, "tls-verification")
  if (verification && TLSCertDomainValue(verification) == "false") {
    NodeInvalid("关闭证书验证会使 SHA-256 指纹失效")
  }
  return verification === undefined ? cnt.replace(/,\s*tag\s*=/, ", tls-verification=true, tag=") : cnt
}

// 保留原生或转换后的证书设置，只有明确的资源参数才覆盖它。
function QX_TLS(cnt, Pcert0, PTls13, preserveVerificationDefault = false) {
  cnt = cnt.replace(/(,\s*tag)\s*=/g, "$1=")
  var sourceVerification = QXNodeField(cnt, "tls-verification")
  var override = TLSCertDomainValue(Pcert0)
  if (sourceVerification !== undefined) {
    var verification = override || TLSCertDomainValue(sourceVerification)
    if (!verification) NodeInvalid(version < 938 && sourceVerification.includes(".")
      ? "TLS 校验域名需要 Quantumult X build 938+" : "TLS 证书校验值无效")
    if (verification != sourceVerification) {
      cnt = cnt.replace(/(,\s*tls-verification\s*=\s*)[^,]*/i, (_, field) => field + verification)
    }
  } else if ((preserveVerificationDefault ? override : !QXNodeField(cnt, "reality-base64-pubkey")) &&
      (HasTLSTransport(cnt) || override && /^(?:trojan|anytls)\s*=/i.test(cnt))) {
    var cert = TLSCertParam(Pcert0)
    cnt = cnt.replace(/,\s*tag=/, ", " + cert + ", tag=")
  }
  if (PTls13 == 1 && (QXNodeField(cnt, "tls13") !== undefined || HasTLSTransport(cnt))) {
    cnt = SetNodeField(cnt, "tls13", true)
  }
  if (!/^(shadowsocks|trojan|vmess|vless|anytls)/.test(cnt.trim())) {
    cnt = SetNodeField(cnt, "udp-relay", false)
  }
  return cnt
}

//将sip008格式的订阅转换成quanx格式
function SIP2QuanX(content, sources = []) {
  var input = JSON.parse(content)
  var servers = Array.isArray(input) ? input : input && input.version === 1 && input.servers
  if (!Array.isArray(servers)) NodeInvalid("无法读取 SIP008 的 servers 列表")
  nodeCounts.emptyList = servers.length == 0
  if (!Array.isArray(input) && Number.isSafeInteger(input.bytes_used) && input.bytes_used >= 0) {
    payloadInfo = FlowInfo(input.bytes_used, input.bytes_remaining, undefined,
      input.expire_date < 1e11 ? input.expire_date : undefined)
  }
  var records = FlowNodeRecords(content, "servers")
  var exact = records.length == servers.length
  return servers.map((server, index) => {
    var source = {format: "SIP008", raw: exact ? records[index] : JSON.stringify(server), fields: !exact}
    try {
      if (!server || !LegacyNodeValue(server.password) || !LegacyNodeValue(server.method)) {
        NodeInvalid("认证字段或加密方式缺失或无效")
      }
      var endpoint = NodeHost(server.server) + ":" + NodePort(server.server_port)
      var options = ""
      if (server.plugin || server.plugin_opts) {
        if (server.plugin && !/^(?:obfs-local|simple-obfs|obfs)$/.test(server.plugin) ||
            typeof server.plugin_opts != "string") {
          NodeInvalid("无法等价转换 SIP008 的插件")
        }
        var fields = NodeFields(server.plugin_opts.replace(/;/g, ",").replace(/,$/, ""), false)
        if (!/^(?:http|tls)$/.test(fields.obfs) ||
            Object.keys(fields).some(key => key != "obfs" && key != "obfs-host") ||
            fields["obfs-host"] !== undefined && !NodeHostname(fields["obfs-host"])) {
          NodeInvalid("无法等价转换 SIP008 的插件选项")
        }
        options = Object.keys(fields).map(key => key + "=" + fields[key]).join(", ")
      }
      var name = ClashNameFix(server.remarks).replace(/[\r\n]/g, " ")
      sources.push(source)
      return "shadowsocks= " + [endpoint, "password=" + server.password, "method=" + server.method, options,
        "tag=" + name].filter(Boolean).join(", ")
    } catch (err) {
      return NodeSkip("ss", err.nodeReason || "无法读取 SIP008 节点字段", !!err.nodeReason, source)
    }
  }).filter(Boolean).join("\n")
}

//http=example.com:443, username=name, password=pwd, over-tls=true, tls-host=example.com, tls-verification=true, tls13=true, fast-open=false, udp-relay=false, tag=http-tls-02
//HTTPS 类型 URI 转换成 QUANX 格式
function HPS2QX(uri, proxy, Ptfo, Pcert0, PTls13) {
  var fields = [proxy.endpoint]
  if (proxy.user) fields.push("username=" + proxy.user, "password=" + proxy.secret)
  var query = uri.split("#", 1)[0].split("?").slice(1).join("?")
  if (proxy.tls) {
    fields.push("over-tls=true", TLSCertParam(Pcert0, TLSFromURI(uri)), "tls13=" + (PTls13 == 1))
    var match = /(?:^|&)(?:peer|sni)=([^&]*)/i.exec(query)
    if (match && match[1]) fields.push("tls-host=" + TLSHostValue(decodeURIComponent(match[1])))
  }
  var name = (/(?:^|&)tag=([^&]+)/i.exec(query) || [])[1] || proxy.tag ||
    (/(?:^|&)remarks?=([^&]+)/i.exec(query) || [])[1] || proxy.endpoint
  name = getValue(() => decodeURIComponent(name), name).replace(/[\r\n\u0085\u2028\u2029]/g, " ").replace(/,/g, "，")
  fields.push("fast-open=" + (Ptfo == 1), "tag=" + name)
  return "http=" + fields.join(", ")
}

//quantumult 格式的 vmess URI 转换
function VQ2QX(subs, Pudp, Ptfo, Pcert0, PTls13) {
  var server = String(Base64.decode(subs.replace("vmess://", "").trim()).split("\u0000")[0])
  var node = ""
  var ip = "vmess=" + server.split(",")[1].trim() + ":" + server.split(",")[2].trim() + ", " + "method=aes-128-gcm, " + "password=" + server.split(",")[4].split("\"")[1] + ", "
  var tag = "tag=" + server.split("=")[0]
  var tfo = subs.indexOf("tfo=1") != -1 ? "fast-open=true, " : "fast-open=false, "
  var udp = Pudp == 1 ? "udp-relay=false, " : "udp-relay=false, "; // 不支持 vmess 类型 udp
  node = ip + tfo + udp
  var obfs = ""
  if (server.indexOf("obfs=") == -1) { // 非 ws/http 类型
    obfs = server.indexOf("over-tls=true") != -1 ? "obfs=over-tls, " : "" //over-tls
    var host = server.indexOf("tls-host") != -1 ? "obfs-host=" + server.split("tls-host=")[1].split(",")[0] + ", " : ""
    obfs = obfs + host
  } else if (server.indexOf("obfs=ws") != -1) {
    obfs = server.indexOf("over-tls=true") != -1 ? "obfs=wss, " : "obfs=ws, " //ws,wss 类型
    var uri = server.indexOf("obfs-path=") != -1 ? "obfs-uri=" + server.split("obfs-path=")[1].split("\"")[1] + ", " : "obfs-uri=/, "
    obfs = obfs + uri
    var host = server.indexOf("obfs-header=") != -1 ? "obfs-host=" + server.split("obfs-header=\"Host:")[1].split("[")[0].trim() + ", " : ""
    obfs = obfs + host
  } else if (server.indexOf("obfs=http") != -1) {
    obfs = "obfs=http, "
    var uri = server.indexOf("obfs-path=") != -1 ? "obfs-uri=" + server.split("obfs-path=")[1].split("\"")[1] + ", " : "obfs-uri=/, "
    obfs = obfs + uri
    var host = server.indexOf("obfs-header=") != -1 ? "obfs-host=" + server.split("obfs-header=\"Host:")[1].split("[")[0].trim() + ", " : ""
    obfs = obfs + host
  }
  if (obfs.indexOf("obfs=over-tls") != -1 || obfs.indexOf("obfs=wss") != -1) {
    var cert = TLSCertParam(Pcert0, TLSFromURI(subs) || "true") + ", "
    var tls13 = PTls13 == 1 ? "tls13=true, " : ""
    obfs = obfs + cert + tls13
  }
  node = node + obfs + tag
  return node
}


function ReadShareURI(row) {
  row = row.replace(/\r$/, "")
  var parts = /^[a-z][\w+.-]*:\/\/([^?#\r\n]+)(?:\?([^#\r\n]*))?(?:#([^\r\n]*))?$/i.exec(row)
  if (!parts) NodeInvalid("节点分享链接格式无效")
  var encoded = !parts[1].includes("@") && !/:\d+\/?$/.test(parts[1])
  var address = encoded ? Base64.decode(parts[1], true).replace(/\u0000+$/, "") : parts[1]
  return {address, encoded, query: parts[2], fragment: parts[3]}
}

function ShadowrocketShareNode(protocol, row, share, source) {
  var socks = protocol == "socks" || protocol == "ssocks"
  var {address, encoded} = share
  var at = address.lastIndexOf("@")
  var endpoint = /^(\[[^\]]+\]|[^:/@\s]+):(\d+)\/?$/.exec(address.slice(at + 1))
  if (!endpoint || at < 0 && !socks) NodeInvalid("分享链接缺少有效的服务器、端口或认证")
  var userinfo = at < 0 ? "" : address.slice(0, at)
  var separator = protocol == "trojan" && !/^(?:none|auto):/i.test(userinfo) ? -1 : userinfo.indexOf(":")
  var user = separator < 0 ? "" : userinfo.slice(0, separator)
  var secret = userinfo.slice(separator + 1)
  if (!encoded) {
    user = decodeURIComponent(user)
    secret = decodeURIComponent(secret)
  }
  var options = NodeQuery(share.query, false)
  var name = decodeURIComponent(share.fragment || "") || options.remarks || options.remark ||
    (protocol == "vless" && options.tag) || (socks ? endpoint[1] : (protocol == "vless" ? " [vless]" : "") + endpoint[1] + ":" + endpoint[2])
  return ShadowrocketNode({protocol, host: NodeHost(endpoint[1]), port: NodePort(endpoint[2]),
    name, user, secret, options, uri: row}, source)
}

function ShadowrocketProxyKind(row) {
  var match = /^(?![#;\/\[])[^=\r\n]+\s*=\s*(vmess|vless)\s*,[^,\r\n]+,[ \t]*\d+[ \t]*,/i.exec(row.trim())
  return match && /,[ \t]*password[ \t]*=/i.test(row) && !/,[ \t]*username[ \t]*=/i.test(row) ? match[1].toLowerCase() : ""
}

function ShadowrocketProxyLine(row, protocol, source) {
  if (protocol == "vless" && version < 821) return NodeSkip(protocol, "需要 Quantumult X build 821+", true, source)
  var equal = row.indexOf("=")
  var [, host, port, ...fields] = SplitLoonFields(row.slice(equal + 1), "Shadowrocket")
  var options = ReadLoonOptions(fields, "Shadowrocket")
  options.obfsparam ??= options["obfs-host"]
  options.tls ??= options["over-tls"]
  var verification = TLSFromSkipVerify(options.insecure ?? options.allowinsecure ?? options["skip-cert-verify"],
    options.vcn ?? options["server-cert-verify-name"])
  return ShadowrocketNode({protocol, host: NodeHost(host), port: NodePort(port), name: row.slice(0, equal).trim(),
    user: options.method ?? "", secret: options.password ?? "", options, verification}, source)
}

function ShadowrocketNode(node, source) {
  var {protocol, host, port, name, user, secret, options} = node
  var socks = protocol == "socks" || protocol == "ssocks"
  if (/[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(name) ||
      [user, secret].some(value => value && (!LegacyNodeValue(value) || /tag\s*=/i.test(value)))) {
    NodeInvalid("分享节点名称或认证字段无法安全表示")
  }
  var network = NodeTransport(options.obfs || options.network || options.type)
  var secureWS = !socks && network == "wss"
  var requiredTLS = protocol == "ssocks" || protocol == "trojan"
  var security = (options.security || "").toLowerCase()
  if (security && !/^(?:none|tls|reality)$/.test(security)) NodeInvalid("分享节点的安全层无法等价转换")
  var tls = secureWS || NodeBool(options.tls, requiredTLS || security == "tls" || security == "reality" || !!options.pbk)
  if (requiredTLS && !tls) NodeInvalid("节点协议与关闭 TLS 的参数冲突")
  var sni = tls ? TLSHostValue(options.peer || options.sni) : ""
  if (sni.toLowerCase() == "off") NodeInvalid("当前目标格式无法保留禁用 SNI 的设置")
  var fields = [(socks ? "socks5" : protocol) + "=" + host + ":" + port]
  var reality
  var verification
  if (socks) {
    if (secret && !user || user && !secret) NodeInvalid("SOCKS 认证字段不完整")
    if (user) fields.push("username=" + user, "password=" + secret)
    if (tls) fields.push("over-tls=true")
    if (sni) fields.push("tls-host=" + sni)
  } else {
    if (!secret || !LegacyNodeValue(secret)) NodeInvalid("分享节点缺少认证字段")
    if (protocol == "vmess") {
      var cipher = user.toLowerCase()
      if (!cipher || cipher == "auto") cipher = "aes-128-gcm"
      if (!["none", "aes-128-gcm", "chacha20-poly1305", "chacha20-ietf-poly1305"].includes(cipher)) {
        NodeInvalid("VMess 加密方式无法等价转换")
      }
      fields.push("method=" + cipher)
      var aid = options.alterid ?? options.aid
      if (aid !== undefined && !/^\d+$/.test(aid)) NodeInvalid("VMess Alter ID 无效")
      if (aid === undefined || Number(aid) !== 0) fields.push("aead=false")
    } else if (protocol == "vless") {
      if (user && !/^(?:none|auto)$/i.test(user)) NodeInvalid("VLESS 加密方式无法等价转换")
      fields.push("method=none")
    }
    fields.push("password=" + secret)
    var ws = secureWS || network == "ws"
    var http = network == "http"
    if (!ws && !http && !/^(?:tcp|raw|none)$/.test(network) || http && (tls || protocol == "trojan")) {
      return NodeTransportSkip(protocol, network, source)
    }
    var wsHost = options.obfsparam || options.wshost || options.host
    if (wsHost && wsHost.startsWith("{")) {
      wsHost = ClashTransportHost(JSON.parse(wsHost), "WebSocket")
    }
    if (options.pbk !== undefined || options.sid !== undefined || security == "reality") {
      reality = ClashReality({type: protocol, tls, server: host, servername: sni, sni, network: ws ? "ws" : "tcp",
        "reality-opts": {"public-key": options.pbk, "short-id": options.sid}}, "Shadowrocket", wsHost)
      sni = reality.sni
      fields.push(reality.fields)
    }
    if (protocol == "vless") {
      if (options.flow && options.flow != "xtls-rprx-vision" ||
          options.xtls && !/^[02]$/.test(options.xtls)) NodeInvalid("VLESS 流控模式无法等价转换")
      if (options.flow || options.xtls == "2") fields.push("vless-flow=xtls-rprx-vision")
    }
    if (ws || http) {
      fields.push("obfs=" + (http ? "http" : tls ? "wss" : "ws"))
      var obfsHost
      if (tls && !reality && !options.pcs && !options.pinsha256) {
        var wss = ShareWebSocketTLS(sni, wsHost, node.uri ? TLSFromURI(node.uri) : node.verification, Pcert0, source, protocol)
        obfsHost = wss.host
        verification = wss.verification
      } else {
        obfsHost = tls ? TLSWebSocketHost(sni, wsHost) : TLSHostValue(wsHost)
      }
      if (obfsHost) fields.push("obfs-host=" + obfsHost)
      var path = options.path || options.wspath || options["obfs-uri"] || "/"
      fields.push(SharePathField(path))
    } else if (tls) {
      var trojan = protocol == "trojan"
      fields.push(trojan ? "over-tls=true" : "obfs=over-tls")
      var tlsHost = sni || TLSHostValue(wsHost)
      if (tlsHost) fields.push((trojan ? "tls-host=" : "obfs-host=") + tlsHost)
    }
    fields.push("udp-relay=" + (protocol != "vmess" && NodeBool(options.udp, false)))
  }
  if (tls && !reality) {
    fields.push(TLSCertParam(Pcert0, verification ?? (node.uri ? TLSFromURI(node.uri) : node.verification)))
    if (PTls13 == 1) fields.push("tls13=true")
  }
  fields.push("fast-open=" + NodeBool(options.tfo, false), "tag=" + name)
  return fields.join(", ")
}

function SharePathField(path) {
  if (typeof path != "string" || !LegacyNodeValue(path) || /\s/.test(path)) {
    NodeInvalid("WebSocket 或 HTTP 路径无法安全表示")
  }
  return "obfs-uri=" + (path.startsWith("/") ? path : "/" + path)
}

// v2rayN JSON 与 URI 使用同一个节点转换。
function V2QX(record, Ptfo, Pcert0, PTls13, source) {
  if (typeof record?.id != "string" || !LegacyNodeValue(record.id)) {
    NodeInvalid("v2rayN VMess 节点字段或 UUID 无效")
  }
  var host = NodeHost(record.add)
  var port = NodePort(record.port)
  var label = record.ps ?? ""
  var name = getValue(() => decodeURIComponent(label), label)
  if (typeof label != "string" || /[\x00-\x1f\x7f\u0085\u2028\u2029]/.test(name)) {
    NodeInvalid("v2rayN VMess 节点名无法安全表示")
  }
  if (["host", "path"].some(key => record[key] != null && record[key] !== "" && !NodeSafeValue(record[key]))) {
    NodeInvalid("v2rayN VMess Host 或路径无法安全表示")
  }
  var cipher = String(record.scy ?? "").trim().toLowerCase()
  if (cipher === "" || cipher === "auto") cipher = "aes-128-gcm"
  if (!["none", "aes-128-gcm", "chacha20-poly1305", "chacha20-ietf-poly1305"].includes(cipher)) {
    NodeInvalid("v2rayN VMess 加密方式无法等价转换")
  }
  var obfs = Fobfs(record, Pcert0, PTls13, source)
  if (obfs == "NOT-SUPPORTTED") return NodeTransportSkip("vmess", record.net, source)
  var fields = ["vmess=" + host + ":" + port, "method=" + cipher, "password=" + record.id]
  if (obfs) fields.push(obfs)
  fields.push("fast-open=" + (Ptfo == 1), "udp-relay=false", "aead=" + (!record.aid || record.aid == "0"), "tag=" + name)
  return fields.join(", ")
}

// Vmess obfs 参数
function Fobfs(jsonl, Pcert0, PTls13, source) {
  var obfsi = [];
  var cert = Pcert0;
  var network = NodeTransport(jsonl.net)
  var headerType = String(jsonl.type ?? "").trim().toLowerCase()
  var security = String(jsonl.tls ?? "").trim().toLowerCase()
  if (!/^(?:tls|none|true|false|1|0|yes|no|on|off)?$/.test(security)) NodeInvalid("v2rayN VMess 安全层无法等价转换")
  var tls = network == "wss" || /^(?:tls|true|1|yes|on)$/.test(security)
  if (network == "wss") network = "ws"
  if (tls && headerType == "http" && (network == "tcp" || network == "none")) {
    NodeInvalid("当前目标格式无法同时保留 VMess HTTP 混淆和 TLS")
  }
  if (tls && jsonl.pcs) NodeInvalid("v2rayN 证书链指纹无法等价转换为 Quantumult X 叶证书指纹")
  var verification = TLSFromSkipVerify(jsonl.allowInsecure ?? jsonl.insecure, tls ? jsonl.vcn : undefined)
  var sni = tls && jsonl.sni ? TLSHostValue(jsonl.sni) : ""
  var wss = tls && network == "ws" ? ShareWebSocketTLS(sni, jsonl.host, verification, cert, source, "vmess") : null
  var tcert = TLSCertParam(cert, wss ? wss.verification : verification)
  var alpn = tls ? TLSALPNList(jsonl.alpn) : ""
  if (alpn) tcert += ", tls-alpn=" + alpn
  if (sni && (!NodeHostname(sni) || sni.toLowerCase() == "off")) NodeInvalid("v2rayN VMess SNI 无效或无法等价转换")
  tls13 = PTls13 == 1 ? "tls13=true" : "tls13=false"
  if (network == "ws" && tls) {
    obfs0 = "obfs=wss, " + tcert + ", " + tls13 + ", ";
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "obfs-uri=/";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    var wsHost = wss.host
    host0 = wsHost ? "obfs-host=" + wsHost + ", " : "";
    obfsi.push(obfs0 + host0 + uri0)
    return obfsi.join(", ")
  } else if (network == "ws") {
    obfs0 = "obfs=ws";
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "obfs-uri=/";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    host0 = jsonl.host && jsonl.host != "" ? "obfs-host=" + jsonl.host + ", " : "";
    obfsi.push(obfs0, host0 + uri0);
    return obfsi.join(", ")
  } else if (tls && (network == "tcp" || network == "none")) { // 过滤掉 h2/http 等类型
    obfs0 = "obfs=over-tls, " + tcert + ", " + tls13;
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    var handshakeHost = sni || jsonl.host
    host0 = handshakeHost ? ", obfs-host=" + handshakeHost : "";
    obfsi.push(obfs0 + host0)
    return obfsi.join(", ")
  } else if ((network == "tcp" || network == "none") && headerType == "http"){
    obfs0 = "obfs=http";
    uri0 = jsonl.path && jsonl.path != "" ? "obfs-uri=" + jsonl.path : "obfs-uri=/";
    uri0 = uri0.indexOf("uri=/")!=-1 ? uri0:uri0.replace("uri=","uri=/")
    host0 = jsonl.host && jsonl.host != "" ? "obfs-host=" + jsonl.host + ", " : "";
    obfsi.push(obfs0, host0 + uri0);
    return obfsi.join(", ")
  } else if (network != "tcp" && network != "none"){ // 过滤掉 h2/http 等类型
    return "NOT-SUPPORTTED"
  } else if (headerType && headerType != "none" && headerType != "vmess") {
    return "NOT-SUPPORTTED"
  } else {return ""}
}

function TLSALPNList(value) {
  if (value == null || value === "" || Array.isArray(value) && !value.length) return ""
  if (version < 712) NodeInvalid("ALPN 需要 Quantumult X build 712+")
  var parts = typeof value == "string" ? value.split(",") : value
  if (!Array.isArray(parts) || parts.some(part => typeof part != "string")) NodeInvalid("ALPN 格式无效")
  return parts.map(part => {
    var protocol = part.trim()
    if (!/^[\x21-\x7e]{1,255}$/.test(protocol)) NodeInvalid("ALPN 格式无效")
    return protocol.length.toString(16).padStart(2, "0") +
      Array.from(protocol, char => char.charCodeAt(0).toString(16)).join("")
  }).join("")
}

//对.的特殊处理(in/out & rename中)
function Dot2(cnt) {
    cnt = cnt ? cnt.replace(/\\\./g, "这是个点") : ""
    return cnt
}

function ToDot(cnt) {
    cnt = cnt ? cnt.replace(/这是个点/g, ".") : ""
    return cnt
}

function FilterRuleRegex(rows) {
    if (!Preg && !Pregout) return rows
    return rows.filter(row => {
      var body = RuleNoteBody(row)
      return (!Preg || Preg.test(body)) && (!Pregout || !Pregout.test(body))
    })
}

// 判断节点过滤的函数
function CompileNodeKeywords(terms) {
  if (!terms) return
  var groups = terms.map(term => Dot2(term).split(".").map(part => ToDot(part).toUpperCase()))
  return name => groups.some(group => group.every(word => name.includes(word)))
}

function FilterScript(servers, script) {
    try {
        const tools = Tools();
        const load = new Function("$", script + "\n;return filter;");
        const include = load(tools)(tools.getNodeInfo(servers));
        if (Array.isArray(include) && include.length === servers.length &&
            Array.from(include).every(value => typeof value === "boolean" || value === 0 || value === 1)) {
            return include;
        }
        nodeIssues.push("脚本筛选失败" + noticeSeparator + "sfilter 需为每个节点返回布尔值或 0/1。");
    } catch (err) {
        nodeIssues.push("脚本筛选失败，请检查 sfilter 参数。");
    }
}

//a.c.com:0031:origin:aes-256-gcm:plain:pwdpwd/?obfsparam=&remarks=xxxx
//SSR 类型 URI 转换 quanx 格式
function SSR2QX(subs, Pudp, Ptfo) {
    var nssr = []
    var cnt = Base64.decode(subs.split("ssr://")[1].replace(/-/g, "+").replace(/_/g, "/")).split("\u0000")[0]
    var obfshost = '';
    var oparam = '';
    if (cnt.split(":").length <= 8) { //排除难搞的 ipv6 节点
        type = "shadowsocks=";
        ip = cnt.split(":")[0] + ":" + cnt.split(":")[1];
        pwd = "password=" + Base64.decode(cnt.split("/?")[0].split(":")[5].replace(/-/g, "+").replace(/_/g, "/")).split("\u0000")[0];
        mtd = "method=" + cnt.split(":")[3];
        obfs =cnt.split(":")[4]!= "plain"? "obfs=" + cnt.split(":")[4] : ""; //plain?
        ssrp = cnt.split(":")[2] != "origin"? "ssr-protocol=" + cnt.split(":")[2] : ""; //origin?
        if (cnt.indexOf("obfsparam=") != -1 && obfs != "") {
            obfshost = cnt.split("obfsparam=")[1].split("&")[0] != "" ? "obfs-host=" + Base64.decode(cnt.split("obfsparam=")[1].split("&")[0].replace(/-/g, "+").replace(/_/g, "/")).split(",")[0].split("\u0000")[0] : ""
        }
        if (cnt.indexOf("protoparam=") != -1) {
            oparam = cnt.split("protoparam=")[1].split("&")[0] != "" ? "ssr-protocol-param=" + Base64.decode(cnt.split("protoparam=")[1].split("&")[0].replace(/-/g, "+").replace(/_/g, "/")).split(",")[0].split("\u0000")[0]  : ""
        }
        tag = "tag=" + (Base64.decode(cnt.split("remarks=")[1].split("&")[0].replace(/-/g, "+").replace(/_/g, "/"))).split("\u0000")[0]
        pudp = Pudp == 1 ? "udp-relay=true" : "udp-relay=false";
        ptfo = Ptfo == 1 ? "fast-open=true" : "fast-open=false";
        nssr.push(type + ip, pwd, mtd, obfs , obfshost, oparam, ssrp, pudp, ptfo, tag)
        QX = nssr.filter(Boolean).join(", ")
    } else { QX = "" }
    return QX;
}

// ⟦2026-11-20 11:03⟧ Hysteria2 build 965+：四种输入共用校验和输出，失败只记录脱敏原因。
function HY2Type(type) {
  return typeof type == "string" && /^(?:hysteria2|hy2)$/i.test(type)
}

function HY2LineKind(row) {
  var line = row.trim()
  if (/^(?:hysteria2|hy2):\/\//i.test(line)) return "uri"
  if (/^(?:[a-z][\w+.-]*:\/\/|[#;\[])/i.test(line)) return ""
  if (/^[^=\r\n]+=\s*hysteria2\s*,\s*[^,\s]+\s*,/i.test(line)) return IsLoonNode(line) ? "loon" : "surge"
  return /^hysteria2\s*=/i.test(line) ? "quanx" : ""
}

function MieruLineKind(row) {
  var line = row.trim()
  if (/^mierus?:\/\//i.test(line)) return "uri"
  if (/^(?![#;\/\[])[^=\r\n]+=\s*mieru\s*,/i.test(line)) return "loon"
  return /^mieru\s*=/i.test(line) ? "quanx" : ""
}

function ExtendedNodeLine(row) {
  return HY2LineKind(row) || MieruLineKind(row)
}

function ExtendedClashType(type) {
  return HY2Type(type) || typeof type == "string" && /^mieru$/i.test(type)
}

function NodeSubscriptionPayload(content) {
  var text = content.trim().replace(/^(?:[ \t]*(?:[#;]|\/\/[ \t])[^\n]*\n)+/, "")
  var compact = text.replace(/\s/g, "")
  var nextLine = text.indexOf("\n")
  // 兼容旧式首行说明，仅在说明含 Base64 之外的字符时跳过该行。
  if (nextLine >= 0 && /[^A-Za-z0-9+/_=\s-]/.test(text.slice(0, nextLine))) {
    compact = text.slice(nextLine + 1).replace(/\s/g, "")
  }
  return /^[A-Za-z0-9+/_-]+={0,2}$/.test(compact) && compact.replace(/=+$/, "").length % 4 != 1 ? compact : ""
}

function IsVMessShareRecord(item) {
  return item && typeof item == "object" && !Array.isArray(item) &&
    "add" in item && "port" in item && "id" in item &&
    (item.v === 2 || item.v === "2" || "ps" in item && "net" in item)
}

function ReadVMessShareJSON(content) {
  var text = content.trim().replace(/^(?:(?:#|;|\/\/)[^\n]*\n\s*)+/, "")
  if (!/^[\[{]/.test(text) || !/"add"\s*:/.test(text)) return null
  try {
    var input = JSON.parse(text)
    var records = Array.isArray(input) ? input : [input]
    return records.some(IsVMessShareRecord) ? records : null
  } catch (err) {
    return null
  }
}

function VMessShareRecords(records) {
  var nodes = []
  for (var item of records) {
    var source = {format: "v2rayN JSON", raw: JSON.stringify(item)}
    if (!IsVMessShareRecord(item)) {
      NodeSkip("vmess", "v2rayN VMess 节点字段或 UUID 无效", true, source)
      continue
    }
    nodes.push(item)
    preparedNodeSources.push(source)
  }
  return nodes
}

function NodeSubscriptionRow(row) {
  row = row.trim()
  return ExtendedNodeLine(row) || /^[a-z][\w+.-]*:\/\//i.test(row) ||
    /^(?:shadowsocks|vmess|vless|trojan|anytls|http|socks5|wireguard|tuic)\s*=/i.test(row) ||
    isSurge(row) || IsLoonNode(row) || IsTailscaleProxy(row)
}

// 重写可带分流。只在显式 relay 且有节点来源时沿用旧用法，模块仍按重写处理。
function RewriteRelaySource(text) {
  if (Pdst == "rewrite" || typeU == "module") return false
  if (typeU == "nodes" || typeU == "list" || typeU == "clash") return true
  // [Proxy] 与 [Rule] 并存的配置仍可作为节点来源，不把其中的网站规则当作中转规则。
  var rows = text.split("\n")
  if (rows.some(row => /^\s*hostname\s*=/i.test(row) ||
      rewriteProfileSection.test(row) && !/^\s*\[(?:filter(?:_local)?|rule)\]/i.test(row) ||
      /[ \t]-?url(?:-and-header)?[ \t]/i.test(row) && !NodeNameHasRewriteToken(row))) return false
  if (/^[ \t]*["']?(?:proxy-providers|proxies|proxy-groups)["']?[ \t]*:/m.test(text) ||
      /^\s*[\[{]/.test(text) && /"(?:outbounds|endpoints|servers|server_port|proxies|proxy-providers|add)"\s*:/.test(text)) return true
  return rows.some(row => /^\s*https?:\/\//i.test(row) ? HttpProxyParts(row) : NodeSubscriptionRow(row)) ||
    !!ExtendedClashSnippet(text) || !!NodeSubscriptionPayload(text)
}

function DecodeNodeSubscription(payload) {
  var content = SeparateTailscaleSection(Base64.decode(payload, true))
  var outbounds = ReadOutboundJSON(content)
  if (outbounds) return {outbounds}
  var snippet = ExtendedClashSnippet(content)
  if (snippet || /^[ \t]*["']?(?:proxies|proxy-providers)["']?[ \t]*:/m.test(content) ||
      /^\s*\{[\s\S]*"(?:proxies|proxy-providers)"\s*:/.test(content)) {
    return {clash: snippet || content, raw: content}
  }
  var vmessRecords = ReadVMessShareJSON(content)
  if (vmessRecords) return vmessRecords
  var hasNode = content.split("\n").some(NodeSubscriptionRow)
  return hasNode || hasTailscale || ReadLoonProfile(content) ? content : ""
}

function ExtendedClashSnippet(content) {
  var text = content.trim().replace(/^(?:#[^\n]*\n\s*)+/, "")
  if (!/^(?:[-{\[]|(?:name|type|server|port)\s*:)/.test(text) ||
      !/["']?type["']?\s*:\s*["']?(?:hysteria2|hy2|mieru|ssr?|vmess|vless|trojan|anytls|http|socks5)\b/i.test(text)) return ""
  if (/^[{\[]/.test(text)) {
    try {
      var input = JSON.parse(text)
      var nodes = Array.isArray(input) ? input : [input]
      if (nodes.some(node => node && (ExtendedClashType(node.type) || node.server && node.port)) &&
          nodes.every(node => node && typeof node.type == "string")) return JSON.stringify({proxies: nodes})
      return ""
    } catch (err) {}
  }
  if (!/["']?\bserver["']?\s*:/.test(text) ||
      !/["']?\bport["']?\s*:/.test(text)) return ""
  if (/^-\s+/.test(text)) return "proxies:\n" + text
  if (/^\{[\s\S]+\}$/.test(text)) return "proxies:\n  - " + text
  if (/^(?:name|type|server|port)\s*:/.test(text) && !/^(?:proxies|rules|proxy-providers)\s*:/m.test(text))
    return "proxies:\n  - " + text.replace(/\n/g, "\n    ")
  return ""
}

// 完整配置仅在分流入口读取 rules。只取相关段，避免节点密码进入分流诊断。
function ClashRoutingDocument(text) {
  if (!/^[ \t]*(?:rules|"rules"|'rules')[ \t]*:/m.test(text) && !/^\s*\{[\s\S]*"rules"\s*:/.test(text)) return
  var config
  if (text.trimStart().startsWith("{")) {
    try { config = JSON.parse(text) } catch (err) { return }
    if (/tailscale/i.test(text)) ClashTailPolicies(config)
  } else {
    var sections = text.split(/^(?=[^\s#-][^\r\n:]*:)/m)
    if (/tailscale/i.test(text)) {
      var proxies = sections.filter(part => /^["']?(?:proxies|proxy-providers|proxy-groups)["']?[ \t]*:/.test(part)).join("\n")
      try { ClashTailPolicies(new YAML().parse(proxies)) } catch (err) {} // 代理段异常不阻断分流
    }
    var relevant = sections.filter(part => /^["']?(?:rules|rule-providers)["']?[ \t]*:/.test(part)).join("\n")
    if (!relevant) return
    var yaml = new YAML()
    try { config = yaml.parse(relevant) } catch (err) { config = null }
    if (!config || yaml.errors.length) {
      // 单个损坏的 provider 或列表项不应导致整个配置失效。只恢复 rules 段的同级条目。
      var ruleSections = sections.filter(part => /^["']?rules["']?[ \t]*:/.test(part))
      var providerText = sections.filter(part => /^["']?rule-providers["']?[ \t]*:/.test(part)).join("\n")
      function readSection(part) {
        var reader = new YAML()
        try {
          var result = reader.parse(part)
          if (!reader.errors.length) return result
        } catch (err) {}
      }
      var failedRows = new Map()
      var rules = ruleSections.length == 1 && readSection(ruleSections[0])?.rules
      if (!Array.isArray(rules) && ruleSections.length == 1 && /^["']?rules["']?[ \t]*:[ \t]*(?:#[^\r\n]*)?\r?\n/.test(ruleSections[0])) {
        rules = []
        var indent
        for (var line of ruleSections[0].split(/\r?\n/).slice(1)) {
          if (/^\s*(?:#|$)/.test(line)) continue
          var item = /^([ \t]*)-[ \t]+(.+)$/.exec(line)
          if (item && indent === undefined) indent = item[1]
          if (!item || item[1] !== indent) {
            // 多行条件不截取第一行，避免丢失限制。
            if (rules.length && /^\s/.test(line)) rules[rules.length - 1] = null
            else rules.push(null)
            failedRows.set(rules.length - 1, line.trim())
            continue
          }
          var value = item[2].trim()
          if (/^["']/.test(value)) value = readSection("rules:\n  - " + value)?.rules?.[0]
          if (typeof value == "string" && /^[a-z][\w-]*\s*,/i.test(value)) rules.push(value)
          else {
            failedRows.set(rules.length, item[2])
            rules.push(null)
          }
        }
      }
      if (!Array.isArray(rules) || !rules.some(row => typeof row == "string")) NodeInvalid("Clash 分流配置结构无效，请检查 rules 和 rule-providers")
      config = {rules, failedRows, "rule-providers": providerText && readSection(providerText)?.["rule-providers"]}
    }
  }
  if (Array.isArray(config?.rules) && (!config.rules.length || config.rules.some(row => typeof row == "string"))) return config
}

function ClashRoutingRows(config, report) {
  var providers = config["rule-providers"] || {}
  var rows = [], refs = [], references = []
  function skip(rule, reason) {
    rows.push(null)
    report.failures.push({rule, reason, critical: true})
  }
  for (var [index, rule] of config.rules.entries()) {
    if (typeof rule != "string" || /[\r\n]/.test(rule)) {
      skip(config.failedRows instanceof Map && config.failedRows.get(index) || "rules", "无法读取此条 Clash 分流规则")
      continue
    }
    if (!IsShadowrocketRuleSet(rule)) {
      rows.push(rule.replace(/^MATCH\s*,/i, "final,"))
      continue
    }
    if (TailRuleSet(rule, report)) { rows.push(null); continue }
    var fields = SplitRuleFields(rule)
    var provider = fields && Object.prototype.hasOwnProperty.call(providers, fields[1]) && providers[fields[1]]
    if (fields) StripReferenceModifiers(fields)
    if (!fields || !fields[2] || !ValidPolicy(fields[2]) || UnresolvedRulePolicy(fields[2]) || fields.slice(3).some(key => !/^no[-_]resolve$/i.test(key))) {
      skip(rule, "RULE-SET 含无法保留的附加条件")
      continue
    }
    var policy = fields[2]
    if (provider && typeof provider == "object") {
      provider = {...provider}
      for (var key of ["type", "behavior", "format"]) {
        if (typeof provider[key] == "string") provider[key] = provider[key].trim().toLowerCase()
      }
    }
    if (!provider || !["classical","domain","ipcidr"].includes(provider.behavior) ||
        provider.format && !["yaml","text"].includes(provider.format)) {
      skip(rule, "未找到对应的文本规则集，二进制 MRS 需先转换")
    } else if (provider.type == "inline" && Array.isArray(provider.payload)) {
      for (var value of provider.payload) {
        if (typeof value != "string" || /[\r\n]/.test(value)) { skip(rule, "内联规则集条目无效"); continue }
        if (provider.behavior == "classical") {
          var parts = SplitRuleFields(value)
          if (!parts || parts.length < 2 || parts.slice(2).some(key => !/^no[-_]resolve$/i.test(key)) ||
              /^(?:rule-set|final|match)$/i.test(parts[0])) { skip(value, "内联分流含额外条件或嵌套引用"); continue }
          rows.push(parts.slice(0, 2).join(",") + "," + policy)
        } else {
          var entry = provider.behavior == "ipcidr" ? RuleCIDR(value) : null
          var domain = value.startsWith(".") ? "*" + value : value
          var converted = entry ? (entry.ipv6 ? "ip6-cidr," : "ip-cidr,") + entry.value + "," + policy :
            provider.behavior == "domain" && IsRuleHostname(domain.replace(/^\+\./,"")) ?
              RuleListEntry(domain, !domain.startsWith("+."), policy) : ""
          if (converted) rows.push(converted)
          else skip(value, "内联域名或 IP 无效")
        }
      }
    } else if (provider.type == "http" && typeof provider.url == "string" &&
        !provider.header && !provider.proxy && !provider.url.includes("#") &&
        !/^https?:\/\/[^/?#]*@/i.test(provider.url) && ResourceRemoteEntry(provider.url, "规则集")) {
      var suffix = provider.behavior == "domain" ? "#type=clash-domain" : ""
      refs.push("RULE-SET," + provider.url.replace(/,/g, "%2C") + suffix + "," + policy)
      references.push(rule)
      rows.push(null)
    } else skip(rule, "本地文件或含专用下载设置的规则集需手动添加")
  }
  if (refs.length && rows.length == refs.length && !report.failures.length) return ShadowrocketRuleSets(refs, report, references)
  for (var ref of references) report.failures.push({rule: ref, reason: "远程规则集与本地规则混排，需按原顺序手动添加", critical: true})
  return rows
}

function FlowMapKeys(text) {
  var tokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:''|[^'])*'|[\[\]{},]|[a-z][\w-]*(?=\s*:)/gi
  var separator = /\s*:\s*/y
  var keys = new Map()
  var depth = 0, start = -1
  for (var token of text.matchAll(tokens)) {
    var part = token[0]
    if (part == "{" || part == "[") {
      depth++
      if (depth == 1) start = token.index + 1
    } else if (part == "}" || part == "]") depth--
    else if (depth == 1 && part == ",") start = token.index + 1
    else if (depth == 1 && start >= 0 && !text.slice(start, token.index).trim()) {
      separator.lastIndex = token.index + part.length
      if (separator.test(text)) keys.set(part.replace(/^(["'])(.*)\1$/, "$2"), separator.lastIndex)
    }
  }
  return keys
}

// 取出流式列表中的原文片段，分隔符与引号内的内容各自处理。
function FlowNodeRecords(text, key, flowKeys) {
  text = text.trimStart()
  var tokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:''|[^'])*'|[\[\]{},]/g
  if (text.startsWith("{") && key) {
    var offset = (flowKeys ?? FlowMapKeys(text)).get(key)
    if (offset === undefined) return []
    text = text.slice(offset)
  }
  if (!text.startsWith("[")) return []
  var rows = [], depth = 0, start = 1
  tokens.lastIndex = start
  for (var token; (token = tokens.exec(text));) {
    var part = token[0]
    if (depth == 0 && (part == "," || part == "]")) {
      var record = text.slice(start, token.index).trim()
      if (record) rows.push(record)
      if (part == "]") return rows
      start = token.index + 1
    } else if (part == "{" || part == "[") depth++
    else if (part == "}" || part == "]") depth--
  }
  return []
}

function ClashSourceRecords(text, wrappedSnippet, flowKeys) {
  var trimmed = text.trim()
  if (/^[{\[]/.test(trimmed)) {
    var rows = FlowNodeRecords(trimmed, "proxies", flowKeys)
    return !rows.length && wrappedSnippet && trimmed.startsWith("{") ? [trimmed] : rows
  }
  var lines = text.split("\n")
  var header = -1, headerIndent = Infinity
  for (var i = 0; i < lines.length; i++) {
    var key = /^([ \t]*)(?:proxies|"proxies"|'proxies')\s*:/.exec(lines[i])
    if (key && key[1].length < headerIndent) {
      header = i
      headerIndent = key[1].length
    }
  }
  var tail = header >= 0 ? lines[header].slice(lines[header].indexOf(":") + 1).trimStart() : ""
  if (tail.startsWith("[")) return FlowNodeRecords([tail, ...lines.slice(header + 1)].join("\n"))
  var starts = [], indent
  var end = lines.length
  for (var i = header + 1; i < lines.length; i++) {
    if (!lines[i].trim() || /^[ \t]*#/.test(lines[i])) continue
    var item = /^([ \t]*)-(?:\s|$)/.exec(lines[i])
    var rowIndent = lines[i].match(/^[ \t]*/)[0].length
    if (indent === undefined && item) indent = item[1].length
    if (item && rowIndent == indent) starts.push(i)
    else if (indent === undefined || rowIndent <= indent) { end = i; break }
  }
  return starts.map((start, index) => {
    var last = starts[index + 1] ?? end
    while (last > start + 1 && (!lines[last - 1].trim() ||
      /^[ \t]*#/.test(lines[last - 1]) && lines[last - 1].match(/^[ \t]*/)[0].length <= indent)) last--
    return lines.slice(start, last).join("\n").replace(/\r$/, "")
  })
}

function RecordNodeReason(groups, protocol, reason, critical, source) {
  var key = typeof protocol == "string" ? protocol.toLowerCase() : ""
  var label = Object.prototype.hasOwnProperty.call(nodeProtocolLabels, key) ? nodeProtocolLabels[key] : "节点"
  var group = label + "\n" + source.format + "\n" + reason
  var item = groups.get(group)
  if (!item) {
    item = {label, reason, count: 0, critical: false, samples: []}
    groups.set(group, item)
  }
  item.count++
  item.critical ||= critical
  if (item.samples.length < noticeExampleLimit && source.raw) {
    var sample = source.raw + (source.fields ? "\n（节点字段）" : "")
    if (!item.samples.includes(sample)) item.samples.push(sample)
  }
}

function NodeSkip(protocol, reason, critical = false, source = {format: "QuanX 结果"}) {
  RecordNodeReason(nodeSkipped, protocol, reason, critical, source)
  PNS++
  return ""
}

function NodeTransportSkip(protocol, transport, source) {
  // 只显示已知传输名称，外部协议字段也可能包含任意文本。
  var names = {
    grpc: "gRPC", h2: "HTTP/2", kcp: "mKCP", mkcp: "mKCP", xhttp: "XHTTP",
    httpupgrade: "HTTP Upgrade", "http-upgrade": "HTTP Upgrade", quic: "QUIC", dtls: "DTLS"
  }
  var key = typeof transport == "string" ? transport.toLowerCase() : ""
  var name = Object.prototype.hasOwnProperty.call(names, key) ? names[key] : ""
  return NodeSkip(protocol, name ? "不支持 " + name + " 传输" : "当前目标格式不支持此传输方式", true, source)
}

function NodeInvalid(reason) {
  // 原始行和错误消息可能含密码，通知只使用本函数的固定说明。
  throw {nodeReason: reason}
}

// 仅归一传输标记，不改认证、路径和名称。WSS 始终保留 TLS。
function NodeTransport(value) {
  var name = String(value ?? "").trim().toLowerCase()
  if (name == "websocket") return "ws"
  return !name || name == "raw" || name == "none" ? "tcp" : name
}

function NodeBool(value, fallback) {
  if (typeof value == "string") value = value.trim()
  if (value == null || value === "") return fallback
  if (value === true || value === 1 || typeof value == "string" && /^(?:1|true|yes|on)$/i.test(value)) return true
  if (value === false || value === 0 || typeof value == "string" && /^(?:0|false|no|off)$/i.test(value)) return false
  NodeInvalid("布尔参数无效")
}

function NodeVerifyName(value) {
  if (value === undefined || value === "") return ""
  if (version < 938) NodeInvalid("TLS 校验域名需要 Quantumult X build 938+")
  if (typeof value != "string" || !value.includes(".") || TLSCertDomainValue(value) != value) {
    NodeInvalid("TLS 校验域名无效")
  }
  return value
}

function NodePin(value) {
  if (value === undefined || value === "") return ""
  if (typeof value == "string") value = value.trim()
  if (typeof value != "string" || !/^(?:[0-9a-f]{64}|(?:[0-9a-f]{2}:){31}[0-9a-f]{2})$/i.test(value)) {
    NodeInvalid("SHA-256 指纹格式无效")
  }
  return value.replace(/:/g, "").toLowerCase()
}

function NodeFields(text, quoted) {
  var fields = Object.create(null)
  if (!text.trim()) return fields
  text.split(/,[ \t]*(?=[a-z][\w-]*[ \t]*=)/i).forEach(function (part) {
    var m = part.trim().match(/^([a-z][\w-]*)[ \t]*=([\s\S]*)$/i)
    if (!m) NodeInvalid("节点字段无效")
    var key = m[1].toLowerCase()
    var value = m[2].trim()
    if (quoted && /^["']/.test(value)) {
      if (value.length < 2 || value.slice(-1) != value[0]) NodeInvalid("字段引号不完整")
      value = value.slice(1, -1)
    }
    if (key in fields && fields[key] !== value) NodeInvalid("节点字段重复且值不同")
    fields[key] = value
  })
  return fields
}

function NodeQuery(text, formEncoding = true, firstWins = false) {
  var params = Object.create(null)
  var query = (text || "").split("&").filter(Boolean)
  query.forEach(function (pair) {
    var pos = pair.indexOf("=")
    var field = pos < 0 ? pair : pair.slice(0, pos)
    var key = decodeURIComponent(formEncoding ? field.replace(/\+/g, " ") : field).toLowerCase()
    var raw = pos < 0 ? "" : pair.slice(pos + 1)
    var value = decodeURIComponent(formEncoding ? raw.replace(/\+/g, " ") : raw)
    if (firstWins && key in params) return
    if (key in params && params[key] !== value) NodeInvalid("URI 参数重复且值不同")
    params[key] = value
  })
  return params
}

function HY2URI(line) {
  var match = line.match(/^(?:hysteria2|hy2):\/\/([^/?#\s]+)\/?(?:\?([^#]*))?(?:#(.*))?$/i)
  if (!match) NodeInvalid("URI 格式无效")
  var at = match[1].lastIndexOf("@")
  var address = match[1].slice(at + 1).match(/^(\[[0-9a-f:.]+\]|[^:\s]+)(?::(.+))?$/i)
  if (at < 1 || !address) NodeInvalid("缺少服务器或认证密码")
  var params = NodeQuery(match[2])
  if (params.ech || params.alpn && params.alpn != "h3") NodeInvalid("当前目标格式无法等价保留 URI 连接参数")
  var allowInsecure = NodeBool(params.allowinsecure)
  var insecure = NodeBool(params.insecure, allowInsecure ?? false)
  var ports = address[2] || "443"
  var obfs = params.obfs?.trim().toLowerCase()
  var gecko = obfs == "gecko"
  var geckoKey = params["gecko-password"]
  if (obfs != "none" && obfs != "plain" &&
      ((gecko && params["salamander-password"] !== undefined) || (!gecko && geckoKey !== undefined) ||
       (geckoKey !== undefined && params["obfs-password"] !== undefined && geckoKey !== params["obfs-password"]))) {
    NodeInvalid("混淆模式与密钥字段冲突")
  }
  var certPin = params.pinsha256
  // QuanX 开启验证并指定证书指纹时，只核对指纹，跳过常规证书校验。
  return {
    host: address[1], port: ports.split(/[,-]/)[0], auth: decodeURIComponent(match[1].slice(0, at)),
    name: params.tag || decodeURIComponent(match[3] || ""), sni: params.sni || params.peer,
    verification: insecure && !certPin ? "false" : "true",
    insecureConflict: allowInsecure !== undefined && insecure !== allowInsecure ? insecure : undefined,
    certPin, chainAndPin: !insecure && !!certPin, udp: params.udp, obfs,
    key: obfs ? params["obfs-password"] || params[gecko ? "gecko-password" : "salamander-password"] : params["salamander-password"],
    geckoSizing: ["obfs-min-packet-size", "obfs-max-packet-size", "minpacketsize", "maxpacketsize"]
      .some(key => params[key] !== undefined),
    ports: params["port-hopping"] || params.mport || (/[,-]/.test(ports) ? ports : undefined),
    interval: params["port-hopping-interval"] || params["hop-interval"],
    down: params["download-bandwidth"] || params.down
  }
}

function HY2Surge(line) {
  var m = line.match(/^([^=]+)=\s*hysteria2\s*,\s*([^,]+),\s*(\d+)\s*,\s*(.+)$/i)
  if (!m) NodeInvalid("Surge 节点字段无效")
  var p = NodeFields(m[4], true)
  var gecko = p["gecko-password"] !== undefined
  if (gecko && p["salamander-password"] !== undefined) NodeInvalid("Gecko 和 Salamander 密钥不能同时设置")
  if (p["client-cert"] || p["ech-config"] || p["underlying-proxy"] || p.sni == "off" ||
      (p.alpn && p.alpn != "h3")) NodeInvalid("当前目标格式无法等价保留 Surge 连接参数")
  var pin = p["server-cert-fingerprint-sha256"]
  var verifyName = NodeVerifyName(p["server-cert-verify-name"])
  var skipVerify = NodeBool(p["skip-cert-verify"], false)
  if (skipVerify && verifyName) NodeInvalid("Surge 证书校验开关与校验域名冲突")
  return {
    host: m[2].trim(), port: m[3], auth: p.password, name: m[1].trim(), sni: p.sni,
    verification: skipVerify ? "false" : verifyName || "true",
    certPin: pin, udp: p["udp-relay"], key: p[gecko ? "gecko-password" : "salamander-password"],
    obfs: gecko ? "gecko" : undefined, ports: p["port-hopping"],
    interval: p["port-hopping-interval"], down: p["download-bandwidth"], check: p["test-url"]
  }
}

function HY2Clash(node) {
  if ((node["realm-opts"] && node["realm-opts"].enable) ||
      (node["ech-opts"] && node["ech-opts"].enable) || node["private-key"] ||
      node.certificate || node.ca || node["ca-str"] ||
      (node.alpn && String(node.alpn) != "h3")) NodeInvalid("当前目标格式无法等价保留 Clash 连接参数")
  var skipVerify = NodeBool(node["skip-cert-verify"], false)
  return {
    host: node.server, port: node.port, auth: node.password == null || !String(node.password).trim() ? node.auth : node.password, name: node.name, sni: node.sni,
    verification: NodeVerifyName(node["name-cert-verify"]) || (skipVerify ? "false" : "true"),
    certPin: node.fingerprint, clashFingerprint: !!node.fingerprint, udp: node.udp, obfs: node.obfs,
    key: node.obfs ? node["obfs-password"] : undefined,
    geckoSizing: node["obfs-min-packet-size"] !== undefined || node["obfs-max-packet-size"] !== undefined,
    ports: node.ports, interval: node["hop-interval"], down: node.down
  }
}

function HY2Loon(line) {
  var {name, host, port, auth, options} = ReadLoonNode(line)
  var udp = NodeBool(options.udp, true)
  LoonConnectionOptions(options, udp)
  if (options["public-key"] || options["short-id"] !== undefined || options.alpn && options.alpn != "h3") {
    NodeInvalid("无法等价保留 Loon Hysteria2 的 TLS 参数")
  }
  var salamander = options["salamander-password"]
  var gecko = options["gecko-password"]
  var encoded = options["gecko-password-base64"]
  if (salamander !== undefined && (gecko !== undefined || encoded !== undefined) ||
      gecko !== undefined && encoded !== undefined) NodeInvalid("Loon 混淆密钥配置冲突")
  if (encoded !== undefined) {
    if (!/^(?:[a-z0-9+/]{4})*(?:[a-z0-9+/]{2}==|[a-z0-9+/]{3}=)?$/i.test(encoded)) {
      NodeInvalid("Loon Gecko Base64 密钥无效")
    }
    gecko = Base64.decode(encoded, true)
  }
  return {name, host, port, auth: auth[0], sni: LoonSNI(options) || undefined, udp,
    verification: LoonVerification(options), certPin: options["tls-cert-sha256"], keyPin: options["tls-pubkey-sha256"],
    obfs: gecko === undefined ? undefined : "gecko", key: gecko ?? salamander,
    ports: options["server-ports"]?.replace(/:/g, "-"), interval: options["hop-interval"], down: options["download-bandwidth"]}
}

function HY2QuanX(line) {
  // 原生节点允许不加方括号的 IPv6，最后一个冒号后的数字为端口。
  var m = line.match(/^hysteria2\s*=\s*([^,\s]+):(\d+)\s*,\s*(.*)$/i)
  if (!m) NodeInvalid("原生 QuanX 地址或字段无效")
  if (m[1].includes(":") && !m[1].startsWith("[") && !IsBareIPv6(m[1])) {
    NodeInvalid("原生 QuanX IPv6 地址无效")
  }
  var p = NodeFields(m[3], false)
  var gecko = p["gecko-password"] !== undefined
  if (gecko && p["salamander-password"] !== undefined) NodeInvalid("Gecko 和 Salamander 密钥不能同时设置")
  return {
    host: m[1], port: m[2], auth: p.password, name: p.tag, sni: p["tls-host"],
    verification: p["tls-verification"], certPin: p["tls-cert-sha256"], keyPin: p["tls-pubkey-sha256"],
    udp: p["udp-relay"], key: p[gecko ? "gecko-password" : "salamander-password"], obfs: gecko ? "gecko" : undefined, ports: p["port-hopping"],
    interval: p["port-hopping-interval"], down: p["download-bandwidth"], native: p
  }
}

function NodeSafeValue(value) {
  return typeof value == "string" && value.length > 0 && value.trim() == value &&
    !/[,;"'\\\x00-\x1f\x7f\u0085\u2028\u2029]|tag\s*=|node_(?:type|emoji|tag|index)_prefix/i.test(value)
}
function NodePort(value) {
  if ((typeof value != "number" && typeof value != "string") || !/^\d{1,5}$/.test(value) || Number(value) < 1 || Number(value) > 65535) NodeInvalid("端口超出有效范围")
  return Number(value)
}
function NodeHost(host) {
  if (NodeHostname(host) && (!/^\d+(?:\.\d+){3}$/.test(host) || IsIPv4(host))) return host
  var bare = typeof host == "string" ? host.replace(/^\[([^\]]+)\]$/, "$1") : ""
  if (!bare.includes(":") || !IsBareIPv6(bare)) NodeInvalid("服务器地址无效")
  return "[" + bare + "]"
}

function LegacyNodeValue(value) {
  return (typeof value == "string" || Number.isFinite(value)) && String(value).trim() != "" &&
    !/[,\x00-\x1f\x7f\u0085\u2028\u2029]/.test(value)
}

function ResolveNodeTLS(node, adjustments) {
  var verification = node.verification
  if (verification !== undefined && !/^(?:true|false)$/i.test(verification)) verification = NodeVerifyName(verification)
  else if (verification !== undefined) verification = verification.toLowerCase()
  var certPin = NodePin(node.certPin)
  var keyPin = NodePin(node.keyPin)
  var verifyOverride = TLSCertDomainValue(Pcert0)
  var verifyByName = verifyOverride && verifyOverride != "true" && verifyOverride != "false"
  var certOverride = Pcsha256 && NodePin(decodeURIComponent(Pcsha256))
  var keyOverride = Ppsha256 && NodePin(decodeURIComponent(Ppsha256))
  var hasPinOverride = certOverride || keyOverride
  var sourceDisabled = verification == "false"
  if (node.standard && sourceDisabled && (certPin || keyPin) && !verifyOverride && !hasPinOverride) {
    NodeInvalid("关闭证书验证会使 SHA-256 指纹失效")
  }
  // Clash 指纹可以指向 CA 或服务端证书。QuanX 的证书指纹只匹配服务端证书。
  if ((node.clashFingerprint || (!node.standard && !node.native && sourceDisabled && (certPin || keyPin))) &&
      !hasPinOverride && verifyOverride != "false" && !verifyByName) {
    NodeInvalid(node.clashFingerprint ? "无法区分 Clash 指纹指定的是服务端还是 CA 证书" :
      "来源关闭证书校验且设置了指纹，请指定校验方式")
  }
  verification = verifyOverride || verification

  if (verifyOverride == "false" || (verification == "false" && !hasPinOverride)) {
    if (certPin || keyPin || hasPinOverride) {
      adjustments.push("校验开关优先，已按" + (verifyOverride ? "资源参数 " + certKey : "来源 tls-verification") +
        " 关闭证书校验，忽略 SHA-256 指纹")
    }
    return {verification, certPin: "", keyPin: ""}
  }
  if (hasPinOverride) {
    var conflict = keyOverride ? certOverride || certPin || (keyPin && keyPin != keyOverride) :
      keyPin || (certPin && certPin != certOverride)
    if (conflict || node.clashFingerprint || node.chainAndPin || (verification && verification != "true")) {
      adjustments.push("校验参数冲突，已采用资源参数 " +
        (keyOverride ? "psha 指定的公钥指纹" : "csha 指定的证书指纹"))
    }
    return {verification: "true", certPin: keyOverride ? "" : certOverride, keyPin: keyOverride}
  }
  if (verifyByName && (certPin || keyPin)) {
    adjustments.push("已采用资源参数 " + certKey + " 指定的校验域名，忽略来源指纹")
    return {verification, certPin: "", keyPin: ""}
  }
  if (node.chainAndPin) {
    adjustments.push("已保留源证书指纹。Quantumult X 仅核对指纹，无法同时验证证书链")
  }
  if (certPin && keyPin) {
    adjustments.push("同时设置了证书和公钥指纹，已采用公钥指纹")
    certPin = ""
  }
  if (certPin || keyPin) {
    if (sourceDisabled) adjustments.push("已按资源参数 " + certKey + " 开启校验并启用来源指纹")
    else if (verification && verification != "true") adjustments.push("指纹校验优先，忽略来源校验域名")
    verification = "true"
  }
  return {verification, certPin, keyPin}
}

function HY2Serialize(node, adjustments) {
  var host = NodeHost(node.host)
  if (node.native) host = node.host // 保留原生地址的方括号写法或无括号写法。
  if (!NodeSafeValue(node.auth)) NodeInvalid("认证密码缺失或含 QuanX 无法安全表示的字符")
  var sni = typeof node.sni == "string" ? node.sni.trim() || undefined : node.sni
  if (sni !== undefined && !NodeHostname(sni)) NodeInvalid("SNI 无效")
  var hopping = node.ports === undefined || node.ports === "" ? "" : String(node.ports).trim().split(/[,;/]/).map(function (item) {
    var range = item.trim().split("-").map(NodePort)
    if (range.length > 2 || range.length == 2 && range[0] > range[1]) NodeInvalid("端口跳跃范围无效")
    return range.join("-")
  }).join(",")
  var port = NodePort(node.port === undefined && hopping ? hopping.split(/[,-]/)[0] : node.port)
  var interval = node.interval
  if (interval !== undefined && (!hopping || !/^\d+$/.test(interval) || interval < 5 || interval > 3600)) {
    NodeInvalid("QuanX 端口跳跃仅支持 5–3600 秒的固定间隔")
  }
  // ⟦2026-11-20 12:11⟧ obfs=none/plain 表示无混淆，输出时省略 Salamander 密钥。
  var obfs = typeof node.obfs == "string" ? node.obfs.trim().toLowerCase() : node.obfs
  var plainObfs = obfs == "none" || obfs == "plain"
  var gecko = obfs == "gecko"
  if (obfs && !plainObfs && !gecko && obfs != "salamander") NodeInvalid("不支持此 Hysteria2 混淆类型")
  if (gecko && version < 969) NodeInvalid("Gecko 需要 build 969+")
  if (gecko && node.geckoSizing) NodeInvalid("当前目标格式不能保留 Gecko 自定义报文大小")
  if (!plainObfs && (node.key !== undefined || obfs == "salamander" || gecko)) {
    if (!NodeSafeValue(node.key) || encodeURIComponent(node.key).replace(/%[A-F0-9]{2}/g, "x").length < 4) {
      NodeInvalid((gecko ? "Gecko" : "Salamander") + " 密钥缺失、少于 4 字节或无法安全表示")
    }
  }
  var {verification, certPin, keyPin} = ResolveNodeTLS(node, adjustments)
  if (node.insecureConflict !== undefined) {
    var method = verification == "false" ? "关闭证书校验" : keyPin ? "核对公钥指纹" :
      certPin ? "核对证书指纹" : "使用常规证书校验"
    adjustments.unshift("URI 校验开关冲突，优先读取 insecure=" + Number(node.insecureConflict) + "。最终" + method)
  }
  var udp = NodeBool(node.udp, node.native ? undefined : true)
  if (Pudp0 == 1 || Pudp0 == -1) udp = Pudp0 == 1
  var mbps
  if (node.down !== undefined) {
    var rate = String(node.down).trim().match(/^(\d+(?:\.\d+)?)(?:\s*([KMGT]?)([bB])ps)?$/i)
    if (!rate) NodeInvalid("下载带宽格式无效")
    mbps = Number(rate[1]) * (rate[3] ? Math.pow(1000, " KMGT".indexOf(rate[2].toUpperCase() || " ") - 2) * (rate[3] == "B" ? 8 : 1) : 1)
    if (!Number.isFinite(mbps) || /e/i.test(String(mbps))) NodeInvalid("下载带宽超出可表示范围")
  }
  var fields = {
    password: node.auth, "tls-host": sni, "tls-verification": verification,
    "tls-cert-sha256": certPin, "tls-pubkey-sha256": keyPin, "udp-relay": udp,
    "salamander-password": plainObfs || gecko ? undefined : node.key, "download-bandwidth": mbps || undefined,
    "port-hopping": hopping, "port-hopping-interval": interval === undefined ? undefined : Number(interval),
    server_check_url: node.check
  }
  if (gecko) fields["gecko-password"] = node.key
  Object.keys(node.native || {}).forEach(function (key) {
    if (key == "tag" || Object.prototype.hasOwnProperty.call(fields, key) && key != "server_check_url") return
    if (!NodeSafeValue(node.native[key])) NodeInvalid("原生 QuanX 字段无法安全表示")
    Object.defineProperty(fields, key, {value: node.native[key], enumerable: true})
  })
  if (node.check !== undefined && !NodeSafeValue(node.check)) NodeInvalid("测试 URL 无法安全表示")
  var name = ClashNameFix(node.name).replace(/[\x00-\x1f\x7f\u0085\u2028\u2029]/g, " ").replace(/=/g, "＝").trim()
  fields.tag = name || "[hysteria2] " + host + ":" + port
  var entries = Object.keys(fields).filter(key => fields[key] !== undefined && fields[key] !== "")
  return "hysteria2=" + host + ":" + port + ", " + entries.map(key => key + "=" + fields[key]).join(", ")
}

function HY2Convert(kind, input, source) {
  if (!HY2Supported) return NodeSkip("hysteria2", "需要 Quantumult X build 965+", true, source)
  try {
    var line = kind == "clash" ? "" : input.trim()
    var adjustments = []
    var row = HY2Serialize(kind == "uri" ? HY2URI(line) : kind == "surge" ? HY2Surge(line) :
      kind == "loon" ? HY2Loon(line) : kind == "quanx" ? HY2QuanX(line) : HY2Clash(input), adjustments)
    if (adjustments.length) {
      source.tlsAdjustment ??= {protocol: "hysteria2", reason: adjustments.join("。")}
    }
    return row
  } catch (err) {
    return NodeSkip("hysteria2", err.nodeReason || "无法安全读取节点字段", !!err.nodeReason, source)
  }
}

// mieru: build 968+。原生连接字段按原意输出；外部格式仅转换可等价表示的 TCP 节点。
function MieruURI(line) {
  if (/^mieru:\/\//i.test(line)) NodeInvalid("mieru:// 是完整客户端配置，请使用可等价转换的 mierus:// 链接")
  var match = line.match(/^mierus:\/\/([^/?#\s]+)\?([^#]+)(?:#(.*))?$/i)
  if (!match) NodeInvalid("mierus 分享链接格式无效")
  var at = match[1].lastIndexOf("@")
  var colon = match[1].indexOf(":")
  if (colon < 1 || at <= colon + 1 || at == match[1].length - 1) NodeInvalid("缺少服务器或用户名和密码")
  var params = NodeQuery(match[2])
  var protocol = params.protocol === undefined ? undefined : params.protocol.toUpperCase()
  var transport = params.transport === undefined ? undefined : params.transport.toUpperCase()
  if (protocol !== undefined && transport !== undefined && protocol !== transport) {
    NodeInvalid("mierus 的 protocol 与 transport 冲突")
  }
  if (!params.profile || !/^\d+$/.test(params.port || "") || (protocol === undefined ? transport : protocol) !== "TCP") {
    NodeInvalid("mierus 仅支持含 profile 的单端口 TCP 节点")
  }
  if (Object.keys(params).some(key => !/^(?:profile|port|protocol|transport|udp|user-hint-is-mandatory|handshake-mode)$/.test(key)) ||
      params["handshake-mode"] !== undefined && params["handshake-mode"] !== "HANDSHAKE_STANDARD") {
    NodeInvalid("当前目标格式不能保留分享链接中的连接参数")
  }
  // 服务端握手标记只校验格式，QuanX 节点没有对应字段。
  NodeBool(params["user-hint-is-mandatory"])
  return {
    host: match[1].slice(at + 1), port: params.port,
    username: decodeURIComponent(match[1].slice(0, colon)),
    password: decodeURIComponent(match[1].slice(colon + 1, at)),
    "udp-relay": NodeBool(params.udp, true), tag: decodeURIComponent(match[3] || "") || params.profile
  }
}

function MieruClash(node) {
  if (node.transport !== "TCP" || node["port-range"] ||
      node["handshake-mode"] && node["handshake-mode"] !== "HANDSHAKE_STANDARD" ||
      node.multiplexing || node["traffic-pattern"] ||
      Object.keys(node).some(key => !/^(?:type|name|server|port|port-range|transport|username|password|udp|handshake-mode|multiplexing|traffic-pattern|_subName)$/.test(key))) {
    NodeInvalid("Clash mieru 仅支持单端口 TCP 和可等价表示的连接参数")
  }
  return {
    host: node.server, port: node.port, username: node.username, password: node.password,
    "udp-relay": NodeBool(node.udp, false), tag: node.name
  }
}

function MieruLoon(line) {
  var {name, host, port, auth, options} = ReadLoonNode(line)
  var udp = NodeBool(options.udp, false)
  LoonConnectionOptions(options, udp)
  if (options["traffic-pattern"] || options["public-key"] || options["over-tls"] || options.sni ||
      options["tls-cert-sha256"] || options["tls-pubkey-sha256"]) {
    NodeInvalid("无法等价保留 Loon mieru 的附加连接参数")
  }
  return {host, port, username: auth[0], password: auth[1], tag: name,
    "udp-relay": udp, "fast-open": options["fast-open"]}
}

function MieruQuanX(line) {
  var match = line.match(/^mieru\s*=\s*(\[[0-9a-f:.]+\]|[^:,\s]+):(\d+)\s*,\s*(.*)$/i)
  if (!match) NodeInvalid("原生 QuanX 地址或字段无效")
  var fields = NodeFields(match[3], false)
  if (Object.keys(fields).some(key => !/^(?:username|password|over-tls|tls-host|tls-verification|tls-cert-sha256|tls-pubkey-sha256|tls-alpn|reality-base64-pubkey|reality-hex-shortid|fast-open|udp-relay|udp-over-tcp|tag|server_check_url)$/.test(key))) {
    NodeInvalid("原生 QuanX mieru 包含未识别字段")
  }
  fields.host = match[1]
  fields.port = match[2]
  return fields
}

function MieruSerialize(fields, preserveVerificationDefault, source) {
  var host = NodeHost(fields.host)
  var port = NodePort(fields.port)
  if (!NodeSafeValue(fields.username) || !NodeSafeValue(fields.password)) {
    NodeInvalid("用户名或密码缺失，或含 QuanX 无法安全表示的字符")
  }
  var tls = NodeBool(fields["over-tls"])
  var sni = fields["tls-host"]
  var verification = fields["tls-verification"]
  var alpn = fields["tls-alpn"] === undefined ? undefined : ALPNValue(fields["tls-alpn"])
  var certPin = NodePin(fields["tls-cert-sha256"])
  var keyPin = NodePin(fields["tls-pubkey-sha256"])
  var realityKey = fields["reality-base64-pubkey"]
  var shortId = fields["reality-hex-shortid"]
  if (alpn === null) NodeInvalid("ALPN 格式无效")
  if (!tls && (sni !== undefined || verification !== undefined || alpn !== undefined || certPin || keyPin ||
      realityKey !== undefined || shortId !== undefined)) NodeInvalid("TLS 或 REALITY 字段需要 over-tls=true")
  if (sni !== undefined && !NodeHostname(sni)) NodeInvalid("SNI 无效")
  if (realityKey !== undefined && !/^(?:[A-Za-z0-9+/]{43}|[A-Za-z0-9_-]{43})=?$/.test(realityKey) ||
      shortId !== undefined && (!realityKey || !/^(?:[a-f0-9]{2}){0,8}$/i.test(shortId))) {
    NodeInvalid("REALITY 公钥或 Short ID 格式无效")
  }
  if (verification !== undefined) {
    verification = /^(?:true|false)$/i.test(verification) ? verification.toLowerCase() : NodeVerifyName(verification)
  }
  if (realityKey && (certPin || keyPin)) NodeInvalid("REALITY 和 TLS 证书指纹不能同时设置")
  if (tls && !realityKey) {
    var notes = []
    var selected = ResolveNodeTLS({verification,certPin,keyPin,standard:true},notes)
    certPin = selected.certPin
    keyPin = selected.keyPin
    verification = selected.verification || (!preserveVerificationDefault ? "true" : undefined)
    if (notes.length && source) source.tlsAdjustment ??= {protocol:"mieru",reason:notes.join("。")}
  }
  var udp = NodeBool(fields["udp-relay"])
  var udpOverTcp = NodeBool(fields["udp-over-tcp"])
  if (udp && udpOverTcp === false) NodeInvalid("mieru 的 UDP 中继必须经 TCP")
  if (Pudp0 == 1 || Pudp0 == -1) udp = Pudp0 == 1
  if (udp) udpOverTcp = true
  else if (udp === false && udpOverTcp !== undefined) udpOverTcp = false
  var fastOpen = NodeBool(fields["fast-open"])
  if (Ptfo0 == 1 || Ptfo0 == -1) fastOpen = Ptfo0 == 1
  var check = fields.server_check_url
  if (check !== undefined && !NodeSafeValue(check)) NodeInvalid("测试 URL 无法安全表示")
  var name = ClashNameFix(fields.tag).replace(/[\x00-\x1f\x7f\u0085\u2028\u2029]/g, " ").replace(/=/g, "＝").trim()
  var output = {
    username: fields.username, password: fields.password, "over-tls": tls, "tls-host": sni,
    "tls-verification": verification, "tls-cert-sha256": certPin, "tls-pubkey-sha256": keyPin,
    "tls-alpn": alpn,
    "reality-base64-pubkey": realityKey, "reality-hex-shortid": shortId, "fast-open": fastOpen,
    "udp-relay": udp, "udp-over-tcp": udpOverTcp, server_check_url: check,
    tag: name || "[mieru] " + host + ":" + port
  }
  return "mieru=" + host + ":" + port + ", " + Object.keys(output)
    .filter(key => output[key] !== undefined && (output[key] !== "" || key == "reality-hex-shortid"))
    .map(key => key + "=" + output[key]).join(", ")
}

function MieruConvert(kind, input, source) {
  if (!MieruSupported) return NodeSkip("mieru", "需要 Quantumult X build 968+", true, source)
  try {
    var fields = kind == "clash" ? MieruClash(input) :
      kind == "uri" ? MieruURI(input.trim()) : kind == "loon" ? MieruLoon(input.trim()) : MieruQuanX(input.trim())
    return MieruSerialize(fields, kind == "quanx" && source.format == "QuanX", source)
  } catch (err) {
    return NodeSkip("mieru", err.nodeReason || "无法安全读取节点字段", !!err.nodeReason, source)
  }
}

// AnyTLS uri 转换成 quanx 格式
//anytls://pwd@name:443?peer=xxx.com&udp=1#US-A-ANYTLS-0.5%E5%80%8D%E7%8E%8
// tls with reality
//anytls://ip:port?security=reality&pbk=yourkey&sid=yourshortip&fp=chrome&sni=sample.com#Server-Anytls_Reality

// 明文 URI 先分离认证、地址、参数、备注。兼容没有转义的字面百分号。
function DirectShareNode(protocol, row, source) {
  var share = ReadShareURI(row)
  var at = share.address.lastIndexOf("@")
  if (protocol == "vless" && (share.encoded || at < 0 ||
      /(?:^|&)(?:obfs|obfsParam)=/i.test(share.query) && !/(?:^|&)(?:type|security)=/i.test(share.query))) {
    return ShadowrocketShareNode(protocol, row, share, source)
  }
  var endpoint = /^(.+):(\d+)\/?$/.exec(share.address.slice(at + 1))
  if (at < 1 || !endpoint) NodeInvalid("分享链接缺少有效的服务器、端口或认证")
  var host = endpoint[1]
  if (/[:\[\]]/.test(host)) host = NodeHost(host)
  else if (!LegacyNodeValue(host) || /[\s/@]/.test(host)) NodeInvalid("服务器地址无效")
  var address = host + ":" + NodePort(endpoint[2])
  var rawAuth = share.address.slice(0, at)
  var secret = getValue(() => decodeURIComponent(rawAuth), rawAuth)
  var anytls = protocol == "anytls", vless = protocol == "vless"
  if (!LegacyNodeValue(secret) || anytls && secret != rawAuth && !NodeSafeValue(secret)) {
    NodeInvalid(anytls ? "AnyTLS URI 密码解码后无法安全表示" : "认证字段无法安全表示")
  }
  // 旧式明文链接沿用首个值，重复备注等不影响连接；证书校验仍检查原始查询串。
  var options = NodeQuery((share.query || "").replace(/%(?![0-9a-f]{2})/gi, "%25"), false, true)
  var name = share.fragment ? getValue(() => decodeURIComponent(share.fragment), share.fragment) :
    (vless && (options.remarks || options.remark || options.tag)) || " [" + protocol + "]" + address
  name = name.replace(/[\r\n\u0085\u2028\u2029]/g, " ").replace(/,/g, "，")
  var security = (options.security || "").toLowerCase()
  var network = NodeTransport(options.type || options.network ||
    (/^(?:ws|wss|websocket)$/i.test(options.obfs) ? options.obfs : "tcp"))
  if (network == "wss") {
    network = "ws"
    if (security != "reality") security = "tls"
  }
  var ws = network == "ws"
  if (ws) {
    options.host ||= options.wshost || options.obfsparam || options["obfs-host"]
    if (options.host?.startsWith("{")) options.host = ClashTransportHost(JSON.parse(options.host), "WebSocket")
    options.path ||= options.wspath || options["obfs-uri"]
  }
  var http = network == "http"
  var tls = !vless || security == "tls" || security == "reality" || /^(?:1|true|yes|on|tls)$/i.test(options.tls)
  var plugin = protocol == "trojan" && /^obfs-local(?:;|$)/i.test(options.plugin || "")
  if (plugin) {
    var pluginOptions = Object.create(null)
    for (var part of options.plugin.split(";").slice(1)) {
      var pos = part.indexOf("=")
      if (pos > 0) pluginOptions[part.slice(0, pos)] = part.slice(pos + 1)
    }
    if ((pluginOptions.obfs || options.obfs) == "websocket") {
      ws = true
      options.host = pluginOptions["obfs-host"] || options["obfs-host"] || options.host
      options.path = pluginOptions["obfs-uri"] || options["obfs-uri"] || options.path
    }
  }
  if (http && tls) NodeInvalid("HTTP 传输与 TLS 的组合无法等价转换")
  if (!/^(?:tcp|raw|none)$/.test(network) && (anytls || !ws && !http)) {
    return NodeTransportSkip(protocol, network, source)
  }
  var sni = TLSHostValue(options.peer || options.sni)
  var verification = tls ? TLSFromURI("?" + (share.query || "")) : ""
  var explicitReality = vless && security == "reality"
  if (explicitReality) {
    if (!Number.isInteger(version) || version < 887) NodeInvalid("REALITY 需要 Quantumult X build 887+")
    if (!options.pbk?.trim()) NodeInvalid("VLESS REALITY 缺少公钥 pbk")
    if (!ValidRealityKey(options.pbk)) NodeInvalid("VLESS REALITY 公钥格式无效")
  }
  var reality = (explicitReality || version >= 891) ? Reality_Handle(options) : ""
  var fields = [protocol + "=" + address, "password=" + secret]
  if (vless) fields.push("method=none")
  if (ws || http) {
    fields.push("obfs=" + (http ? "http" : tls ? "wss" : "ws"))
    var wsHost = TLSHostValue(options.host) || sni
    if (tls) {
      if (security != "reality" && options.pbk === undefined && options.sid === undefined && !options.pcs && !options.pinsha256) {
        var wss = ShareWebSocketTLS(sni, options.host, verification, Pcert0, source, protocol)
        wsHost = wss.host
        verification = wss.verification
      } else wsHost = TLSWebSocketHost(sni, options.host)
    }
  } else if (tls) fields.push(vless ? "obfs=over-tls" : "over-tls=true")
  if (tls && (protocol == "trojan" || !options.pbk || !reality)) fields.push(TLSCertParam(Pcert0, verification))
  if (tls && PTls13 == 1) fields.push("tls13=true")
  if (anytls) fields.push("udp-relay=" + (Pudp0 != -1))
  if (ws || http) {
    if (wsHost) fields.push("obfs-host=" + wsHost)
    if (options.path) fields.push(SharePathField(options.path))
  } else if (sni) fields.push((vless && tls ? "obfs-host=" : "tls-host=") + sni)
  if (!anytls) fields.push("udp-relay=" + (Pudp0 == 1 || /^(?:true|1)$/i.test(options.udp)),
    "fast-open=" + (Ptfo0 == 1 || /^(?:true|1)$/i.test(options.tfo)))
  fields.push(reality, "tag=" + name)
  return fields.filter(Boolean).join(", ")
}

//SS 类型 URI 转换 quanx 格式
function SS2QX(subs, Pudp, Ptfo, source) {
  var nssr = []
  var cnt = subs.slice(5)
  var type, ip, pwdmtd, mtd, pwd, obfs, obfshost, tag, pudp, ptfo
  var query = /^[^?#]*\?([^#]*)/.exec(cnt)?.[1]
  var v2rayOptions
  if (query) {
    for (var option of query.split("&")) {
      // SIP002 的插件名位于第一个分号前，分号也可能经过 URL 编码。
      var plugin
      try { plugin = NodeQuery(option.split(/;|%3b/i, 1)[0]).plugin }
      catch (err) { continue }
      if (plugin && /^shadow-?tls$/i.test(plugin.trim())) {
        return NodeSkip("ss", "无法等价转换 ShadowTLS 插件", true, source)
      }
      if (plugin && /^v2ray(?:-plugin)?$/i.test(plugin.trim())) {
        v2rayOptions = decodeURIComponent(option.slice(option.indexOf("=") + 1)).split(";").slice(1)
      }
    }
  }
  // 单独读取认证段。密码、IPv6、插件参数和名称都可能包含冒号。
  type = "shadowsocks=";
  let cntt = cnt.split("#")[0]
  var address = cntt.split("?", 1)[0]
  var at = address.lastIndexOf("@")
  if (at >= 0) {
    ip = address.slice(at + 1).split("/")[0]
    var auth = address.slice(0, at)
    auth = getValue(() => decodeURIComponent(auth), auth)
    if (!auth.includes(":")) auth = Base64.decode(auth.replace(/-/g, "+").replace(/_/g, "/").replace(/=/g, "")).split("\u0000")[0]
    pwdmtd = auth.split(":")
  } else if (cntt.indexOf("?")==-1) { // 后部 b64 encode 类型
    var cnt0 = Base64.decode(cnt.split("#")[0].replace(/-/g, "+").replace(/_/g, "/").split("\u0000")[0]);
    ip = cnt0.split("@")[1].split("#")[0].split("/")[0];
    pwdmtd = cnt0.split("@")[0].split(":")
  } else if (cntt.indexOf("?") !=-1) { // 火箭类型？
    var cnt0 = Base64.decode(cnt.split("#")[0].split("?")[0].replace(/-/g, "+").replace(/_/g, "/").split("\u0000")[0]);
    var cnt1 = Base64.decode(cnt.split("#")[0].split("?")[1].split("=")[1].replace(/-/g, "+").replace(/_/g, "/").split("\u0000")[0]);
    ip = cnt0.split("@")[1].split("#")[0].split("/")[0];
    pwdmtd = cnt0.split("@")[0].split(":")
  }
  if (!LegacyNodeValue(ip) || !LegacyNodeValue(pwdmtd[0]) || !LegacyNodeValue(pwdmtd.slice(1).join(":"))) NodeInvalid("SS 地址或认证字段无效")
  mtd = "method=" + pwdmtd[0];
  pwd = "password=" + pwdmtd.slice(1).join(":");
  if (v2rayOptions) {
    var options = Object.create(null)
    for (var part of v2rayOptions.filter(Boolean)) {
      var property = /^([a-z][\w-]*)(?:=(.*))?$/i.exec(part.trim())
      if (!property || property[1].toLowerCase() in options) NodeInvalid("v2ray 插件参数无效或重复")
      var key = property[1].toLowerCase()
      options[key] = property[2] ?? (key == "tls" ? "1" : "")
    }
    if (options.mode && !/^(?:wss?|websocket)$/i.test(options.mode)) {
      return NodeTransportSkip("ss", options.mode, source)
    }
    var tls = /^wss$/i.test(options.mode) || NodeBool(options.tls, false)
    obfs = tls ? ", obfs=wss" : ", obfs=ws"
    var host = TLSHostValue(options.host)
    obfshost = host ? ", obfs-host=" + host : ""
    if (options.path) obfs += ", " + SharePathField(options.path)
    if (tls) {
      var cert = TLSCertDomainValue(Pcert0) || TLSFromURI(subs)
      if (cert) obfs += ", tls-verification=" + cert
    }
  } else if (cntt.indexOf("v2ray-plugin")==-1 && cntt.indexOf("plugin=v2ray")==-1) { //Shadowrocket style v2-plugin
    obfs = cnt.split("obfs%3D")[1] != null ? ", obfs=" + cnt.split("obfs%3D")[1].split("%3B")[0].split("#")[0] : "";
    obfshost = cnt.split("obfs-host%3D")[1] != null ? ", obfs-host=" + decodeURIComponent(cnt.split("obfs-host%3D")[1].split("&")[0].split("#")[0]) : "";
  } else if (cnt1 != undefined){
    cnt1 = JSON.parse(cnt1)
    obfs= cnt1.tls? ", obfs=wss" : ", obfs=ws"
    obfshost = cnt1.host? ", obfs-host="+cnt1.host+", "+TLSCertParam(Pcert0, TLSFromURI(subs)) : ""
    if (cnt1.path) obfs += ", " + SharePathField(cnt1.path)
  } else if (cntt.indexOf("v2ray-plugin")!=-1){
    cnt1 = decodeURIComponent(cntt.split("v2ray-plugin")[1])
    obfs= cnt1.indexOf("tls")!=-1? ", obfs=wss" : ", obfs=ws"
    obfshost = cnt1.indexOf("host=")!=-1? ", obfs-host="+cnt1.split("host=")[1].split(";")[0].split("#")[0].trim() : ""
    obfshost = obfshost != "obfs-host="? obfshost : ""
    //$notify("CNTT","",cnt1+obfs+obfshost)
  } else if (cntt.indexOf("plugin=v2ray")!=-1) {
    cnt1 = decodeURIComponent(cntt.split("plugin=v2ray")[1])
    obfs= cnt1.indexOf("tls")!=-1? ", obfs=wss" : ", obfs=ws"
    obfshost = cnt1.indexOf("host=")!=-1? ", obfs-host="+cnt1.split("host=")[1].split(";")[0].split("#")[0].trim() : ""
    obfshost = obfshost != "obfs-host="? obfshost : ""
    //$notify("CNTT","",cnt1+obfs+obfshost)

  }
  var label = cnt.slice(cnt.indexOf("#") + 1)
  tag = "tag=" + (cnt.includes("#") ? getValue(() => decodeURIComponent(label), label).replace(/[\r\n\u2028\u2029]/g, " ") : ip)
  pudp = Pudp == 1 ? "udp-relay=true" : "udp-relay=false";
  ptfo = Ptfo == 1 ? "fast-open=true" : "fast-open=false";
  nssr.push(type + ip, pwd, mtd + obfs + obfshost, pudp, ptfo, tag)
  return nssr.join(", ")
}


//SSD 类型 URI 转换 quanx 格式
function SSD2QX(subs, Pudp, Ptfo) {
    var j = 0
    var QX = []
    var cnt = JSON.parse(Base64.decode(subs.split("ssd://")[1]))
    var type = "shadowsocks=";
    var pwd = "password=" + cnt.password;
    var mtd = "method=" + cnt.encryption;
    var obfs = ""
    var obfshost = ""
    var port = cnt.port ? ":" + cnt.port : ""
    if (cnt.plugin_options) {
        obfs = cnt.plugin_options.split(";")[0] != null ? ", " + cnt.plugin_options.split(";")[0] : "";
        obfshost = cnt.plugin_options.split(";")[1] != null ? ", " + cnt.plugin_options.split(";")[1] : "";
    }
    pudp = Pudp == 1 ? "udp-relay=true" : "udp-relay=false";
    ptfo = Ptfo == 1 ? "fast-open=true" : "fast-open=false";
    for (var i in cnt.servers) {
        ip = cnt.servers[i].server;
        if (cnt.servers[i].plugin_options) {
            obfs = cnt.servers[i].plugin_options.split(";")[0] != null ? ", " + cnt.servers[i].plugin_options.split(";")[0] : "";
            obfshost = cnt.servers[i].plugin_options.split(";")[1] != null ? ", " + cnt.servers[i].plugin_options.split(";")[1] : "";
        }
        if (cnt.servers[i].encryption) {  //独立的加密方式
            mtd = "method=" + cnt.servers[i].encryption
        }
        if (cnt.servers[i].password) {  //独立的密码
            pwd = "password=" + cnt.servers[i].password
        }
        if (ip.indexOf(".") > 0) { //排除难搞的 ipv6 节点
            port = cnt.servers[i].port ? ":" + cnt.servers[i].port : port;
            tag = "tag=" + cnt.servers[i].remarks;
            QX[j] = type + ip + port + ", " + pwd + ", " + mtd + obfs + obfshost + ", " + pudp + ", " + ptfo + ", " + tag;
            var j = j + 1;
        }
    }
    return QX;
}

/*
QXFix 修复说明 ⟦2026-07-11 09:51:48 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
修复 obfs-uri 中逗号被 cnti.split(",") 误拆，并被拼入 tag 的问题。
QuanX 不支持 path/uri 中包含逗号，因此在 QXFix 内部拆字段前，将 obfs-uri 值中逗号列表压缩为首项，并保留最后的 query。
----------------------------------------------------------
*/
// 纠正部分不规范的写法(没有把 tag 写在最后)
function QXFix(cntf, source) {
var cnti = cntf.replace(/,\s*tag\s*=/g, ",tag=")
if (!/^vmess\s*=/.test(cnti) || !/^QuanX(?: 结果)?$/.test(source.format))
  cnti = cnti.replace(/(,\s*method\s*=\s*)chacha20-poly1305(?=\s*(?:,|$))/, "$1chacha20-ietf-poly1305")
try {
  function normalizeQXObfsUriValue(str) {
    var fieldK = "(password|method|udp-relay|udp-over-tcp|fast-open|obfs|obfs-host|obfs-uri|over-tls|tls-host|tls-verification|tls13|aead|tag|username|tls-alpn|server_check_url|tls-cert-sha256|tls-pubkey-sha256|reality-base64-pubkey|reality-hex-shortid|vless-flow)";
    return str.replace(new RegExp("(obfs-uri=)([\\s\\S]*?)(,\\s*" + fieldK + "=|$)", "g"), function(match, key, value, tail) {
      if (value.indexOf(",") == -1) {
        return key + value + tail;
      }
      var first = value.split(",")[0];
      var queryIndex = value.lastIndexOf("?");
      var query = queryIndex == -1 ? "" : value.slice(queryIndex);
      if (first.indexOf("?") != -1) {
        first = first.split("?")[0];
      }
      return key + first + query + tail;
    });
  }
  var hd = cnti.split(",tag=")[0]
  var tag = "tag="+cnti.split(",tag=")[1].split(",")[0].trim()
  var tail = cnti.indexOf(",", hd.length + 1)
  if (tail >= 0) cnti = hd + cnti.slice(tail).split("\r")[0] + "," + tag
  cnti = normalizeQXObfsUriValue(cnti)
  cntis = cnti.split(",").filter(Boolean).map(item => item.trim()) //防止节点名中有,符号而导致的错误情况
  tagfix = ""
  cntii = ""
  for (i in cntis) {
    if (cntis[i].indexOf("=") == -1 && cntis[i].trim() !="") {  // tag 中多出的项目
      tagfix += ","+cntis[i]
    } else {
      cntis[i].indexOf("tag=") != 0? cntii += cntis[i]+", ": cntii=cntii
    }
  }
  cntii = cntii+tag+tagfix
  //$notify("tag-fix","Look","cntf:\n"+cntf+"\nhd:\n"+hd+"\ntag:\n"+tag+"\ntail:\n"+tail+"\ncnti: \n"+cnti +"\n\ncntii: \n"+cntii)
  return cntii
} catch (err) {
  return NodeSkip(cntf.split("=")[0].trim(), "无法读取原生 QuanX 字段", false, source)
}
}

// 用于过滤非节点部分（比如整份配置中其它内容）,同时纠正部分不规范的写法(没有把 tag 写在最后)
function isQuanX(content, source, keptSources) {
    var cnts = content.split("\n");
    var nlist = []
    for (var i = 0; i < cnts.length; i++) {
        var cnti = cnts[i];
        var origin = (Array.isArray(source) ? source[i] : source) || {format: "QuanX 结果", raw: cnti};
        if ((HY2Supported && HY2LineKind(cnti) == "quanx") || (MieruSupported && MieruLineKind(cnti) == "quanx")) {
            nlist.push(cnti.trim())
            if (keptSources) keptSources.push(origin)
            continue
        }
        if (cnti.indexOf("=") != -1 && cnti.indexOf("tag") != -1) {
            var cnt = cnti.split("=")[0].trim()
            if (cnt == "http" || cnt == "shadowsocks" || cnt == "trojan" || cnt == "vmess" || cnt == "socks5" || cnt == "vless" ||  cnt == "anytls") {
                var node = QXFix(cnti, origin)
                if (node) {
                  nlist.push(node)
                  if (keptSources) keptSources.push(origin)
                }
            }
        }
    }
   return nlist
}

/*
Rewrite pattern quote 修复说明 ⟦2026-07-06 18:29:51 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
修复 Loon/Surge rewrite 转 QuanX 后，规则最前面的 http/https 匹配正则保留外层双引号的问题：
  - 例如 `"^https://example.com/ad" reject` 之前会输出 `"https://example.com/ad" url reject`
  - 修正点放在 isQuanXRewrite() 最终写入前，覆盖各转换分支与原生 QuanX rewrite 透传
  - 只移除首段 pattern 的成对双引号，不全局删除引号，避免影响 echo/header/script 等内容
----------------------------------------------------------
*/
function RewritePatternQuoteFix(cnti) {
  if (!cnti) { return cnti }
  function stripQuote(pattern) {
    if (pattern.length > 1 && pattern[0] == "\"" && pattern[pattern.length - 1] == "\"") {
      var unquoted = pattern.slice(1, -1).trim();
      if (/^\^?https?\??/i.test(unquoted)) {
        return unquoted;
      }
    }
    return pattern;
  }
  var marker = cnti.indexOf(" url-and-header ") != -1 ? " url-and-header " : " url ";
  var idx = cnti.indexOf(marker);
  if (idx == -1) { return cnti }
  var pattern = cnti.slice(0, idx).trim();
  var rest = cnti.slice(idx);
  if (marker == " url-and-header ") {
    var matched = pattern.match(/^(\"[^\"]+\")(\s+[\s\S]+)$/);
    if (matched) {
      return stripQuote(matched[1]) + matched[2] + rest;
    }
  }
  return stripQuote(pattern) + rest;
}

// cnt 预览只显示输出规则的类型和位置。
function RuleNoticeLabel(row) {
  var body = RuleNoteBody(row).trim().replace(/^-\s*/, "")
  if (/^hostname\s*=/i.test(body)) return "hostname"
  if (/\sdata-type\s*=/i.test(body)) return "Map Local"
  var filter = /^(AND|OR|NOT|URL-REGEX|DOMAIN(?:-SUFFIX|-KEYWORD|-WILDCARD|-REGEX)?|HOST(?:-SUFFIX|-KEYWORD|-WILDCARD)?|IP-CIDR6?|IP6-CIDR|IP-ASN|GEOIP|USER-AGENT|FINAL|RULE-SET|PROCESS-NAME)\s*,/i.exec(body)
  if (filter) return filter[1].toUpperCase()
  var jq = /(?:^|\s)(http-(?:request|response)-jq|(?:request|response)-body-json-(?:jq|del|replace))(?=\s|$)/i.exec(body)
  if (jq) return jq[1].toLowerCase()
  if (/^\S+\s+-url\s+/.test(body)) return "禁用" + noticeSeparator + RuleNoticeLabel(body.replace(/\s+-url\s+/, " url "))
  var rewrite = /\s(?:url(?:-and-header)?|-)\s+(302|307|reject(?:-200|-dict|-array|-img)?|echo-response|script-(?:echo-response|(?:request|response)-(?:header|body))|(?:request|response)-(?:body|header)|jsonjq-(?:request|response)-body)(?=\s|$)/i.exec(body)
  if (rewrite) return rewrite[1].toLowerCase()
  if (/\bscript-path\s*=/i.test(body)) return "Surge Script"
  return "规则条目"
}

function NotifyRuleResult(kind, rows, report, emptyList) {
  var hostnameCount = 0, remoteFinals = 0
  var kept = 0, disabled = kind == "重写" ? disabledWithoutOutput : 0
  var preview = []
  var nonEmptyRows = 0
  for (var i = 0; i < rows.length; i++) {
    var body = RuleNoteBody(rows[i]).trim()
    if (!body) continue
    nonEmptyRows++
    if (kind == "分流" && remoteResource && /^final\s*,/i.test(body)) remoteFinals++
    if (Pcnt && preview.length < 10) {
      preview.push("输出第 " + (i + 1) + " 行" + noticeSeparator + RuleNoticeLabel(rows[i]))
    }
    if (/^hostname\s*=/.test(body)) {
      hostnameCount += body.slice(body.indexOf("=") + 1).split(",").filter(host => host.trim()).length
    } else if ((moduleIssues || preserveDisabled) && /^\S+\s+-url\s+/.test(body)) {
      disabled++
    } else if (!/^-|^\S+\s+-\s+/.test(body)) {
      kept++
    }
  }

  var hasOutput = kept > 0 || hostnameCount > 0 || disabled > 0
  var filteredOut = !hasOutput && (report.filtered > 0 || report.hostnameFiltered > 0)
  var hasResult = hasOutput || emptyList || filteredOut
  var showPreview = preview.length > 0
  var failures = report.failures.groups
  var compatibility = []
  if (hasOutput || filteredOut) {
    failures = report.failures.groups.filter(item => !item.compatibility)
    if (Pntf0 == 1 || Pcnt) compatibility = report.failures.groups.filter(item => item.compatibility)
  }
  var skipped = failures.reduce((n, item) => n + item.count, 0)
  var compatibleCount = compatibility.reduce((n, item) => n + item.count, 0)
  var changed = report.warnings.length
  var hostnameFailures = report.hostnameFailures
  var hostnameIssues = hostnameFailures.length
  var hostnameFilteredOut = report.hostnameEmpty && (Pntf0 == 1 || Pcnt)
  var ruleSets = report.ruleSets?.length || 0
  var action = ruleSets ? (version && version < 670 ? undefined : AddResourceURL({[Field.filter]: report.ruleSets})) : LoonRemoteAction()
  var remoteDetails = ruleSets ? ["发现 " + ruleSets + " 条 RULE-SET 引用。" +
    (action ? "点按通知，按列出的顺序确认添加。" : "请按源配置的顺序手动添加。")] : LoonRemoteDetails(action)
  var critical = changed > 0 || hostnameIssues > 0 || failures.some(item => item.critical) ||
    remoteDetails.length > 0
  if (!ShouldNotifyResult(hasResult, skipped, critical, showPreview || (Pcnt && filteredOut))) return

  var skipInTitle = hasOutput && skipped > 0
  var counts = [(remoteFinals ? "输出 " : disabled ? "启用 " : "保留 ") + kept + " 条"]
  if (remoteFinals) counts.push("远程忽略兜底 " + remoteFinals + " 条")
  if (disabled) counts.push("禁用 " + disabled + " 条")
  var removed = Math.max(0, report.filtered - (report.disabledFallback?.length || 0))
  if (removed) counts.push("筛除 " + removed + " 条")
  if (skipped && !skipInTitle) counts.push("跳过 " + skipped + " 条")
  if (compatibleCount) counts.push("兼容跳过 " + compatibleCount + " 条")
  if (changed) counts.push("行为变化 " + changed + " 条")
  if (report.duplicates) counts.push("去重 " + report.duplicates + " 条")
  if (hostnameCount || report.hostnameFiltered || hostnameIssues) counts.push("主机名 " + hostnameCount + " 个")
  if (report.hostnameFiltered) counts.push("主机名筛除 " + report.hostnameFiltered + " 个")
  if (hostnameIssues) counts.push("主机名问题 " + hostnameIssues + " 项")

  var guidance = hostnameFilteredOut ? "主机名筛选后无匹配项，请检查 inhn/outhn 或正则。" :
    filteredOut ? "请检查筛选参数。" : !hasResult && !skipped && !hostnameIssues && !remoteDetails.length ?
      "未识别到可导入的规则。" : ""
  var details = remoteDetails.concat(NoticeFailureDetails(RuleFailureGroups(failures.concat(hostnameFailures, report.warnings, compatibility)),
    changed + skipped + hostnameIssues + compatibleCount, noticeDetailLimit - Number(!!guidance) - remoteDetails.length))
  if (guidance) details.push(guidance)
  if (Pntf0 != 0 && (Pdbg || typeU == "X")) {
    var format = typec == "filter-v2rayn" ? "v2rayN JSON" : typec.endsWith("-shadowrocket") ? "Shadowrocket" :
      type0 == "sgmodule" ? "Surge 模块" : type0 == "rewrite" ? "重写" : "分流"
    details.push("识别格式" + noticeSeparator + format)
  }
  var listing = preview.length ? "规则预览\n" + preview.join("\n") : ""
  if (preview.length && nonEmptyRows > preview.length) listing += "\n另 " + (nonEmptyRows - preview.length) + " 条未展开"
  var title
  if (filteredOut) title = "⚠️ 筛选后无" + kind + "规则"
  else if (ruleSets) title = "ℹ️ 检测到远程规则集"
  else if (!skipped && !hostnameIssues && loonRemote?.count) title = "ℹ️ 检测到 Loon 远程资源"
  else if (emptyList) title = "ℹ️ " + kind + "列表为空"
  else if (!hasOutput) title = hostnameIssues && !skipped ? "❌ 未导入主机名" : "❌ 未导入" + kind + "规则"
  else if (skipInTitle) title = "⚠️ " + skipped + " 条" + kind + "规则未导入"
  else if (hostnameIssues && !changed) title = hostnameCount ? "⚠️ 重写主机名需检查" : "⚠️ 重写主机名未导入"
  else if (critical) title = "⚠️ " + kind + "处理需检查"
  else if (listing) title = "ℹ️ " + kind + "解析明细"
  else if (compatibleCount) title = "ℹ️ " + kind + "解析汇总"
  else title = "✅ " + kind + "解析完成"
  NotifyResource(title, details, counts.join(noticeSeparator), action, listing)
}

// 失败总数用于结果判断。每个原因只持有通知能展示的不同原文。
function RuleFailureLog() {
  var reasons = new Map()
  return {length: 0, groups: [], push(item) {
    this.length++
    var key = (item.compatibility ? "c:" : "f:") + item.reason
    var group = reasons.get(key)
    if (!group) {
      group = {reason: item.reason, compatibility: item.compatibility, critical: false, count: 0, samples: []}
      reasons.set(key, group)
      this.groups.push(group)
    }
    group.count++
    group.critical ||= !!item.critical
    if (group.samples.length < noticeExampleLimit && !group.samples.includes(item.rule)) group.samples.push(item.rule)
  }}
}

function RuleFailureGroups(failures) {
  var groups = new Map()
  for (var item of failures) {
    var group = groups.get(item.reason)
    if (!group) {
      group = {reason: item.reason, count: 0, critical: false, samples: []}
      groups.set(item.reason, group)
    }
    group.count += item.count ?? 1
    group.critical ||= !!item.critical
    for (var sample of item.samples ?? [item.rule]) {
      if (group.samples.length < noticeExampleLimit && !group.samples.includes(sample)) group.samples.push(sample)
    }
  }
  return Array.from(groups.values())
}

// ⟦2026-11-02 18:07⟧ reject/跳转重写转换排除已识别的分流，避免把末尾策略误转为 url reject。
function ShortReject(row) {
  return /^("(?:\\.|[^"\\])+"|'(?:\\.|[^'\\])+'|\S+)[ \t]+(?:([-_])[ \t]+)?(reject(?:-200|-img|-dict|-array)?)(?:\s+(?:#|;|\/\/).*)?\s*$/i.exec(row.trim())
}

function NativeRewriteSpacing(row) {
  return row.replace(/^(\S+(?:[ \t]+\S+(?=[ \t]+url-and-header[ \t]))?)[ \t]+(url(?:-and-header)?)[ \t]+(reject(?:-[a-z0-9-]+)?|30[27]|(?:(?:script|jsonjq)-)?(?:request|response)-(?:header|body)|(?:script-)?echo-response)(?=\s|$)/i,
    (_, pattern, separator, action) => pattern + " " + separator.toLowerCase() + " " + action.toLowerCase())
}

function isQuanXRewrite(content, report) {
  var cnt = content
  var cnt0=[]
  var failures = report.failures
  var section = "", inComment = false, sectionInComment = false
  var loonModule = typec == "rewrite-loon" || IsLoonPlugin()
  var surgeProfile = typec == "rewrite-surge-profile"
  for (var i = 0; i< cnt.length; i++){
    if(cnt[i]){
      var originalRewrite = cnt[i].replace(/\r$/, "")
      var cnti = originalRewrite.trim()
      var noteParts = RuleNoteSplit(cnti)
      cnti = NativeRewriteSpacing(RuleAlias(noteParts.body))
      if (preserveDisabled && /^\S+\s+-url\s+/i.test(cnti)) {
        cnti = cnti.replace(/^(\S+)\s+-url\s+(\S+)/i, (_, pattern, action) => pattern + " -url " + action.toLowerCase())
      }
      if (!noteParts.note && /^\{#/.test(cnti)) { continue } // 未闭合说明不作为重写正文透传。
      if (!cnti || /^(?:#|;|\/\/)/.test(cnti)) { continue }
      // ⟦2026-09-16 16:36 +08⟧ 注释内的配置区段仅在该注释中有效，不延续到脚本正文。
      if (/^\/\*/.test(cnti)) { inComment = inComment || cnti.indexOf("*/", 2) == -1; continue }
      if (/^\*+\/(?:\s|$)/.test(cnti)) {
        if (sectionInComment) { section = "" }
        inComment = false; sectionInComment = false; continue
      }
      if (/^\[[^\]]+\]$/.test(cnti)) {
        section = cnti.toLowerCase()
        if (surgeProfile && section == "[filter]") section = "[rule]"
        sectionInComment = inComment
        continue
      }
      if (surgeProfile && !rewriteProfileSection.test(section)) continue
      if ((moduleIssues || preserveDisabled) && /^\S+\s+-url\s+\S+/.test(cnti)) {
        cnt0.push(RuleNoteJoin(noteParts.note, cnti))
        continue
      }
      if (/^hostname\s*=/i.test(cnti)) {
        cnt0.push(originalRewrite)
        continue
      }
      if (typec == "rewrite-shadowrocket" && section == "[header rewrite]") {
        failures.push({rule: originalRewrite, reason: "Header Rewrite 的动作需手动转换", critical: true})
        continue
      }
      if ((section == "[body rewrite]" && /^http-response(?:[ \t]|$)/i.test(cnti)) ||
          (!section && !inComment && BeginsSurgeResponseBody(cnti))) {
        var bodyRules = SurgeResponseBody2QX(cnti, noteParts.note, report, originalRewrite)
        if (!bodyRules.length) {
          failures.push({rule: originalRewrite, reason: "Surge 正文重写缺少 URL 或完整替换对，或字段无法等价转换"})
        }
        for (var bodyRule of bodyRules) {
          report.surgeBodyRows.add(bodyRule)
          cnt0.push(bodyRule)
        }
        continue
      }
      var loonKind = LoonRewriteKind(cnti, section, loonModule)
      if (loonKind) {
        try {
          var convertedLoon = LoonRewrite2QX(cnti, loonKind)
          if (convertedLoon) cnt0.push(RuleNoteJoin(noteParts.note, convertedLoon))
        } catch (err) {
          failures.push({rule: originalRewrite, reason: err.nodeReason || "Loon 重写参数无法读取", critical: true})
        }
        continue
      }
      var surgeScripts = SurgeHTTPScript(cnti, originalRewrite, noteParts.note, report)
      if (surgeScripts) {
        cnt0.push(...surgeScripts)
        continue
      }
      if (ruleRegexLine.test(cnti)) {
        var regexRule = Rule_Policy(noteParts.note + cnti, report, originalRewrite)
        if (!regexRule) continue
        if (Pmix || !/^host-wildcard\s*,/i.test(RuleNoteBody(regexRule))) {
          cnt0.push(regexRule)
        } else {
          failures.push({rule: originalRewrite, reason: "重写资源混合分流需要 Quantumult X build 844 或更新版本", critical: true})
        }
        continue
      }
      // 分流区段外只识别已知类型且逗号后仍有内容的行，不再把 url, 等 JS 字段视为分流。
      var filterRule = IsMixedRule(cnti) ||
        (typec == "rewrite-rules" || section == "[rule]" || section == "[filter]" || section == "[filter_local]") && /^[a-z][\w-]*\s*,/i.test(cnti)
      var failureCount = failures.length
      var redirect = !filterRule && ShadowrocketRedirect(cnti)
      if (redirect) {
        if (redirect.action == "header" || /\s/.test(redirect.pattern)) {
          failures.push({rule: originalRewrite, reason: redirect.action == "header" ?
            "HEADER 无法等价转换为 Quantumult X 的请求重写" : "重定向正则包含无法表示的空白",
            compatibility: version >= 991 && redirect.action == "header", critical: true})
        } else {
          cnt0.push(RuleNoteJoin(noteParts.note, redirect.pattern + " url " + redirect.action + " " + redirect.target))
        }
        continue
      }
      var short = !filterRule && ShortReject(cnti)
      if (short && (section == "[url rewrite]" || /^["']?\^?https?/i.test(cnti))) {
        var action = short[3].toLowerCase()
        if (short[2] == "_" && action == "reject") action = "reject-200"
        var pattern = UnquoteRuleField(short[1])
        if (!/\s/.test(pattern)) {
          cnt0.push(RuleNoteJoin(noteParts.note, pattern + " url " + action))
          continue
        }
      }
      var rocket = !filterRule && ShadowrocketReject(cnti)
      if (rocket) {
        cnt0.push(RuleNoteJoin(noteParts.note, RewritePatternQuoteFix(rocket[1] + " url " + rocket[2].toLowerCase())))
        continue
      }
      // echo-response 修复说明 ⟦2026-09-16 09:15:50 +08⟧
      // ⟦2026-09-16 10:32 +08⟧ 拦截上一版本生成的本地辅助脚本引用，不影响用户自己的远程脚本参数。
      if (!/^(?:#|;|\/\/)/.test(cnti) && /\surl(?:-and-header)?\s+script-echo-response\s+resource-parser-response\.js(?:#[^\s]*)?$/i.test(cnti)) {
        failures.push({rule: originalRewrite, reason: "旧版本地辅助脚本引用已停用，解析器不能自动部署该文件", critical: true})
        continue
      }
      // 内联 text 优先保留正文效果，不引入额外文件依赖。
      if (IsMapLocalInline(cnti)) {
        var inlineRewrite = MapLocalInline2QX(cnti, failures, originalRewrite)
        if (inlineRewrite) {
          var converted = RuleNoteJoin(noteParts.note, RewritePatternQuoteFix(inlineRewrite))
          cnt0.push(converted)
          if (/\surl\s+response-body\s/.test(inlineRewrite)) {
            report.changes.set(converted, {rule: originalRewrite, critical: true,
              reason: "已导入为 response-body，仍会请求上游，原状态码和响应头可能不同"})
          }
        }
        continue
      }
      // jq 先于脚本识别，避免表达式里的 type/pattern/http-response 被误认为脚本参数。
      if (IsJsonJQRewrite(cnti)) {
        if (version < 845) {
          failures.push({rule: originalRewrite, reason: "jsonjq 需要 Quantumult X build 845 或更新版本", critical: true})
          continue
        }
        cnti = JsonJQRewrite2QX(cnti)
        if (!cnti) {
          var reason = /^http-(?:request|response)-jq\s+http-(?:request|response)(?:-jq)?\s/i.test(noteParts.body) ?
            "jq 规则的 URL 位置多出 http-request/http-response 动作，源格式错误" : "jq 规则缺少有效 URL、表达式，或引号未闭合"
          failures.push({rule: originalRewrite, reason})
        }
      } else if (/^\S+(?:\s+\S+(?= url-and-header ))? url(?:-and-header)? (?:jsonjq-(?:request|response)-body|(?:script-)?(?:request|response)-(?:header|body)|(?:script-)?echo-response|30[27]|reject(?:-[\w-]+)?)(?:\s|$)/i.test(cnti)) {
        // 原生重写的参数可能包含 http-response、pattern 等文本，不能再次派发为外部脚本。
      } else if (filterRule && /^(?:AND|OR|NOT)\s*,/i.test(cnti)) {
        var children = Pmix && SimpleRuleOR(noteParts.note + cnti)
        if (children) {
          cnt0.push(...children.map(rule => Rule_Policy(rule, report, originalRewrite)).filter(Boolean))
          continue
        }
        report.missingCondition = true
        failures.push({rule: originalRewrite, reason: "逻辑组合规则无法直接转换，拆开会改变匹配条件", critical: true})
        continue
      } else if (cnti.indexOf("pattern")!=-1 && cnti.indexOf("type")!=-1 || cnti.indexOf("http-r")!=-1) {
        cnti=SGMD2QX(cnti, failures, originalRewrite)[0] || ""
        //console.log(cnti)
      }else if (!filterRule && (cnti.indexOf(" 302")!=-1 || cnti.indexOf(" 307")!=-1 || (/\s(_|-)\s(reject|REJECT)/.test(cnti)) || (/\sreject$/.test(cnti)) || (/\sreject-/.test(cnti))) && cnti.indexOf(" url ")==-1 && cnti.indexOf(" url-and-header ")==-1 ){
        cnti=SGMD2QX(cnti, failures, originalRewrite)[0] || ""
        //console.log("sss",cnti)
      }else if(cnti.indexOf(" data=")!=-1){
        cnti = SGMD2QX("[Map Local]\n"+cnti, failures, originalRewrite)[0] || ""
        //cnti=cnti.replace(/ /g, "").split("data=")[0] + " url " + "reject-dict"
      }else if(cnti.indexOf(" header")!=-1){
        cnti=SGMD2QX(cnti, failures, originalRewrite)[0] || ""
      }else if (cnti.indexOf(" url ")!=-1 && cnti.indexOf(" simple-response ")==-1 && cnti.indexOf(" url = ")==-1){ // 2023-03-09 去掉 quan类型的 simple- response
        cnti= cnti.split(" ")[1] == "url" ? cnti : ""
      } else if (cnti.indexOf(" url-and-header ")!=-1 ){ // url-and-header : ^https:xxx.com header-content url-and-header type-rule content
        cnti= cnti //cnti.split(" ")[2] == "url-and-header" ? cnti : ""
      } else if (filterRule) {
        if (Pmix==1) { cnti = Rule_Policy(noteParts.note + cnti, report, originalRewrite); cnti = RuleNoteBody(cnti) }
        else {
          failures.push({rule: originalRewrite, reason: "重写资源混合分流需要 Quantumult X build 844 或更新版本", critical: true})
          cnti = ""
        }
      } else {
        cnti=""
      }
      if (!cnti && failures.length == failureCount && (/^\[(?:rule|url rewrite|body rewrite|map local|script)\]$/.test(section) || /\sdata-type\s*=|^http-(?:request|response)(?:\s|$)/i.test(noteParts.body))) {
        failures.push({rule: originalRewrite, reason: "未识别到此条目的可靠 Quantumult X 转换语法"})
      }
      if (/\surl(?:-and-header)?\s+jsonjq-(?:request|response)-body\s/i.test(cnti) && version < 845) {
        failures.push({rule: originalRewrite, reason: "jsonjq 需要 Quantumult X build 845 或更新版本", critical: true})
        continue
      }
      if (cnti!="" && cnti.trim()[0]!="[" && !/^RULE-SET\s*,/i.test(cnti) && !/cronexp\=|type\=cron/.test(cnti.replace(/ /g,""))) { //&& !RuleK.some(RuleCheck)
        if (!(/\;$/.test(cnti))) { // 某些特殊情形 let url = xxx;
        // build 291 起，Quantumult X 可自行下载和缓存 HTTP(S) 正文。保留原始响应头及地址。
        var echo = cnti.match(/\surl(?:-and-header)?\s+echo-response\s+\S[\s\S]*?\s+echo-response(?:\s+([\s\S]*))?$/i)
        if (echo) {
          var echoBody = (echo[1] || "").trim().replace(/^(['"])([\s\S]*)\1$/, "$2")
          var echoReason = ""
          if (!echoBody) echoReason = "echo-response 缺少正文文件名或 HTTP(S) 地址"
          else if (/^(?!https?:\/\/)(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(echoBody)) {
            echoReason = "echo-response 的正文需要是本机 Data 目录中的文件或 HTTP(S) 地址"
          } else if (/^(?:\{[\s\S]*\}|\[[\s\S]*\]|<[\s\S]*>)$/.test(echoBody)) {
            echoReason = "echo-response 不接受内联正文，请使用本机 Data 文件或 HTTP(S) 地址"
          }
          if (echoReason) {
            failures.push({rule: originalRewrite, reason: echoReason, critical: !!echoBody})
            continue
          }
        }
        cnt0.push(RuleNoteJoin(noteParts.note, RewritePatternQuoteFix(cnti))) // 说明仅在正文通过检查后回附
        //$notify(cnti,"已经写入")
      }
      }
    }
  }
  //console.log(cnt0)
  return cnt0
}



// 按节点名排序。关键词分组仍匹配整条配置。
function QXSort(entries, para, useIndex) {
    if (para == "x") return shuffle(entries)
    for (var entry of entries) {
        entry.sortName = (useIndex ? entry.name.replace(/node_index_prefix\d?/g, "") : entry.name).trim()
    }
    var ascending = (a, b) => a.sortName == b.sortName ? 0 : a.sortName > b.sortName ? 1 : -1
    var descending = (a, b) => ascending(b, a)
    if (para == 1) {
        return entries.sort(ascending)
    } else if (para == -1) {
        return entries.sort(descending)
    }
    return Sort_KWD(entries, ascending, descending)
}
// 随机洗牌排序
function shuffle(arr) {
    var input = arr;
    for (var i = input.length - 1; i >= 0; i--) {
        var randomIndex = Math.floor(Math.random() * (i + 1));
        var itemAtIndex = input[randomIndex];
        input[randomIndex] = input[i];
        input[i] = itemAtIndex;
    }
    return input;
}

//根据指定规则排序
function Sort_KWD(entries, ascending, descending) {
  var groups = sortPatterns.map(() => [])
  var rest = []
  for (var entry of entries) {
    var i = 0
    while (i < sortPatterns.length && !sortPatterns[i].test(entry.row)) i++
    if (i == groups.length) rest.push(entry)
    else groups[i].push(entry)
  }
  if (PsortX == 1 || PsortX == -1) {
    for (var group of groups) group.sort(PsortX == 1 ? ascending : descending)
  }
  rest.sort(sortReverse ? descending : ascending)
  groups.push(rest)
  if (sortReverse) groups.reverse()
  var offset = 0
  for (var group of groups) for (var entry of group) entries[offset++] = entry
  return entries
}

// 只编译一次重命名操作，仍按参数顺序逐项应用。
function RenamePart(part) {
  // 先分隔 + 和 @，然后只解码一次。%2524 仍保留字面的 %24。
  return decodeURIComponent(part).replace(/\\?\$(type|emoji|tag|index)/g, (token, name) =>
    token[0] === "\\" ? token.slice(1) : "node_" + (name === "type" ? "type_para" : name === "emoji" ? "emoji_flag" : name) + "_prefix")
}
function CompileRename(parameters) {
  var operations = parameters.map(parameter => {
    var [from, to] = parameter.split("@")
    if (from) from = RenamePart(from)
    if (to) to = RenamePart(to)
    if (from && to) {
      var pattern = new RegExp(escapeRegExp(from), "gm")
      return name => name.replace(pattern, to)
    }
    if (from && to === "") return name => from + ((Pemoji == 1 || Pemoji == 2) && Prname ? emoji_del(name) : name.trim())
    if (!from && to) return name => name.trim() + to
    if (from && from.includes("☠️")) {
      var deletions = Dot2(from.slice(0, -2)).split(".").map(part => new RegExp(escapeRegExp(ToDot(part)), "gm"))
      return name => deletions.reduce((text, pattern) => text.replace(pattern, ""), name)
    }
    if (from === "" && to === "") return name => name.replace(/@/g, "")
    return name => name
  })
  return row => {
    var [head, name] = NodeTagParts(row)
    name = name.trim()
    for (var apply of operations) name = apply(name)
    return head + name
  }
}

function RenameScript(servers, script) {
    try {
        const tools = Tools();
        const load = new Function("$", script + "\n;return rename;");
        const names = load(tools.rename)(tools.getNodeInfo(servers));
        if (Array.isArray(names) && names.length === servers.length &&
            Array.from(names).every(name => typeof name === "string" && !/[\r\n\x00-\x1f\x7f\u0085\u2028\u2029]/.test(name))) {
            return servers.map((row, i) => row.replace(/(,\s*tag=).*$/, (_, field) => field + names[i]));
        }
        nodeIssues.push("脚本重命名失败" + noticeSeparator + "srename 需为每个节点返回一个名称。");
    } catch (err) {
        nodeIssues.push("脚本重命名失败，请检查 srename 参数。");
    }
    return servers;
}

//删除 emoji 
function emoji_del(str) {
    return str.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/g, "").trim();//unescape(escape(str).replace(/\%uD.{3}/g, ''));
}

//为节点名添加 emoji
function get_emoji(emojip, sname) {
  if (!get_emoji.dict) {
   var Lmoji = {
    "🏳️‍🌈": ["流量", "套餐", "剩余", "重置", "到期" , "时间", "应急", "过期", "Bandwidth", "expire", "Traffic", "traffic"],
    "🇴🇲": ["阿曼", " OM "],
    "🇦🇩": ["安道尔","安道爾", "Andorra"],
    "🇦🇴": ["安哥拉"],
    "🇦🇫": ["阿富汗"],
    "🇩🇿": ["阿尔及利亚","阿爾及利亞"],
    "🇫🇴": ["法羅群島","法罗群岛"],
    "🇧🇲": ["百慕大"],
    "🇦🇽": ["奧蘭群島", "奥兰群岛"],
    "🇦🇿": ["阿塞拜疆","Azerbaijan"],
    "🇦🇹": ["奥地利", "奧地利", "Austria", "维也纳"],
    "🇦🇺": ["AU", "Australia", "Sydney", "澳大利亚", "澳洲", "墨尔本", "悉尼" ,"土澳", "京澳","廣澳","滬澳","沪澳","广澳"],
    "🇧🇪": ["BE", "比利時","比利时","Belgium"],
    "🇧🇬": ["保加利亚", "保加利亞","Bulgaria"],
    "🇵🇰": ["巴基斯坦","Pakistan", "PAKISTAN"],
    "🇧🇭": ["巴林","Bahrain"],
    "🇵🇾": ["巴拉圭","Paraguay"],
    "🇧🇧": ["巴巴多斯"],
    "🇬🇶": ["赤道几内亚","赤道幾內亞"],
    "🇹🇱": ["东帝汶","東帝汶"],
    "🇰🇭": ["柬埔寨","Cambodia"],
    "🇿🇼": ["津巴布韦","津巴布韋"],
    "🇺🇦": ["烏克蘭","乌克兰","Ukraine"],
    "🇺🇿": ["乌兹别克斯坦", "烏茲別克斯坦","Uzbekistan"],
    "🇭🇷": ["克罗地亚","HR","克羅地亞", "Croatia"],
    "🇨🇦": ["CA", "Canada","CANADA", "CAN", "Waterloo", "加拿大", "蒙特利尔", "温哥华", "楓葉", "枫叶", "滑铁卢", "多伦多"],
    "🇨🇭": ["瑞士", "苏黎世", "Switzerland", "CH "],
    "🇳🇬": ["尼日利亚", "NG", "尼日利亞","拉各斯", "Nigeria"],
    "🇨🇿": ["Czechia", "捷克"],
    "🇸🇰": ["斯洛伐克", "SK" , "Slovakia"],
    "🇸🇮": ["斯洛文尼亚", "斯洛文尼亞", "Slovenia"],
    "🇦🇲": ["亚美尼亚", "亞美尼亞", "Armenia"],
    "🇷🇸": ["RS ","RS_", "塞尔维亚", "塞爾維亞", "Seville", "Sevilla"],
    "🇲🇩": ["摩爾多瓦"," MD-","摩尔多瓦", "Moldova"," MD "],
    "🇩🇪": ["DE ", "DE-", "DE_", "German", "GERMAN", "德国", "德國", "法兰克福","京德","滬德","廣德","沪德","广德"],
    "🇩🇰": ["DK","DNK","丹麦","丹麥", "Denmark"],
    "🇪🇸": ["ES", "西班牙", "Spain"],
    "🇪🇺": ["EU", "欧盟", "欧罗巴","欧洲", "European"],
    "🇫🇮": ["Finland", "芬兰","芬蘭","赫尔辛基"],
    "🇫🇷": ["FR", "France", "法国", "法國", "巴黎"],
    "🇷🇪": ["留尼汪", "留尼旺", "Réunion", "Reunion"],
    "🇨🇼": ["库拉索", "庫拉索", "Curaçao"],
    "🇬🇧": ["UK", "GB ", "England", "United Kingdom", "英国", "伦敦", "英", "Britain"],
    "🇲🇴": ["MO", "Macao","Macau", "MAC", "澳门", "澳門", "CTM"],
    "🇰🇿": ["哈萨克斯坦", "哈薩克斯坦", "Kazakhstan"],
    "🇱🇦": ["老挝","老挝", "Laos"],
    "🇭🇺": ["匈牙利", "Hungary"],
    "🇭🇳": ["洪都拉斯"],
    "🇱🇹": ["立陶宛", "Lithuania"],
    "🇱🇰": ["斯里兰卡", "斯里蘭卡", "Sri Lanka"],
    "🇧🇾": ["BY","白俄罗斯","白俄羅斯", "White Russia", "Republic of Belarus", "Belarus"],
    "🇷🇺": ["RU ","RU-", "RU_", "RUS", "Russia", "俄罗斯", "毛子", "俄国", "俄羅斯", "伯力", "莫斯科", "圣彼得堡", "西伯利亚", "新西伯利亚", "京俄", "杭俄","廣俄","滬俄","广俄","沪俄"],
    "🇸🇬": ["SG", "Singapore","SINGAPORE", "新加坡", "狮城", "獅城", "沪新", "京新", "泉新", "穗新", "深新", "杭新", "广新","廣新","滬新"],
    "🇺🇸": ["US", "USA", "America", "United States", "美国", "美", "京美", "波特兰", "达拉斯", "俄勒冈", "凤凰城", "费利蒙", "硅谷", "矽谷", "拉斯维加斯", "洛杉矶", "圣何塞", "圣荷西", "圣克拉拉", "西雅图", "芝加哥", "沪美", "哥伦布", "纽约"],
    "🇹🇼": ["TW", "Taiwan","TAIWAN", "台湾", "台北", "台中", "新北", "彰化", "CHT", "台", "HINET"],
    "🇮🇩": ["ID ","ID-", "IDN ", "Indonesia", "印尼", "印度尼西亚", "雅加达"],
    "🇮🇪": ["Ireland", "IRELAND", "IE ", "爱尔兰", "愛爾蘭", "都柏林"],
    "🇮🇱": ["Israel", "以色列"],
    "🇮🇳": ["India", "IND", "INDIA","印度", "孟买", "Mumbai","IN "],
    "🇮🇸": ["IS","ISL", "冰岛","冰島", "Iceland"],
    "🇰🇵": ["KP", "朝鲜", "North Korea","朝鮮"],
    "🇰🇷": ["KR", "Korea", "KOR", "韩国", "首尔", "韩", "韓","春川"],
    "🇬🇭": ["加纳", "Ghana", "迦納"],
    "🇱🇺": ["卢森堡", "盧森堡", "LU ", "Luxembourg"],
    "🇱🇻": ["Latvia", "Latvija", "拉脱维亚"],
    "🇧🇩": ["孟加拉", "Bengal"],
    "🇲🇽️": [" MEX", "MX", "墨西哥", "Mexico", "MEXICO"],
    "🇲🇾": [" MY", "MY-", "Malaysia","MALAYSIA", "马来西亚", "马来", "馬來", "大马", "大馬", "馬來西亞", "吉隆坡"],
    "🇲🇲": ["缅甸","緬甸"],
    "🇳🇮": ["尼加拉瓜"],
    "🇳🇱": [" NL","NL-", "Netherlands", "荷兰", "荷蘭", "尼德蘭", "阿姆斯特丹"],
    "🇵🇭": [" PH", "Philippines", "菲律宾", "菲律賓"],
    "🇷🇴": [" RO ", "罗马尼亚", "Rumania", "羅馬尼亞"],
    "🇸🇦": ["沙特", "利雅得", "Saudi Arabia", "Saudi"],
    "🇸🇪": ["SE", "Sweden","瑞典"],
    "🇹🇭": [" TH", "Thailand", "泰国", "泰國", "曼谷"],
    "🇹🇷": ["TR ","TR-", "TR_", "TUR", "Turkey", "土耳其", "伊斯坦布尔"],
    "🇻🇳": ["VN", "越南", "胡志明市", "Vietnam"],
    "🇮🇹": ["Italy", " IT ", "Nachash", "意大利", "米兰", "義大利"],
    "🇿🇦": ["South Africa", "南非", "Johannesburg"],
    "🇦🇪": ["United Arab Emirates", "阿联酋","AE ", "迪拜", "阿聯酋", "Dubai"],
    "🇧🇷": ["BR", "Brazil", "巴西", "圣保罗"],
    "🇯🇵": ["JP", "Japan","JAPAN", "日本", "东京", "大阪", "埼玉", "京日", "苏日", "沪日","上日", "穗日", "川日", "中日", "泉日", "杭日", "深日", "辽日", "广日", "Tokyo"],
    "🇦🇷": ["AR ", "Argentina", "阿根廷","AR-"],
    "🇳🇴": ["Norway", "挪威", "NO"],
    "🇵🇱": [" PL", "POL", "波兰","波蘭", "Poland"],
    "🇨🇱": ["智利","Chile","CHILE"],
    "🇳🇿": ["新西蘭","新西兰", "New Zealand"],
    "🇬🇷": ["希腊","希臘", "Greece"],
    "🇪🇬": ["埃及", "Egypt"],
    "🇮🇲": ["马恩岛","馬恩島", "Isle of Man", "Mannin"],
    "🇵🇹": ["葡萄牙", "Portugal"],
    "🇲🇳": ["蒙古", "Mongolia"],
    "🇵🇪": ["秘鲁","祕魯", "Peru"],
    "🇨🇴": ["哥伦比亚", "哥倫比亞", "Colombia"],
    "🇪🇪": ["爱沙尼亚", "愛沙尼亞", "Estonia"],
    "🇱🇾": ["利比亚","利比亞", "Libya"],
    "🇲🇰": ["马其顿","馬其頓", "Macedonia"],
    "🇲🇹": ["马耳他", "馬其他", "Malta"],
    "🇻🇪": ["委内瑞拉", "Venezuela"],
    "🇧🇦": ["波黑共和国","波黑", "Bosnia and Herzegovina"],
    "🇬🇪": ["格魯吉亞","格鲁吉亚", "Georgia"],
    "🇦🇱": ["阿爾巴尼亞","阿尔巴尼亚", "Albania"],
    "🇨🇾": ["CY","塞浦路斯", "Cyprus"],
    "🇨🇷": ["哥斯达黎加", "哥斯達尼加", "Costa Rica"],
    "🇹🇳": ["突尼斯", "Tunisia"],
    "🇻🇦": ["梵蒂冈","梵蒂岡"],
    "🇷🇼": ["卢旺达","盧旺達"],
    "🇵🇦": ["巴拿马","巴拿馬", "Panama"],
    "🇮🇷": ["伊朗", "Iran"],
    "🇯🇴": ["约旦", "約旦", "Jordan"],
    "🇺🇾": ["乌拉圭" , "烏拉圭", "Uruguay"],
    "🇰🇪": ["肯尼亚", "肯尼亞", "Kenya"],
    "🇰🇬": ["吉尔吉斯坦","吉尔吉斯斯坦", "Kyrghyzstan"],
    "🇳🇵": ["尼泊尔", "尼泊爾", "Nepal"],
    "🇽🇰": ["科索沃", "Kosovo"],
    "🇲🇦": ["摩洛哥", "Morocco"],
    "🇪🇨": ["厄瓜多尔", "厄瓜多爾", "EC", "Ecuador"],
    "🇲🇺": ["毛里求斯", "Mauritius"],
    "🇵🇷": ["波多黎各", "PR ","PR-", "Puerto Rico"],
    "🇬🇹": ["危地马拉", "危地馬拉", " GT "],
    "🇭🇰": ["HK", "Hongkong", "Hong Kong", "HongKong", "HONG KONG","香港", "深港", "沪港", "呼港", "HKT", "HKBN", "HGC", "WTT", "CMI", "穗港", "京港", "港"],
    "🇨🇳": ["CN", "China", "回国", "中国","中國", "江苏", "北京", "上海", "广州", "深圳", "杭州", "徐州", "青岛", "宁波", "镇江", "back"],
    "🇨🇺": ["古巴"],
    "🇸🇲": ["圣马力诺","聖馬利諾"],
    "🇰🇾": ["开曼群岛","開曼群島"],
    "🇫🇯": ["斐济","斐濟"],
    "🇬🇱": ["格陵兰","格陵蘭"],
    "🇬🇮": ["直布罗陀","直布羅陀"],
    "🇲🇪": ["黑山"],
    "🇱🇮": ["列支敦士登"],
    "🇬🇺": ["关岛","關島"],
    "🇦🇶": ["南极","南極"],
    "🇧🇹": ["不丹"], 
    "🇲🇻": ["马尔代夫", "馬爾代夫"],
    "🇮🇶": ["伊拉克"],
    "🇸🇨": ["塞舌尔","塞舌爾"],
    "🇶🇦": ["卡塔尔", "卡塔爾", " QA "],
    "🇸🇾": ["叙利亚", "敘利亞", " SY "],
    "🇱🇧": ["黎巴嫩","LB", "Lebanon"],
    "🇧🇳": ["文莱","汶萊", "BRN","Negara Brunei Darussalam"],
    "🇨🇻": ["佛得角"],
    "🇸🇷": ["苏里南","蘇里南"],
    "🇲🇨": ["摩纳哥","摩納哥"],
    "🇯🇲": ["牙买加","牙買加 "],
    "🌏": ["亚洲","Asia"],
    "🇹🇬": ["多哥"],
    "🇵🇸": ["巴勒斯坦"],
    "🇬🇫": ["法屬圭亞那","法属圭亚那"],
    "🇹🇹": ["特立尼达和多巴哥","特立尼達和多巴哥"]
  }
    get_emoji.dict = [Lmoji, JSON.parse(JSON.stringify(Lmoji).replace(/🇹🇼/g, " 🇨🇳"))]
  }
    var cnt = get_emoji.dict[emojip == 1 ? 0 : 1]
    var flag = 0;
    for (var key in cnt) {
        var dd = cnt[key]
        for (var i in dd) {
            if (sname.indexOf(dd[i]) != -1) {
                flag = 1;
                var nname = key + " " + sname.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/g, "").trim(); // use regex to remove the original flag
                return [nname,key]
            }
        }
    }
    if (flag == 0) { return ["🏴‍☠️ " + sname.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/g, "").trim(), "🏴‍☠️"] }
}

//emoji 处理
function emoji_handle(servers, Pemoji) {
    var nlist = []
    var ser0 = servers

    for (var i = 0; i < ser0.length; i++) {
        if (ser0[i].indexOf("tag=") != -1) {
            var [hd, oname] = NodeTagParts(ser0[i])
            oname = oname.trim()
            var nname = oname;//emoji_del(oname);
            // Code: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2, Emoji: https://emojipedia.org/flags/
            if (Pemoji == 1) {
                var nname = get_emoji(1, nname)[0]
            } else if (Pemoji == 2) {
                var nname = get_emoji(2, nname)[0]
            } else if (Pemoji == -1) {
                nname = emoji_del(oname);
            }
            var nserver = hd + nname.replace("  ", " ").trim()
            nlist.push(nserver)
        }
    }
    return nlist
}

//Surge2QX 转换主函数
function Surge2QX(conf, sources, rawLine) {
  var rows = conf.split("\n")
  var nodes = []
  for (var index = 0; index < rows.length; index++) {
    var row = rows[index]
    var hy2Kind = HY2LineKind(row)
    var isHy2 = hy2Kind == "surge" || hy2Kind == "loon"
    var isMieru = MieruLineKind(row) == "loon"
    var isLoon = IsLoonNode(row)
    if (!isHy2 && !isMieru && !isLoon && !isSurge(row)) continue
    var source = {format: isLoon ? "Loon" : "Surge", raw: rawLine ?? row.replace(/\r$/, "")}
    if (isHy2 || isMieru) {
      var extended = isHy2 ? HY2Convert(hy2Kind, row, source) : MieruConvert("loon", row, source)
      if (extended) {
        nodes.push(extended)
        if (sources) sources.push(source)
      }
      continue
    }
    var protocol = row.split("=")[1].split(",")[0].trim().toLowerCase()
    var node = ""
    var skippedBefore = PNS
    try {
      if (isLoon) node = Loon2QX(row, source)
      else if (protocol == "trojan") node = Strojan2QX(row)
      else if (protocol == "http" || protocol == "https") node = SurgeProxyQX(row, protocol)
      else if (protocol == "vmess") node = SVmess2QX(row)
      else if (protocol == "ss") node = SSS2QX(row)
      else if (protocol == "socks5" || protocol == "socks5-tls") node = SurgeProxyQX(row, protocol)
      else if (protocol == "custom") node = SCT2QX(row)
      else if (protocol == "anytls") {
        if (!(version > 913)) {
          NodeSkip("anytls", "需要 Quantumult X build 914+", true, source)
          continue
        }
        node = SATS2QX(row)
      } else {
        NodeSkip(protocol, unsupportedProtocolMessage, true, source)
        continue
      }
      if (!node) {
        if (PNS == skippedBefore) NodeSkip(protocol, "无法读取节点字段", false, source)
        continue
      }
      if (Pudp0 != 0) node = XUDP(node, Pudp0)
      if (Ptfo0 != 0) node = XTFO(node, Ptfo0)
      if (row.indexOf("test-url") != -1) {
        var checkurl = ", server_check_url" + row.split("test-url")[1].split(",")[0]
        node = node.replace(/\,(\s)*tag/, checkurl + ", tag")
      }
      nodes.push(node)
      if (sources) sources.push(source)
    } catch (err) {
      NodeSkip(protocol, err.nodeReason || "无法读取节点字段", !!err.nodeReason, source)
    }
  }
  return nodes
}

// surge2 中的 SS 类型写法(custom)
//🇷🇺 俄罗斯 GIA = custom, ip, 152, aes-128-gcm, password123, https://xxx/download/SSEncrypt.module, obfs=tls, obfs-host=xxx.windows.com, udp-relay=true
function SCT2QX(content) {
    var cnt = content;
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var pmtd = "method=" + cnt.split(",")[3].trim();
    var pwd = "password=" + cnt.split(",")[4].trim();
    if (cnt.indexOf("obfs") != -1) {
        pobfs = "obfs=" + cnt.replace(/obfs-host/, "").split("obfs")[1].split(",")[0].split("=")[1]
    } else { pobfs = "" }
    var phost = cnt.indexOf("obfs-host") != -1 ? "obfs-host" + cnt.split("obfs-host")[1].split(",")[0].trim() : "";
    if (phost != "") {
        pobfs = pobfs + ", " + phost
    }
    var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var pudp = paraCheck(cnt, "udp-relay") == "true" ? "udp-relay=true" : "udp-relay=false";
    var nserver = pobfs != "" ? "shadowsocks= " + [ipport, pmtd, pwd, pobfs, ptfo, pudp, tag].join(", ") : "shadowsocks= " + [ipport, pmtd, pwd, ptfo, pudp, tag].join(", ");
    return nserver
}


// surge3 中的 SS 类型
function SSS2QX(content) {
    var cnt = content;
    var cnts=cnt.replace(" ","").replace("\"","")
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var pmtd = "method=" + cnt.split("encrypt-method")[1].split(",")[0].split("=")[1];
    var pwd = "password=" + cnts.split("password=")[1].split(",")[0].replace("\"","")//.split("\"")[0];
    if (cnt.indexOf("obfs") != -1) {
        pobfs = "obfs=" + cnt.replace(/obfs-host/, "").split("obfs")[1].split(",")[0].split("=")[1]
    } else { pobfs = "" }
    var phost = cnt.indexOf("obfs-host") != -1 ? "obfs-host" + cnt.split("obfs-host")[1].split(",")[0].trim() : "";
    if (phost != "") {
        pobfs = pobfs + ", " + phost
    }
    var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var pudp = paraCheck(cnt, "udp-relay") == "true" ? "udp-relay=true" : "udp-relay=false";
    var nserver = pobfs != "" ? "shadowsocks= " + [ipport, pmtd, pwd, pobfs, ptfo, pudp, tag].join(", ") : "shadowsocks= " + [ipport, pmtd, pwd, ptfo, pudp, tag].join(", ");
    return nserver
}


// surge 中的 Vmess 类型
function SVmess2QX(content) {
    var cnt = content;
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var puname = cnt.indexOf("username") != -1 ? "password=" + cnt.split("username")[1].split(",")[0].split("=")[1].trim() : "";
    var pmtd = "method=aes-128-gcm";
    var ptls13 = paraCheck(cnt, "tls13") == "true" ? "tls13=true" : "tls13=false";
    var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
    if (paraCheck(cnt.replace(/tls13/, ""), "tls") == "true" && paraCheck(cnt.replace(/ws-header/, ""), "ws") == "true") {
        pobfs = "obfs=wss" + ", " + ptls13 + ", " + pverify
    } else if (paraCheck(cnt.replace(/ws-header/, ""), "ws") == "true") {
        pobfs = "obfs=ws"
    } else if (paraCheck(cnt.replace(/tls13/, ""), "tls") != "false") {
        pobfs = "obfs=over-tls" + ", " + ptls13 + ", " + pverify
    } else if (paraCheck(cnt.replace(/ws-header/, ""), "ws") == "false") {
        pobfs = ""
    }
    var puri = paraCheck(cnt, "ws-path") != "false" ? "obfs-uri=" + cnt.split("ws-path")[1].split(",")[0].split("=")[1].trim() : "obfs-uri=/"
    var phost = cnt.indexOf("ws-headers") != -1 ? "obfs-host=" + cnt.split("ws-headers")[1].split(",")[0].split("=")[1].split(":")[1].trim() : "";
    if (pobfs.indexOf("ws" || "wss") != -1) {
        if (phost != "") {
            pobfs = pobfs + ", " + puri + ", " + phost
        } else { pobfs = pobfs + ", " + puri }
    }
    var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var nserver = pobfs != "" ? "vmess= " + [ipport, puname, pmtd, pobfs, ptfo, tag].join(", ") : "vmess= " + [ipport, puname, pmtd, ptfo, tag].join(", ");
    return nserver
}

// 用于过滤非节点部分（比如整份配置中其它内容）
function isSurge(content) {
  var match = /^(?!\s*[#;\/\[])[^=\n]+=\s*([a-z][\w-]*)\s*,/i.exec(content)
  return !!match && ["http", "https", "ss", "trojan", "vmess", "custom", "socks5", "socks5-tls", "anytls", "wireguard", "tuic"].includes(match[1].toLowerCase())
}

// 用于参数检查
function paraCheck(content, para) {
  content=content.replace(/ /g,"")
  if (content.indexOf(para+"=") == -1) {
    return "false"
  } else {
      //console.log(para)
    return content.split(para+"=")[1].split(",")[0].trim()
  }
}
function SurgePassword(row) {
  var value = ProxyOption(row, "password")
  if (!LegacyNodeValue(value)) NodeInvalid("代理密码缺失或无效")
  return "password=" + value
}

//surge中 trojan 类型转换
function Strojan2QX(content) {
  var cnt = content;
  var tag = "tag=" + cnt.split("=")[0].trim();
  var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
  var pwd = SurgePassword(cnt)
  var ptls = "over-tls=true";
  var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
  var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
  var sni = ProxyTLSHost(cnt)
  var phost = sni ? "tls-host=" + sni : ""
  var ptls13 = paraCheck(cnt, "tls13") == "true" ? "tls13=true" : "tls13=false";
  var nserver = "trojan= " + [ipport, pwd, ptls, ptfo, ptls13, phost,pverify, tag].filter(Boolean).join(", ");
  return nserver
}

// surge中 anytls类型转换
function SATS2QX(content) {
  try {
    var cnt = content;
    var tag = "tag=" + cnt.split("=")[0].trim();
    var ipport = cnt.split(",")[1].trim() + ":" + cnt.split(",")[2].trim();
    var pwd = SurgePassword(cnt)
    var ptls = "over-tls=true";
    //var ptfo = paraCheck(cnt, "tfo") == "true" ? "fast-open=true" : "fast-open=false";
    var pverify = TLSCertParam(Pcert0, TLSFromProxyLine(cnt));
    var sni = ProxyTLSHost(cnt)
    var phost = sni ? "tls-host=" + sni : ""
    pudp = Pudp0 == -1 ? "udp-relay=false" : "udp-relay=true" // 默认开启
    var nserver = "anytls= " + [ipport, pwd, ptls, pverify, phost,pudp, tag].filter(Boolean).join(", ");
    return nserver
  } catch (error) {
    if (error.nodeReason) throw error
    return ""
  }
}


// Surge HTTP(S) 和 SOCKS5 共用位置或命名认证字段。
function SurgeProxyQX(cnt, protocol) {
  var start = cnt.indexOf("=")
  var fields = SplitLoonFields(cnt.slice(start + 1), "Surge")
  if (!fields[1]) NodeInvalid("代理地址为空")
  NodePort(fields[2])
  var parts = [fields[1] + ":" + fields[2]]
  var options = fields.slice(3)
  var credentials = {}
  if (options.length >= 2 && !/^[a-z][\w-]*\s*=/i.test(options[0])) {
    credentials.username = LoonUnquote(options.shift(), "Surge")
    credentials.password = LoonUnquote(options.shift(), "Surge")
  }
  for (var option of options) {
    var pair = /^(username|password)\s*=\s*(.*)$/i.exec(option)
    if (pair) credentials[pair[1].toLowerCase()] = LoonUnquote(pair[2], "Surge")
  }
  for (var key of ["username", "password"]) {
    if (credentials[key] === undefined) continue
    if (credentials[key] && !LegacyNodeValue(credentials[key])) NodeInvalid("代理认证字段含无法保留的分隔符")
    parts.push(key + "=" + credentials[key])
  }
  var settings = "," + options.join(",")
  var tls = protocol == "https" || protocol == "socks5-tls"
  parts.push("over-tls=" + tls)
  if (tls) {
    var sni = ProxyTLSHost(settings)
    if (sni) parts.push("tls-host=" + sni)
    parts.push(TLSCertParam(Pcert0, TLSFromProxyLine(settings)), "tls13=" + (ProxyOption(settings, "tls13") == "true"))
  }
  parts.push("fast-open=" + (ProxyOption(settings, "tfo") == "true"), "tag=" + cnt.slice(0, start).trim())
  return (protocol.startsWith("http") ? "http= " : "socks5= ") + parts.join(", ")
}

function IsTailscaleProxy(row) {
  return /^[ \t]*(?![#;\/\[\s])[^=\r\n]+=[ \t]*tailscale[ \t]*(?:,|$)/i.test(row)
}

function IsLoonNode(row, inProfile = false) {
  var match = /^(?![#;\/\[])[^=\r\n]+=\s*([a-z][\w-]*)\s*,(.*)$/i.exec(row.trim())
  if (!match) return false
  var type = match[1].toLowerCase()
  if (["shadowsocks", "shadowsocksr", "vless", "mieru", "snell"].includes(type)) return true
  if (inProfile && ["wireguard", "custom"].includes(type)) return true
  var address = /^[^,]+,[^,]+(?:,(.*))?$/.exec(match[2])
  if (!address) return false
  var tail = (address[1] ?? "").trim()
  var positional = tail && !/^[a-z][\w-]*\s*=/i.test(tail)
  if (["vmess", "trojan", "anytls", "hysteria2"].includes(type)) return !!positional
  if (["http", "https", "socks5"].includes(type)) {
    return inProfile || !!positional || match[1] != type ||
      /(?:^|,)\s*(?:tls-(?:cert|pubkey)-sha256|tls-profile|server-dns|ip-mode|always-use-connect)\s*[:=]/i.test(tail) ||
      type == "socks5" && (!tail || /(?:^|,)\s*over-tls\s*=/i.test(tail))
  }
  return false
}

// 引号内的逗号和 SSR 的旧式花括号参数属于原字段。
function SplitLoonFields(text, format = "Loon") {
  text = text.replace(/("(?:\\.|[^"\\])*"|\{[^{}]*\})|[ \t]+(?:#|;|\/\/).*$/g, (_, value) => value || "").trim()
  var result = []
  var field = /((?:"(?:\\.|[^"\\])*"|\{[^{}\r\n]*\}|[^",{}\r\n])*)(,|$)/gy
  do {
    var match = field.exec(text)
    if (!match) NodeInvalid(format + " 字段引号或分隔符无效")
    result.push(match[1].trim())
  } while (match[2])
  return result
}

function LoonUnquote(value, format = "Loon") {
  if (!value.startsWith('"')) return value
  try { return JSON.parse(value) }
  catch (err) { NodeInvalid(format + " 字段引号或转义无效") }
}

function ReadLoonOptions(parts, format = "Loon") {
  var options = Object.create(null)
  for (var part of parts) {
    if (!part) continue
    var pair = /^([a-z][\w-]*)\s*[:=]\s*(.*)$/i.exec(part)
    if (!pair) NodeInvalid(format + " 参数无效或重复")
    var key = pair[1].toLowerCase()
    var value = LoonUnquote(pair[2], format)
    if (options[key] && value && options[key] !== value) NodeInvalid(format + " 参数无效或重复")
    if (value || !(key in options)) options[key] = value
  }
  return options
}

function ReadLoonNode(line) {
  var equal = line.indexOf("=")
  var name = line.slice(0, equal).trim()
  var parts = SplitLoonFields(line.slice(equal + 1))
  var [protocol, server, port] = parts.splice(0, 3)
  var type = protocol.toLowerCase()
  var optionPattern = /^[a-z][\w-]*\s*[:=]/i
  var optionalAuth = ["http", "https", "socks5"].includes(type)
  var authLength = optionalAuth ? parts.length && !optionPattern.test(parts[0]) ? 2 : 0 :
    ["shadowsocks", "shadowsocksr", "vmess", "mieru"].includes(type) ? 2 : 1
  var auth = parts.splice(0, authLength).map(value => LoonUnquote(value))
  if (auth.length != authLength || auth.some(value => !NodeSafeValue(value))) {
    NodeInvalid("Loon 认证字段缺失或无法安全表示")
  }
  var rest = parts.findIndex(part => optionPattern.test(part))
  var legacy = parts.splice(0, rest < 0 ? parts.length : rest)
  var options = ReadLoonOptions(parts)
  if (optionalAuth && (options.username !== undefined || options.password !== undefined)) {
    if (auth.length || !NodeSafeValue(options.username) || !NodeSafeValue(options.password)) {
      NodeInvalid("Loon 认证字段缺失、冲突或无法安全表示")
    }
    auth = [options.username, options.password]
  }
  if (legacy.length) {
    var keys = type == "shadowsocks" ? ["obfs-name", "obfs-host"] :
      type == "shadowsocksr" ? ["protocol", "protocol-param", "obfs", "obfs-param"] : []
    if (keys.length != legacy.length || keys.some(key => options[key] !== undefined)) {
      NodeInvalid("Loon 位置字段无效或与命名参数冲突")
    }
    for (var i = 0; i < keys.length; i++) options[keys[i]] = LoonUnquote(legacy[i]).replace(/^\{(.*)\}$/, "$1")
  }
  return {type, name, host: NodeHost(server), port: NodePort(port), auth, options}
}

function LoonHostKey(host) {
  var text = host.toLowerCase().replace(/^\[([^\]]+)\]$/, "$1").replace(/\.$/, "")
  if (!text.includes(":") || !IsBareIPv6(text)) return text
  var tail = text.slice(text.lastIndexOf(":") + 1)
  if (IsIPv4(tail)) {
    var octets = tail.split(".").map(Number)
    text = text.slice(0, -tail.length) + ((octets[0] << 8) | octets[1]).toString(16) + ":" +
      ((octets[2] << 8) | octets[3]).toString(16)
  }
  var halves = text.split("::").map(half => half ? half.split(":") : [])
  var groups = halves.length == 1 ? halves[0] : [...halves[0], ...Array(8 - halves[0].length - halves[1].length).fill("0"), ...halves[1]]
  return groups.map(group => parseInt(group, 16).toString(16)).join(":")
}

function ReadLoonConnections(sections) {
  var dns = /^[ \t]*(?:dns|doh|doq|doh3)-server[ \t]*=[ \t]*[^#;\r\n \t]/im.test(sections.general ?? "") ||
    (sections.dns ?? "").split("\n").some(row => !IsRuleMetadata(row))
  var exact = new Map()
  var wildcards = []
  for (var row of (sections.host ?? "").split("\n")) {
    if (IsRuleMetadata(row)) continue
    var match = /^([^=]+?)\s*=\s*(.+)$/.exec(row.trim())
    if (!match) continue
    var name = LoonHostKey(match[1].trim())
    if (/^[\w.*?-]+$/.test(name) && /[*?]/.test(name)) {
      wildcards.push(new RegExp("^" + escapeRegExp(name).replace(/\\\*/g, ".*").replace(/\\\?/g, ".") + "$"))
    } else {
      var value = match[2].replace(/[ \t]+(?:#|;|\/\/).*$/, "").trim()
      var address = IsIPv4(value) || value.includes(":") && IsBareIPv6(value.replace(/^\[([^\]]+)\]$/, "$1"))
        ? NodeHost(value) : ""
      exact.set(name, exact.has(name) && exact.get(name) != address ? "" : address)
    }
  }
  if (dns || exact.size || wildcards.length) return {dns, exact, wildcards, wildcardMatches: new Map()}
}

function LoonProfileEndpoint(node, source) {
  if (!loonConnections || !node) return node
  var endpoint = /^([a-z][\w-]*\s*=\s*)([^,\s]+)(:\d+\s*,)/i.exec(node)
  if (!endpoint) return node
  var name = LoonHostKey(endpoint[2])
  var {dns, exact, wildcards, wildcardMatches} = loonConnections
  if (wildcards.length && !wildcardMatches.has(name)) wildcardMatches.set(name, wildcards.some(pattern => pattern.test(name)))
  var mapped = exact.get(name)
  if (!wildcardMatches.get(name)) {
    if (mapped && LoonHostKey(mapped) == name) return node
    if (mapped && /^(?:shadowsocks|vmess|vless|http|socks5|mieru)\s*=/i.test(endpoint[1]) &&
        !HasTLSTransport(node) && !QXNodeField(node, "obfs")) {
      return endpoint[1] + mapped + endpoint[3] + node.slice(endpoint[0].length)
    }
    if (!exact.has(name) && !(dns && !IsIPv4(name) && !name.includes(":"))) return node
  }
  return NodeSkip(endpoint[1].split("=")[0].trim(), "无法在节点资源中保留此 Loon 配置的 Host 或 DNS", true, source)
}

function LoonConnectionOptions(options, udp) {
  if (Object.keys(options).some(key => key.startsWith("shadow-tls-")) ||
      options["script-path"] || options["underlying-proxy"] || options["udp-port"]) {
    NodeInvalid("无法等价保留 Loon 节点的 ShadowTLS、上游代理或独立 UDP 端口")
  }
  if (options["server-dns"] || options["ip-mode"] && !/^(?:auto|dual)$/i.test(options["ip-mode"])) {
    NodeInvalid("无法等价保留 Loon 节点的专用 DNS 或地址族")
  }
  if ((Pudp0 == 1 || udp && Pudp0 != -1) && NodeBool(options["block-quic"], false)) {
    NodeInvalid("无法等价保留 Loon 节点的 QUIC 阻止开关")
  }
  if (options["tls-profile"] && !/^(?:global|default)$/i.test(options["tls-profile"])) {
    NodeInvalid("无法等价保留 Loon 节点的指定 TLS 指纹")
  }
}

function LoonSNI(options) {
  if (options.sni && options["tls-name"] && options.sni.toLowerCase() != options["tls-name"].toLowerCase()) {
    NodeInvalid("Loon SNI 与 tls-name 设置冲突")
  }
  var sni = options.sni || options["tls-name"]
  if (sni && sni.toLowerCase() == "off") NodeInvalid("当前目标格式无法保留禁用 SNI 的设置")
  return TLSHostValue(sni)
}

function LoonVerification(options) {
  return TLSFromSkipVerify(options["skip-cert-verify"], options["server-cert-verify-name"])
}

function LoonTLSFields(options, tls, server, sni, fields) {
  var certPin = NodePin(options["tls-cert-sha256"])
  var keyPin = NodePin(options["tls-pubkey-sha256"])
  if (!tls) {
    if (certPin || keyPin || sni || options["public-key"] || options["short-id"] !== undefined || options.alpn) {
      NodeInvalid("Loon TLS 字段要求启用 TLS")
    }
    return sni
  }
  if (options["public-key"] || options["short-id"] !== undefined) {
    if (certPin || keyPin || NodeBool(options["skip-cert-verify"], false) ||
        options["server-cert-verify-name"] || options.alpn) NodeInvalid("无法等价保留 Loon REALITY 的附加 TLS 参数")
    var reality = ClashReality({server, servername: sni,
      "reality-opts": {"public-key": options["public-key"], "short-id": options["short-id"]}}, "Loon")
    fields.push(reality.fields)
    return reality.sni
  }
  var verification = LoonVerification(options)
  if (certPin || keyPin) {
    if (!(version >= 646)) NodeInvalid("SHA-256 指纹需要 Quantumult X build 646+")
    if (certPin) fields.push("tls-cert-sha256=" + certPin)
    if (keyPin) fields.push("tls-pubkey-sha256=" + keyPin)
  }
  fields.push(TLSCertParam(Pcert0, verification))
  if (options.alpn) {
    if (!(version >= 712)) NodeInvalid("ALPN 需要 Quantumult X build 712+")
    var alpn = options.alpn.split(",").map(part => {
      var value = part.trim()
      if (!/^(?:h2|http\/1\.1)$/.test(value)) NodeInvalid("无法等价保留 Loon 节点的 ALPN")
      return ALPNValue(value)
    }).join("")
    fields.push("tls-alpn=" + alpn)
  }
  return sni
}

function Loon2QX(line, source) {
  var protocol = /^[^=]+=\s*([\w-]+)/.exec(line)?.[1].toLowerCase()
  if (["wireguard", "snell", "custom"].includes(protocol)) {
    return NodeSkip(protocol, unsupportedLoonProtocolMessage, true, source)
  }
  var {type, name, host, port, auth, options} = ReadLoonNode(line)
  if (type == "anytls" && !(version >= 914)) return NodeSkip(type, "需要 Quantumult X build 914+", true, source)
  if (type == "vless" && !(version >= 821)) return NodeSkip(type, "需要 Quantumult X build 821+", true, source)
  var udp = NodeBool(options.udp, undefined)
  LoonConnectionOptions(options, udp)
  var fields = [host + ":" + port]
  var kind = type
  if (type == "shadowsocks" || type == "shadowsocksr") {
    kind = "shadowsocks"
    fields.push("method=" + auth[0], "password=" + auth[1])
    var obfs = options["obfs-name"] || options.obfs
    if (type == "shadowsocksr") {
      if (!NodeSafeValue(options.protocol) || !NodeSafeValue(obfs)) NodeInvalid("SSR 协议或混淆方式缺失或无效")
      fields.push("ssr-protocol=" + options.protocol)
      if (options["protocol-param"]) fields.push("ssr-protocol-param=" + LoonSafeOption(options["protocol-param"]))
    } else if (obfs && !["none", "plain", "http", "tls"].includes(obfs)) {
      return NodeSkip(type, "无法等价转换 Loon SS 的混淆方式", true, source)
    }
    if (obfs && !["none", "plain"].includes(obfs)) fields.push("obfs=" + obfs)
    var obfsHost = options["obfs-host"] || options["obfs-param"]
    if (obfsHost) fields.push("obfs-host=" + LoonSafeOption(obfsHost))
    if (options["obfs-uri"]) fields.push("obfs-uri=" + LoonSafeOption(options["obfs-uri"]))
    if (NodeBool(options["udp-over-tcp"], false)) NodeInvalid("无法确认 Loon Shadowsocks 的 UDP over TCP 版本")
  } else if (["http", "https", "socks5"].includes(type)) {
    kind = type == "socks5" ? type : "http"
    if (udp) NodeInvalid("无法在 Quantumult X 节点中保留此代理的 UDP 中继")
    if (NodeBool(options["always-use-connect"], false)) NodeInvalid("无法等价保留 Loon 的强制 HTTP CONNECT")
    if (auth.length) fields.push("username=" + auth[0], "password=" + auth[1])
    var tls = NodeBool(options["over-tls"], type == "https")
    if (type == "https" && !tls) NodeInvalid("HTTPS 与关闭 TLS 的参数冲突")
    var sni = LoonTLSFields(options, tls, host, LoonSNI(options), fields)
    if (tls) fields.push("over-tls=true")
    if (sni) fields.push("tls-host=" + sni)
  } else {
    var tls = NodeBool(options["over-tls"], type == "trojan" || type == "anytls")
    var network = NodeTransport(options.transport || (NodeBool(options.ws, false) ? "ws" : "tcp"))
    if (network == "wss") { network = "ws"; tls = true }
    if (network == "http" && type == "trojan") network = "ws"
    if (!["tcp", "ws", "http"].includes(network) || type == "anytls" && network != "tcp") {
      return NodeTransportSkip(type, network, source)
    }
    if (network == "http" && tls) NodeInvalid("无法等价保留 HTTP 传输的 TLS")
    if (!tls && (type == "trojan" || type == "anytls")) NodeInvalid("当前目标格式要求此节点启用 TLS")
    if (type == "vless" && options["encryption-mode"] && options["encryption-mode"] != "none") {
      NodeInvalid("无法等价保留 Loon VLESS 的 Encryption 设置")
    }
    var obfs = network == "ws" ? tls ? "wss" : "ws" : network == "http" ? "http" : ""
    if (!obfs && tls) fields.push(type == "vmess" || type == "vless" ? "obfs=over-tls" : "over-tls=true")
    if (obfs) fields.push("obfs=" + obfs)
    var legacyHost = (options["ws-headers"] ?? "").match(/^Host:\s*([^,]+)$/i)?.[1]
    var wsHost = options.host || legacyHost
    var sni = LoonSNI(options)
    if (obfs == "wss" && !options["public-key"] && !options["tls-cert-sha256"] && !options["tls-pubkey-sha256"]) {
      var wss = ShareWebSocketTLS(sni, wsHost, LoonVerification(options), Pcert0, source, type)
      sni = wss.host
      if (wss.verification && !/^(true|false)$/.test(wss.verification)) options["server-cert-verify-name"] = wss.verification
    }
    sni = LoonTLSFields(options, tls, host, sni, fields)
    var overHost = obfs == "wss" ? TLSWebSocketHost(sni, wsHost) : TLSHostValue(sni || wsHost)
    if (overHost) fields.push((obfs || type == "vmess" || type == "vless" ? "obfs-host=" : "tls-host=") + overHost)
    var path = options.path || options["ws-path"]
    if (path && obfs) fields.push("obfs-uri=" + LoonSafeOption(path))
    if (type == "vmess") {
      var method = {auto: "aes-128-gcm", "chacha20-ietf-poly1305": "chacha20-poly1305"}[auth[0]] || auth[0]
      if (!["none", "aes-128-gcm", "chacha20-poly1305"].includes(method)) NodeInvalid("无法等价保留 Loon VMess 加密方式")
      fields.push("method=" + method)
      if (options.alterid !== undefined) {
        if (!/^\d+$/.test(options.alterid)) NodeInvalid("VMess alterId 无效")
        fields.push("aead=" + (Number(options.alterid) == 0))
      }
    }
    if (type == "vless") {
      fields.push("method=none")
      if (options.flow) {
        if (options.flow != "xtls-rprx-vision" || network != "tcp" || !tls) {
          NodeInvalid("无法等价保留 Loon VLESS 的 flow")
        }
        fields.push("vless-flow=xtls-rprx-vision")
      }
    }
    var password = auth[auth.length - 1]
    if (["vmess", "vless"].includes(type) &&
        !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(password)) NodeInvalid("VMess/VLESS UUID 无效")
    fields.push("password=" + password)
  }
  if (udp !== undefined) fields.push("udp-relay=" + udp)
  if (options["fast-open"] !== undefined) fields.push("fast-open=" + NodeBool(options["fast-open"]))
  if (options["test-url"]) fields.push("server_check_url=" + LoonSafeOption(options["test-url"]))
  return kind + "=" + [...fields, "tag=" + name].join(", ")
}

function LoonSafeOption(value) {
  if (!NodeSafeValue(value)) NodeInvalid("Loon 参数值无法安全表示")
  return value
}

////////////////////

function ValidateClashNode(node, source) {
  var type = node.type
  try {
    node.server = NodeHost(node.server)
    NodePort(node.port)
  } catch (err) {
    return NodeSkip(type, err.nodeReason, false, source)
  }
  if ((type == "vmess" || type == "vless") && !LegacyNodeValue(node.uuid)) {
    return NodeSkip(type, "UUID 缺失或无效", false, source)
  }
  if (["ss", "ssr", "trojan", "anytls"].includes(type) && !LegacyNodeValue(node.password)) {
    return NodeSkip(type, "认证密码缺失或无效", false, source)
  }
  if ((type == "ss" || type == "ssr") && !LegacyNodeValue(node.cipher)) {
    return NodeSkip(type, "加密方式缺失或无效", false, source)
  }
  if (type == "ssr" && (!LegacyNodeValue(node.protocol) || !LegacyNodeValue(node.obfs))) {
    return NodeSkip(type, "SSR 协议或混淆方式缺失或无效", false, source)
  }

  if (type == "ss") {
    var plugin = node.plugin
    var options = node["plugin-opts"]
    if (typeof plugin == "string") plugin = plugin.trim().toLowerCase()
    if (options && typeof options.mode == "string") {
      var mode = options.mode.trim().toLowerCase()
      if (mode == "wss") options.tls = true
      options.mode = /^(ws|wss)$/.test(mode) ? "websocket" : mode
    }
    if (plugin || options) {
      var modes = !plugin || /^(?:obfs|simple-obfs|obfs-local)$/.test(plugin) ? ["http", "tls"] : []
      if (!plugin || plugin == "v2ray-plugin") modes.push("websocket")
      if (!options || !modes.includes(options.mode)) {
        return NodeSkip("ss", "无法等价转换 Clash SS 的插件", true, source)
      }
    }
  }

  if (node.tls !== undefined) node.tls = NodeBool(node.tls)
  if (["shadow-tls-opts", "restls-opts", "jls-opts", "tlsmirror-opts"].some(key =>
      node[key] && Object.keys(node[key]).length) || NodeBool(node["ech-opts"]?.enable, false)) {
    NodeInvalid("无法等价保留 Clash 节点的 ShadowTLS 或其他 TLS 扩展")
  }
  if (type == "vless" && node.encryption && node.encryption != "none") {
    NodeInvalid("无法等价保留 Clash VLESS 的 Encryption 设置")
  }
  if (type == "vmess" || type == "trojan" || type == "vless") {
    var network = NodeTransport(node.network)
    if (network == "wss") { network = "ws"; node.tls = true }
    node.network = network
    if (type == "trojan") node.sni ||= node.servername
    else node.servername ||= node.sni
    var supported = type == "vmess" ? ["tcp", "ws", "http"] : ["tcp", "ws"]
    if (!supported.includes(network)) return NodeTransportSkip(type, network, source)
    if (network == "http" && node.tls) {
      return NodeSkip(type, "无法等价保留 HTTP 传输的 TLS", true, source)
    }
    var wsOptions = node["ws-opts"]
    if (network == "ws" && wsOptions && NodeBool(wsOptions["v2ray-http-upgrade"], false)) {
      return NodeTransportSkip(type, "httpupgrade", source)
    }
    if (network == "ws" && (node.tls || type == "trojan") && !node["reality-opts"]) {
      var key = type == "trojan" ? "sni" : "servername"
      var host = ClashTransportHost(wsOptions?.headers, "WebSocket") || ClashTransportHost(node["ws-headers"], "WebSocket")
      if (host && node[key] && host != node[key]) {
        var verification = TLSFromSkipVerify(node["skip-cert-verify"], node["name-cert-verify"])
        var wss = ShareWebSocketTLS(node[key], host, verification, Pcert0, source, type)
        node[key] = wss.host
        if (wss.verification != verification) node["name-cert-verify"] = wss.verification
      }
    }
  }
  return true
}

// Clash parser
function ClashProviderNodes(providers, urlGroups) {
  var nodes = []
  var issues = new Map()
  function skipped(reason) {
    issues.set(reason, (issues.get(reason) || 0) + 1)
  }
  function hasOptions(settings, keys) {
    return keys.some(key => settings[key] && (typeof settings[key] != "object" || Object.keys(settings[key]).length))
  }
  function addRemote(address, parameters = "", interval) {
    // HTTP 请求不使用源 fragment，避免把它误当成 QuanX 解析参数。
    var url = typeof address == "string" ? address.split("#", 1)[0] : ""
    var endpoint = /^https?:\/\/(\[[a-f\d:.]+\]|[a-z\d.-]+)(?::(\d{1,5}))?(?=[/?]|$)/i.exec(url)
    var host = endpoint && endpoint[1]
    if (!host || !(NodeHostname(host) || host.startsWith("[") && IsBareIPv6(host.slice(1, -1))) ||
        endpoint[2] && (Number(endpoint[2]) < 1 || Number(endpoint[2]) > 65535) ||
        url == link0.split("#", 1)[0]) {
      return skipped("HTTP 地址无效或指向当前资源")
    }
    var target = url + parameters
    if (clashProviderEntries.has(target)) return
    var entry = ResourceRemoteEntry(target, "Clash 子订阅 " + (clashProviderEntries.size + 1))
    if (entry) clashProviderEntries.set(target, entry + (interval === undefined ? "" : ", update-interval=" + interval))
    else skipped("HTTP 地址无法用于添加资源")
  }
  for (var provider of Object.values(providers || {})) {
    // Stash 的远程代理集可省略 type。
    var type = provider?.type
    if (type === undefined && typeof provider?.url == "string") type = "http"
    if (!provider || typeof provider != "object" || !["inline", "http"].includes(type)) {
      skipped("需要手动导入 file 或未知类型")
      continue
    }
    if (provider["age-secret-key"]) {
      skipped("订阅需要解密，请在支持的客户端中处理")
      continue
    }
    if (hasOptions(provider, ["filter", "exclude-filter", "exclude-type", "override", "dialer-proxy", "proxy"])) {
      skipped("含需要手动保留的筛选、覆盖或请求设置")
      continue
    }
    var parameters = ""
    if (hasOptions(provider, ["header"]) && hasOptions(provider, ["headers"])) {
      skipped("同时设置了 header 和 headers，请检查请求头")
      continue
    }
    var headers = hasOptions(provider, ["header"]) ? provider.header : provider.headers ?? provider.header
    if (headers != null) {
      var keys = typeof headers == "object" && !Array.isArray(headers) ? Object.keys(headers) : null
      if (!keys || keys.length && (type != "http" || keys.length != 1 || keys[0].toLowerCase() != "user-agent")) {
        skipped("含无法保留的请求头")
        continue
      }
      if (keys.length) {
        var agent = headers[keys[0]]
        if (Array.isArray(agent) && agent.length == 1) agent = agent[0]
        if (typeof agent != "string" || !agent.trim() || /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(agent)) {
          skipped("User-Agent 无效或含多个值")
          continue
        }
        if (!(version >= 921)) {
          skipped("保留 User-Agent 需要 Quantumult X build 921+")
          continue
        }
        try { parameters = "#user-agent=" + encodeURIComponent(agent.trim()) }
        catch (err) {
          skipped("User-Agent 无效或含多个值")
          continue
        }
      }
    }
    if (type == "inline") {
      if (Array.isArray(provider.payload)) {
        for (var node of provider.payload) nodes.push(node)
      } else skipped("inline 缺少有效的 payload 列表")
    } else {
      var interval = provider.interval
      if (interval != null && (!/^[1-9]\d*$/.test(String(interval)) || !Number.isSafeInteger(Number(interval)))) {
        skipped("无法保留显式的子订阅刷新间隔")
        continue
      }
      addRemote(provider.url, parameters, interval == null ? undefined : Number(interval))
    }
  }
  for (var group of urlGroups) {
    if (!Array.isArray(group["use-url"])) skipped("use-url 必须是 URL 列表")
    else if (hasOptions(group, ["filter", "exclude-filter", "exclude-type"])) skipped("use-url 所在代理组含需手动保留的筛选")
    else for (var url of group["use-url"]) addRemote(url)
  }
  for (var [reason, count] of issues) nodeIssues.push("Clash provider " + count + " 个未导入" + noticeSeparator + reason + "。")
  return nodes
}

// sing-box / Xray 只读取已声明的出站，不执行路由、选择器或链式拨号。
function ReadOutboundJSON(text) {
  if (!/^\s*\{/.test(text) || !/"(?:outbounds|endpoints)"\s*:/.test(text)) return
  var parsed
  try { parsed = JSON.parse(text) } catch (err) { return }
  if (parsed.proxies || parsed.servers) return
  if (Array.isArray(parsed.endpoints) && parsed.endpoints.some(item => item?.type === "tailscale")) {
    hasTailscale = true
    if (parsed.outbounds == null || (Array.isArray(parsed.outbounds) && !parsed.outbounds.length)) return []
  }
  if (!Array.isArray(parsed.outbounds)) return
  if (!parsed.outbounds.some(item => item && (typeof item.type == "string" || typeof item.protocol == "string"))) return
  return parsed.outbounds
}

function OutboundEndpoint(record, peer, user, xray) {
  if (!peer || !user || typeof user != "object" || Array.isArray(user)) NodeInvalid("出站用户字段无效")
  var protocol = (xray ? record.protocol : record.type).trim().toLowerCase()
  var type = protocol == "shadowsocks" ? "ss" : protocol == "socks" ? "socks5" : protocol
  if (!["ss", "vmess", "vless", "trojan", "anytls", "http", "socks5", "hysteria2"].includes(type)) {
    NodeInvalid(unsupportedProtocolMessage)
  }
  if (record.detour || record.proxySettings?.tag || record.streamSettings?.sockopt?.dialerProxy ||
      record.plugin || peer.plugin || record.multiplex?.enabled || record.mux?.enabled) {
    NodeInvalid("无法保留出站的代理链、插件或多路复用")
  }
  if (type == "vless" && !(version >= 821)) NodeInvalid("需要 Quantumult X build 821+")
  if (type == "socks5" && record.version && !/^5$/.test(record.version)) NodeInvalid("仅支持 SOCKS5")
  var stream = xray ? record.streamSettings || {} : {}
  var security = String(stream.security || "none").trim().toLowerCase()
  if (typeof stream != "object" || Array.isArray(stream) ||
      [record.transport, record.tls].some(value => value != null && (typeof value != "object" || Array.isArray(value))))
    NodeInvalid("出站传输或 TLS 字段无效")
  var reality = xray ? security == "reality" && stream.realitySettings : record.tls?.reality?.enabled && record.tls.reality
  var tls = xray ? reality || stream.tlsSettings || {} : record.tls || {}
  var implicit = ["trojan", "anytls", "hysteria2"].includes(type)
  var network = NodeTransport(xray ? stream.network : record.transport?.type)
  var enabled = network == "wss" || (xray ? security != "none" || implicit && stream.security == null : NodeBool(tls.enabled, implicit))
  if (network == "wss") network = "ws"
  if (typeof tls != "object" || Array.isArray(tls) || (implicit || reality) && !enabled || !["none","tls","reality"].includes(security) ||
      security == "reality" && !reality || reality && !["vless","vmess","trojan"].includes(type) ||
      enabled && type == "ss" || tls.disable_sni || tls.ech?.enabled || tls.certificate?.length || tls.certificate_path ||
      tls.client_certificate?.length || tls.client_certificate_path || tls.certificate_public_key_sha256?.length ||
      tls.pinnedPeerCertificateChainSha256?.length || tls.pinnedPeerCertificatePublicKeySha256?.length ||
      tls.pinnedPeerCertificateSha256?.length || tls.certificates?.length || tls.verifyPeerCertByName) {
    NodeInvalid("无法等价保留出站 TLS 或证书设置")
  }
  if (network != "tcp" && (network != "ws" || !["vmess", "vless", "trojan"].includes(type))) {
    NodeInvalid("当前目标格式无法保留出站传输方式")
  }
  var raw = stream.rawSettings || stream.tcpSettings
  if (raw?.header?.type && raw.header.type != "none" || stream.finalmask || record.realm?.enabled) {
    NodeInvalid("无法保留出站伪装设置")
  }
  var server = xray ? peer.address : record.server
  var port = xray ? peer.port : record.server_port
  var node = {type, server, port, name: record.tag || server, tls: enabled, network,
    tfo: xray ? stream.sockopt?.tcpFastOpen : record.tcp_fast_open}
  if (enabled) {
    node.sni = node.servername = xray ? tls.serverName : tls.server_name
    node["skip-cert-verify"] = xray ? tls.allowInsecure : tls.insecure
    if (tls.alpn?.length) node.alpn = tls.alpn
    if (reality) node["reality-opts"] = {
      "public-key": xray ? reality.publicKey || reality.password : reality.public_key,
      "short-id": xray ? reality.shortId : reality.short_id
    }
  }
  if (network == "ws") {
    var ws = xray ? stream.wsSettings || {} : record.transport
    var headers = ws.headers ?? {}
    if (ws.host) {
      headers = {...headers, Host: ws.host}
    }
    node["ws-opts"] = {path: ws.path, headers, "max-early-data": ws.max_early_data}
  }
  if (type == "vless" || type == "vmess") {
    node.uuid = xray ? user.id : record.uuid
    if (type == "vless") {
      node.flow = user.flow
      node.encryption = user.encryption
    } else {
      node.cipher = user.security || "auto"
      node.alterId = xray ? user.alterId : record.alter_id
    }
  } else {
    node.password = xray ? user.pass ?? user.password : record.password
    if (type == "ss") node.cipher = peer.method
    if (type == "http" || type == "socks5") {
      node.username = xray ? user.user ?? user.username : record.username
      if ([node.username, node.password].some(value => value != null && value !== "" &&
          (typeof value != "string" || !LegacyNodeValue(value)))) NodeInvalid("代理认证字段无效")
      if (record.path || record.headers && Object.keys(record.headers).length) NodeInvalid("无法保留 HTTP 代理路径或请求头")
    }
    if (type == "hysteria2") {
      node.obfs = record.obfs?.type
      node["obfs-password"] = record.obfs?.password
      if (record.server_ports?.length) {
        node.ports = String(record.server_ports).replace(/:/g, "-")
        if (record.hop_interval) node["hop-interval"] = String(record.hop_interval).replace(/s$/, "")
      }
      if (record.down_mbps) node.down = record.down_mbps
    }
  }
  if (typeof node.name != "string" || !LegacyNodeValue(ClashNameFix(node.name))) {
    node.name = String(node.name || server).replace(/[,\x00-\x1f\x7f\u0085\u2028\u2029]/g, " ").replace(/\\/g, "")
  }
  if (!xray && record.network != null) {
    var nets = Array.isArray(record.network) ? record.network : [record.network]
    if (nets.includes("udp") && !nets.includes("tcp")) NodeInvalid("无法保留仅 UDP 的出站限制")
    if (nets.includes("tcp")) node.udp = nets.includes("udp")
  }
  return node
}

function OutboundRows(records) {
  var nodes = [], origins = []
  var formats = new Set()
  for (var record of records) {
    var xray = typeof record?.protocol == "string"
    var type = xray ? record.protocol : record?.type
    if (typeof type == "string") type = type.trim().toLowerCase()
    if (type == "tailscale") {
      hasTailscale = true
      continue
    }
    if (["direct","block","dns","selector","urltest","freedom","blackhole","loopback"].includes(type)) continue
    var source = {format: xray ? "Xray JSON" : "sing-box JSON", raw: JSON.stringify(record)}
    if (typeof type != "string") {
      NodeSkip("", "出站节点缺少协议", true, source)
      continue
    }
    formats.add(source.format)
    var settings = xray ? record.settings : record
    var peers = xray ? settings?.vnext ?? settings?.servers ?? [settings] : [record]
    if (!Array.isArray(peers) || !peers.length) {
      NodeSkip(type, "出站服务器列表无效", true, source)
      continue
    }
    for (var peer of peers) {
      var users = xray && peer?.users != null && peer.users.length !== 0 ? peer.users : [peer]
      if (!Array.isArray(users)) { NodeSkip(type, "出站用户列表无效", true, source); continue }
      for (var user of users) {
        try {
          nodes.push(OutboundEndpoint(record, peer, user, xray))
          origins.push({...source})
        } catch (err) { NodeSkip(type, err.nodeReason || "出站节点字段无效", true, source) }
      }
    }
  }
  outboundFormat = [...formats].join(" / ") || "outbounds JSON"
  if (!nodes.length && !PNS && !hasTailscale) nodeIssues.push("配置中没有独立代理出站。")
  return ClashNodeRows(nodes, preparedNodeSources, origins)
}

function Clash2QX(cnt, sourceText = cnt, sources = [], flowKeys) {
  var config
  var records
  var text = cnt.trim()
  if (text.startsWith("{") || text.startsWith("[")) {
    try { config = JSON.parse(text) }
    catch (err) {}
  }
  if (config === undefined) {
    var yaml = new YAML()
    config = yaml.parse(text)
    if (yaml.errors.length) NodeInvalid("Clash YAML 结构无效，请检查缩进、引号和锚点。")
    if (sourceText == cnt && yaml.proxyRecords.length) records = yaml.proxyRecords
  }
  var providers = config && config["proxy-providers"]
  if (providers !== undefined && (!providers || typeof providers != "object" || Array.isArray(providers))) {
    nodeIssues.push("Clash 的 proxy-providers 必须是映射。")
    providers = {}
  }
  var groups = config && config["proxy-groups"]
  var urlGroups = Array.isArray(groups) ? groups.filter(group => group && group["use-url"] !== undefined) : []
  var bb = typeU == "clash" && Array.isArray(config) ? config : config && config.proxies
  var invalidProxies = bb !== undefined && !Array.isArray(bb)
  if (!Array.isArray(bb)) {
    if (!providers && !urlGroups.length) throw new Error("Clash proxies must be a list")
    if (bb !== undefined) nodeIssues.push("Clash 的 proxies 必须是列表。")
    bb = []
  }
  var directCount = bb.length
  if (providers || urlGroups.length) bb = bb.concat(ClashProviderNodes(providers, urlGroups))
  nodeCounts.emptyList = bb.length == 0 && !invalidProxies
  records ||= ClashSourceRecords(sourceText, sourceText != cnt, flowKeys)
  return ClashNodeRows(bb, sources, null, records, directCount)
}

function ClashNodeRows(bb, sources, origins, records, directCount) {
  var nodelist=[]
  for (var i = 0; i < bb.length; i++) {
    var typecc = ""
    var exact = !origins && records.length == directCount && i < directCount
    var source = origins ? origins[i] : {format: "Clash", raw: exact ? records[i] : JSON.stringify(bb[i]), fields: !exact}
    try {
      var node = bb[i]
      typecc = node && node.type
      if (typeof typecc == "string") {
        typecc = typecc.trim().toLowerCase()
        if (typecc == "shadowsocks") typecc = "ss"
        if (typecc == "shadowsocksr") typecc = "ssr"
        if (typecc != node.type) node = {...node, type: typecc}
      }
      if (typeof typecc == "string" && /^(?:https?|socks5(?:-tls)?)$/i.test(typecc)) {
        var encrypted = /^(?:https|socks5-tls)$/i.test(typecc)
        typecc = /^http/i.test(typecc) ? "http" : "socks5"
        node = {...node, type: typecc, tls: encrypted || node.tls}
      }
      if (typeof typecc == "string" && typecc.toLowerCase() == "tailscale") {
        hasTailscale = true
        continue
      }
      if (node?.["dialer-proxy"]) {
        NodeSkip(typecc, "无法保留 dialer-proxy 指定的上游代理", true, source)
        continue
      }
      if (typeof typecc == "string" && /^mieru$/i.test(typecc)) {
        node = MieruConvert("clash", node, source)
        if (node) {
          nodelist.push(node)
          sources.push(source)
        }
        continue
      }
      if (HY2Type(typecc)) {
        node = HY2Convert("clash", node, source)
        if (node) {
          nodelist.push(node)
          sources.push(source)
        }
        continue
      }
      if (["ss", "ssr", "vmess", "trojan", "http", "socks5", "vless", "anytls"].includes(typecc) &&
          !ValidateClashNode(node, source)) continue
      if (typecc == "ss") {
        node = CSS2QX(node)
      } else if (typecc == "ssr"){
        node = CSSR2QX(node)
      } else if (typecc == "vmess"){
        node = CV2QX(node)
      } else if (typecc == "trojan"){
        node = CT2QX(node)
      } else if (typecc == "http" || typecc == "socks5"){
        node = ClashProxyQX(node)
      } else if (typecc == "vless"){
        node = CVL2QX(node)
      } else if (typecc == "anytls") {
        if (!(version > 913)) {
          NodeSkip("anytls", "需要 Quantumult X build 914+", true, source)
          continue
        }
        node = CTLS2QX(node)
      } else {
        NodeSkip(typecc, typecc ? unsupportedProtocolMessage : "缺少 Clash 节点类型", !!typecc, source)
        continue
      }
      if (!node) continue
      node = Pudp0 != 0 ? XUDP(node, Pudp0) : node
      node = Ptfo0 != 0 ? XTFO(node, Ptfo0) : node
      node = node.replace(/^([^,]*)\s+/g, (match, endpoint) => endpoint.replace(/\s+/g, ""))
      nodelist.push(node)
      sources.push(source)
    } catch (err) {
      NodeSkip(typecc, err.nodeReason || "无法读取 Clash 节点字段", !!err.nodeReason, source)
    }
  }
  return nodelist.join("\n")
}

/*
Clash YAML name Unicode 修复说明 ⟦2026-07-06 18:50:58 +08⟧
----------------------------------------------------------
仅改动 resource-parser-r.js。
修复 Clash YAML server name 中双层转义 Unicode 未还原的问题：
  - "\\U0001F534"、"\U0001F534" 均会还原为对应 emoji/字符
  - 新增解码限定在 Clash 节点 name -> QuanX tag，不扩大 YAML 全局字段处理范围
----------------------------------------------------------
*/
function ClashNameFix(name) {
  var text = typeof name == "undefined" || name === null ? "" : String(name);
  function safeCodePoint(fallback, hex) {
    var code = parseInt(hex, 16);
    if (!isFinite(code) || code < 0 || code > 0x10FFFF) {
      return fallback;
    }
    return String.fromCodePoint(code);
  }
  return text
    .replace(/\\\\U([0-9A-Fa-f]{8})/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\U([0-9A-Fa-f]{8})/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\\\u\{([0-9A-Fa-f]+)\}/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\u\{([0-9A-Fa-f]+)\}/g, function(match, hex) {
      return safeCodePoint(match, hex);
    })
    .replace(/\\\\u([0-9A-Fa-f]{4})/g, function(match, hex) {
      return String.fromCharCode(parseInt(hex, 16));
    })
    .replace(/\\u([0-9A-Fa-f]{4})/g, function(match, hex) {
      return String.fromCharCode(parseInt(hex, 16));
    });
}

function ValidRealityKey(key) {
  return typeof key == "string" && /^(?:[A-Za-z0-9+/]{43}|[A-Za-z0-9_-]{43})=?$/.test(key)
}

function ClashReality(node, format = "Clash", wsHost) {
  var reality = node["reality-opts"]
  if (reality === undefined || reality && typeof reality == "object" &&
      !Array.isArray(reality) && !Object.keys(reality).length) return null
  if (!Number.isInteger(version) || version < 887) NodeInvalid("REALITY 需要 Quantumult X build 887+")
  if (!reality || typeof reality != "object" || Array.isArray(reality)) NodeInvalid(format + " REALITY 参数无效")
  if ((node.type == "vmess" || node.type == "vless") && !node.tls || node.type == "trojan" && node.tls === false) {
    NodeInvalid("REALITY 需要启用 TLS 传输")
  }
  if (Object.keys(reality).some(key => !["public-key", "short-id", "support-x25519mlkem768"].includes(key)) ||
      NodeBool(reality["support-x25519mlkem768"], false) ||
      ["fingerprint", "certificate", "private-key", "ca", "ca-str", "name-cert-verify"].some(key => node[key]) ||
      node["ech-opts"] && NodeBool(node["ech-opts"].enable, false)) {
    NodeInvalid("当前目标格式无法等价保留此 " + format + " REALITY 的 TLS 扩展")
  }
  var key = reality["public-key"]
  var shortId = reality["short-id"]
  if (!ValidRealityKey(key) ||
      shortId !== undefined && (typeof shortId != "string" || !/^(?:[a-f\d]{2}){0,8}$/i.test(shortId))) {
    NodeInvalid(format + " REALITY 公钥或 Short ID 格式无效")
  }
  var sni = node.type == "trojan" ? node.sni : node.servername
  if (!sni && (node.type == "vmess" || node.type == "vless") && node.network == "ws") sni = wsHost
  if (sni === undefined || sni === "") sni = node.server
  if (!NodeHostname(sni) || IsIPv4(sni)) NodeInvalid(format + " REALITY 需要有效的 SNI 域名")
  var fields = "reality-base64-pubkey=" + key
  if (shortId !== undefined) fields += ", reality-hex-shortid=" + shortId
  return {sni, fields}
}

function ClashTLSCert(node, options = node) {
  if (node["reality-opts"] && node["reality-opts"]["public-key"]) {
    NodeInvalid("当前转换无法保留此 Clash 节点的 REALITY 设置")
  }
  if (["fingerprint", "certificate", "private-key", "ca", "ca-str"].some(key => options[key] || node[key])) {
    NodeInvalid("当前目标格式无法等价保留 Clash 指纹、CA 或客户端证书")
  }
  var verification = TLSCertParam(Pcert0, TLSFromSkipVerify(
    options["skip-cert-verify"] ?? node["skip-cert-verify"],
    options["name-cert-verify"] ?? node["name-cert-verify"]
  ))
  var alpn = Palpn || TLSALPNList(options.alpn ?? node.alpn)
  return verification + (alpn ? ", tls-alpn=" + alpn : "")
}

function ClashTransportHost(headers, network) {
  if (headers == null) return ""
  if (typeof headers != "object" || Array.isArray(headers)) NodeInvalid("Clash " + network + " 请求头无效")
  var keys = Object.keys(headers)
  if (!keys.length) return ""
  var key = keys.includes("Host") ? "Host" : keys.find(key => key.toLowerCase() == "host")
  if (network == "HTTP" && (!key || keys.length != 1)) NodeInvalid("无法等价保留 Clash HTTP 的自定义请求头")
  if (!key) return ""
  var value = headers[key]
  if (Array.isArray(value) && value.length == 1) value = value[0]
  return TLSHostValue(value)
}

function ClashWebSocket(node) {
  var options = node["ws-opts"] ?? {}
  if (typeof options != "object" || Array.isArray(options)) NodeInvalid("Clash WebSocket 参数无效")
  // 优先现行配置，旧字段只补缺。附加请求头与 Early Data 不阻断普通 WebSocket。
  var host = ClashTransportHost(options.headers, "WebSocket") || ClashTransportHost(node["ws-headers"], "WebSocket")
  function normalizePath(value) {
    if (!value) return value
    if (!NodeSafeValue(value) || /\s/.test(value)) NodeInvalid("Clash WebSocket 路径无法安全表示")
    // 完整 URL 只提供请求路径和查询串，不覆盖节点地址或 Host。
    var absolute = value.match(/^(?:https?|wss?):\/\/[^/?#]+([^#]*)/i)
    if (absolute) value = absolute[1]
    return value.startsWith("/") ? value : "/" + value
  }
  return {host, path: normalizePath(options.path || node["ws-path"])}
}

function ClashHTTPTransport(node) {
  var options = node["http-opts"] ?? {}
  if (typeof options != "object" || Array.isArray(options)) NodeInvalid("Clash HTTP 传输参数无效")
  if (options.method && options.method != "GET") NodeInvalid("无法等价保留 Clash HTTP 传输的请求方法")
  var paths = options.path ?? []
  if (!Array.isArray(paths) || paths.length > 1 || paths.length && (!NodeSafeValue(paths[0]) || !/^\/\S*$/.test(paths[0]))) {
    NodeInvalid("无法等价保留 Clash HTTP 传输的路径设置")
  }
  return {host: ClashTransportHost(options.headers, "HTTP"), path: paths[0]}
}

// 旧式可选开关允许字符串写法，未知值按未开启处理，不丢弃整条节点。
function ClashSwitch(value) {
  return /^(?:true|1|yes|on)$/i.test(String(value).trim())
}

function ClashUDP(node) {
  return "udp-relay=" + NodeBool(node.udp, node.type == "anytls")
}

//Clash ss type server
function CSS2QX(cnt) {
  var tag, ipt, pwd, mtd, udp, uot, tfo, obfs, ohost, ouri, cert, node
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  mtd = "method="+ cnt.cipher
  udp = ClashUDP(cnt)
  var uotVersion = String(cnt["udp-over-tcp-version"]).trim()
  uot = "udp-over-tcp=" + (ClashSwitch(cnt["udp-over-tcp"]) ?
    (/^[12]$/.test(uotVersion) ? "sp.v" + uotVersion : "true") : "false")
  tfo = "fast-open=" + ClashSwitch(cnt.tfo)
  obfs = cnt["plugin-opts"] ? "obfs=" + cnt["plugin-opts"].mode : ""
  ohost = cnt["plugin-opts"] && cnt["plugin-opts"].host ? "obfs-host=" + cnt["plugin-opts"].host : ""
  ouri = ""
  cert = ""
  if (obfs.indexOf("websocket") != -1) {
      obfs = NodeBool(cnt["plugin-opts"].tls, false) ? "obfs=wss" : "obfs=ws"
      ohost = cnt["plugin-opts"].host? "obfs-host=" + cnt["plugin-opts"].host:""
      ouri = cnt["plugin-opts"].path? "obfs-uri=" + cnt["plugin-opts"].path: ""
    if (obfs == "obfs=wss") cert = ClashTLSCert(cnt, cnt["plugin-opts"])
  }
  node = "shadowsocks="+[ipt, pwd, mtd, udp, uot, tfo, obfs, ohost, ouri, cert, tag].filter(Boolean).join(", ")
  return node
}

//Clash ssr type server
function CSSR2QX(cnt) {
  var tag, ipt, pwd, mtd, udp, tfo, prot, ohost, ppara, obfs, node
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  mtd = "method="+ cnt.cipher
  udp = ClashUDP(cnt)
  tfo = "fast-open=" + ClashSwitch(cnt.tfo)
  prot = "ssr-protocol=" + cnt.protocol
  ohost=""
  ppara=""
  if(cnt["protocolparam"]) {
    cnt["protocol-param"] = cnt["protocolparam"]
  }
  if (typeof(cnt["protocol-param"]) == "string") {
    ppara = "ssr-protocol-param=" + cnt["protocol-param"]
  } else if (typeof(cnt["protocol-param"]) == "object") {
    ppara = "ssr-protocol-param=" + JSON.stringify(cnt["protocol-param"]).replace(/{|}|\s|"/g,"")
  }
  obfs = "obfs=" + cnt.obfs
  if ( cnt["obfs-param"]) {
     ohost = "obfs-host=" + cnt["obfs-param"]
  } else if (cnt["obfsparam"]) {
     ohost = "obfs-host=" + cnt["obfsparam"]
  }
 
  node = "shadowsocks="+[ipt, pwd, mtd, udp, tfo, prot, ppara, obfs, ohost, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}


//Clash vmess type server
function CV2QX(cnt) {
  var tag, ipt, pwd, mtd, udp, tfo, obfs, ohost, ouri, cert, caead, node
  var transport = cnt.network == "ws" ? ClashWebSocket(cnt) : cnt.network == "http" ? ClashHTTPTransport(cnt) : {}
  var reality = ClashReality(cnt, "Clash", transport.host)
  var cipher = !cnt.cipher || cnt.cipher == "auto" ? "aes-128-gcm" : cnt.cipher
  if (!["none", "aes-128-gcm", "chacha20-poly1305", "chacha20-ietf-poly1305"].includes(cipher)) {
    NodeInvalid("当前目标格式无法等价保留此 Clash VMess 加密方式")
  }
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.uuid
  mtd = "method=" + cipher
  udp = ClashUDP(cnt)
  tfo = "fast-open=" + ClashSwitch(cnt.tfo)
  obfs = ""
  if (cnt.network == "ws" && cnt.tls) {
    obfs = "obfs=wss"
  } else if (cnt.network == "ws"){
    obfs = "obfs=ws"
  } else if (cnt.network == "http"){
    obfs = "obfs=http"
  } else if (cnt.tls){
    obfs = "obfs=over-tls"
  }
  var host = transport.host
  var sni = reality ? reality.sni : cnt.servername
  if (cnt.tls) host = cnt.network == "ws" ? TLSWebSocketHost(sni, host) : TLSHostValue(sni || host)
  else if (cnt.network == "ws" && !host) host = TLSHostValue(cnt.servername)
  ohost = host ? "obfs-host=" + host : ""
  ouri = transport.path ? "obfs-uri=" + transport.path : ""
  cert = cnt.tls && !reality ? ClashTLSCert(cnt) : ""
  caead = cnt["alterId"] && cnt["alterId"]!=0? "aead=false" : "" // aead 选项
  //caead = cnt["alterId"] == 0? "aead=true" : caead // aead 选项
  //caead=""
  //$notify(cert)
  node = "vmess="+[ipt, pwd, mtd, udp, tfo, obfs, ohost, ouri, cert, reality && reality.fields, caead, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}


//Clash Trojan
function CT2QX(cnt) {
  var tag, ipt, pwd, otls, opath, ohost, cert, tls13, udp, tfo, node
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  otls = "over-tls=true"
  opath=""
  var reality = ClashReality(cnt)
  var sni = reality ? reality.sni : TLSHostValue(cnt.sni)
  ohost = sni ? "tls-host=" + sni : ""
  cert = reality ? "" : ClashTLSCert(cnt)
  tls13 = reality ? "" : PTls13 == 1 ? "tls13=true" : "tls13=false"
  udp = ClashUDP(cnt)
  tfo = "fast-open=" + ClashSwitch(cnt.tfo)
  if (cnt.network=="ws") { //wss类型
    otls = "obfs=wss"
    var transport = ClashWebSocket(cnt)
    opath = transport.path ? "obfs-uri=" + transport.path : ""
    var wsHost = TLSWebSocketHost(sni, transport.host)
    ohost = wsHost ? "obfs-host=" + wsHost : ""
  }
  node = "trojan="+[ipt, pwd, otls, opath, ohost, cert, reality && reality.fields, tls13, udp, tfo, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}

// Clash Anytls 2026-04-15

function CTLS2QX(cnt) {
  var tag, ipt, pwd, otls, opath, ohost, cert, pudp, node
  tag = "tag="+ClashNameFix(cnt.name)
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.password
  otls = "over-tls=true"
  opath=""
  var sni = TLSHostValue(cnt.sni)
  ohost = sni ? "tls-host=" + sni : ""
  cert = ClashTLSCert(cnt)
  pudp = ClashUDP(cnt)
  var tfo = cnt.tfo === undefined ? "" : "fast-open=" + ClashSwitch(cnt.tfo)
  node = "anytls="+[ipt, pwd, otls, ohost, pudp, cert, tfo, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}

// Clash / Stash HTTP(S)、SOCKS5 共用认证和 TLS 字段。
function ClashProxyQX(cnt) {
  var parts = [cnt.server + ":" + cnt.port]
  for (var key of ["username", "password"]) {
    var value = cnt[key]
    if (value == null || value === "") continue
    if (!LegacyNodeValue(value)) NodeInvalid("代理认证字段含无法保留的分隔符")
    parts.push(key + "=" + value)
  }
  if (cnt.tls) {
    parts.push("over-tls=true")
    var sni = TLSHostValue(cnt.sni ?? cnt.servername)
    if (sni) parts.push("tls-host=" + sni)
    parts.push(ClashTLSCert(cnt))
  }
  if (cnt.tfo !== undefined) parts.push("fast-open=" + ClashSwitch(cnt.tfo))
  parts.push("tag=" + ClashNameFix(cnt.name))
  return cnt.type + "=" + parts.filter(Boolean).join(", ")
}

// clash vless type ,2026-01-07
function CVL2QX(cnt){
  var tag, ipt, pwd, mtd, udp, tfo, obfs, vfl, ohost, puri, cert, node
  var transport = cnt.network == "ws" ? ClashWebSocket(cnt) : {}
  var reality = ClashReality(cnt, "Clash", transport.host)
  if (cnt.flow && (cnt.flow != "xtls-rprx-vision" || !cnt.tls || (cnt.network || "tcp") != "tcp")) {
    NodeInvalid("无法等价保留 Clash VLESS 的 flow")
  }
  tag = "tag="+ClashNameFix(cnt.name).replace(/(\"|\')/gi,"")
  ipt = cnt.server+":"+cnt.port
  pwd = "password=" + cnt.uuid
  mtd = "method=none" //cnt.cipher
  udp = ClashUDP(cnt)
  tfo = "fast-open=" + ClashSwitch(cnt.tfo)
  obfs = ""
  if (cnt.network == "ws" && cnt.tls) {
    obfs = "obfs=wss"
  } else if (cnt.network == "ws"){
    obfs = "obfs=ws"
  } else if (cnt.tls){
    obfs = "obfs=over-tls"
  }
  vfl=cnt.flow? "vless-flow=xtls-rprx-vision":""
  var host = transport.host
  var sni = reality ? reality.sni : cnt.servername
  if (cnt.tls) host = cnt.network == "ws" ? TLSWebSocketHost(sni, host) : TLSHostValue(sni)
  else if (cnt.network == "ws" && !host) host = TLSHostValue(cnt.servername)
  ohost = host ? "obfs-host=" + host : ""

  puri = transport.path ? "obfs-uri=" + transport.path : ""

  cert = cnt.tls && !reality ? ClashTLSCert(cnt) : ""
  //$notify(cert)
  node = "vless="+[ipt, pwd, mtd, udp, tfo, obfs, ohost, puri, vfl, reality && reality.fields, cert, tag].filter(Boolean).join(", ")
  //console.log(node)
  return node
}

// UDP/TFO 参数 (强制 surge/quanx 类型转换)
function XUDP(cnt, pudp) {
  return SetNodeField(cnt, "udp-relay", pudp != -1 && /^(shadowsocks|trojan|vmess|vless|anytls)/.test(cnt.trim()))
}

function XTFO(cnt, ptfo) {
  return SetNodeField(cnt, "fast-open", ptfo == 1)
}

// udp-over-tcp=true  开启
function UOT(cnt) {
  if (!/^shadowsocks\s*=/.test(cnt)) return cnt
  var [fields, name] = NodeTagParts(cnt)
  if (/,\s*udp-over-tcp\s*=\s*(?:true|sp\.v[12])\s*,/i.test(fields)) return cnt
  return SetNodeField(fields, "udp-over-tcp", "true") + name
}

//比较完美的一款 base64 encode/decode 工具
/*
 *  base64.js: https://github.com/dankogai/js-base64#readme
 *
 *  Licensed under the BSD 3-Clause License.
 *    http://opensource.org/licenses/BSD-3-Clause
 *
 *  References:
 *    http://en.wikipedia.org/wiki/Base64
 */
//base64 完毕
function Base64Code() {
    // constants
    var b64chars
        = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var b64tab = function (bin) {
        var t = {};
        for (var i = 0, l = bin.length; i < l; i++) t[bin.charAt(i)] = i;
        return t;
    }(b64chars);
    var fromCharCode = String.fromCharCode;
    // encoder stuff
    var cb_utob = function (c) {
        if (c.length < 2) {
            var cc = c.charCodeAt(0);
            return cc < 0x80 ? c
                : cc < 0x800 ? (fromCharCode(0xc0 | (cc >>> 6))
                    + fromCharCode(0x80 | (cc & 0x3f)))
                    : (fromCharCode(0xe0 | ((cc >>> 12) & 0x0f))
                        + fromCharCode(0x80 | ((cc >>> 6) & 0x3f))
                        + fromCharCode(0x80 | (cc & 0x3f)));
        } else {
            var cc = 0x10000
                + (c.charCodeAt(0) - 0xD800) * 0x400
                + (c.charCodeAt(1) - 0xDC00);
            return (fromCharCode(0xf0 | ((cc >>> 18) & 0x07))
                + fromCharCode(0x80 | ((cc >>> 12) & 0x3f))
                + fromCharCode(0x80 | ((cc >>> 6) & 0x3f))
                + fromCharCode(0x80 | (cc & 0x3f)));
        }
    };
    var re_utob = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g;
    var utob = function (u) {
        return u.replace(re_utob, cb_utob);
    };
    var cb_encode = function (ccc) {
        var padlen = [0, 2, 1][ccc.length % 3],
            ord = ccc.charCodeAt(0) << 16
                | ((ccc.length > 1 ? ccc.charCodeAt(1) : 0) << 8)
                | ((ccc.length > 2 ? ccc.charCodeAt(2) : 0)),
            chars = [
                b64chars.charAt(ord >>> 18),
                b64chars.charAt((ord >>> 12) & 63),
                padlen >= 2 ? '=' : b64chars.charAt((ord >>> 6) & 63),
                padlen >= 1 ? '=' : b64chars.charAt(ord & 63)
            ];
        return chars.join('');
    };
    var btoa = function (b) {
        return b.replace(/[\s\S]{1,3}/g, cb_encode);
    };
    // var _encode = function(u) {
    //  var isUint8Array = Object.prototype.toString.call(u) === '[object Uint8Array]';
    //  return isUint8Array ? u.toString('base64')
    //    : btoa(utob(String(u)));
    // }
    this.encode = function (u) {
        var isUint8Array = Object.prototype.toString.call(u) === '[object Uint8Array]';
        return isUint8Array ? u.toString('base64')
            : btoa(utob(String(u)));
    }
    var uriencode = function (u, urisafe) {
        return !urisafe
            ? _encode(u)
            : _encode(String(u)).replace(/[+\/]/g, function (m0) {
                return m0 == '+' ? '-' : '_';
            }).replace(/=/g, '');
    };
    var encodeURI = function (u) { return uriencode(u, true) };
    // decoder stuff
    var re_btou = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g;
    var cb_btou = function (cccc) {
        switch (cccc.length) {
            case 4:
                var cp = ((0x07 & cccc.charCodeAt(0)) << 18)
                    | ((0x3f & cccc.charCodeAt(1)) << 12)
                    | ((0x3f & cccc.charCodeAt(2)) << 6)
                    | (0x3f & cccc.charCodeAt(3)),
                    offset = cp - 0x10000;
                return (fromCharCode((offset >>> 10) + 0xD800)
                    + fromCharCode((offset & 0x3FF) + 0xDC00));
            case 3:
                return fromCharCode(
                    ((0x0f & cccc.charCodeAt(0)) << 12)
                    | ((0x3f & cccc.charCodeAt(1)) << 6)
                    | (0x3f & cccc.charCodeAt(2))
                );
            default:
                return fromCharCode(
                    ((0x1f & cccc.charCodeAt(0)) << 6)
                    | (0x3f & cccc.charCodeAt(1))
                );
        }
    };
    var btou = function (b) {
        return b.replace(re_btou, cb_btou);
    };
    var cb_decode = function (cccc) {
        var len = cccc.length,
            padlen = len % 4,
            n = (len > 0 ? b64tab[cccc.charAt(0)] << 18 : 0)
                | (len > 1 ? b64tab[cccc.charAt(1)] << 12 : 0)
                | (len > 2 ? b64tab[cccc.charAt(2)] << 6 : 0)
                | (len > 3 ? b64tab[cccc.charAt(3)] : 0),
            chars = [
                fromCharCode(n >>> 16),
                fromCharCode((n >>> 8) & 0xff),
                fromCharCode(n & 0xff)
            ];
        chars.length -= [0, 0, 2, 1][padlen];
        return chars.join('');
    };
    var _atob = function (a) {
        return a.replace(/\S{1,4}/g, cb_decode);
    };
    var atob = function (a) {
        return _atob(String(a).replace(/[^A-Za-z0-9\+\/]/g, ''));
    };
    // var _decode = buffer ?
    //  buffer.from && Uint8Array && buffer.from !== Uint8Array.from
    //  ? function(a) {
    //    return (a.constructor === buffer.constructor
    //        ? a : buffer.from(a, 'base64')).toString();
    //  }
    //  : function(a) {
    //    return (a.constructor === buffer.constructor
    //        ? a : new buffer(a, 'base64')).toString();
    //  }
    //  : function(a) { return btou(_atob(a)) };
    var _decode = function (u) {
        return btou(_atob(u))
    }
    this.decode = function (a, literal) {
        var decoded = _decode(
            String(a).replace(/[-_]/g, function (m0) { return m0 == '-' ? '+' : '/' })
                .replace(/[^A-Za-z0-9\+\/]/g, '')
        );
        return literal ? decoded : decoded.replace(/&gt;/g, ">").replace(/&lt;/g, "<");
    };
}


/*
YAML parser for Javascript
Author: Diogo Costa

This program is released under the MIT License as follows:

Copyright (c) 2011 Diogo Costa (costa.h4evr@gmail.com)

*/

/*
YAML parser 修复说明 ⟦2026-06-30 18:29:46 HKT⟧
----------------------------------------------------------
仅改动 function YAML() 本体，原文件 resource-parser.js 未修改。
修复重点：
1. 移除 Date.parse 自动转换，避免 http/1.1、HK:01、2026-06-30 等普通字段被误转 Date。
2. 支持单字符 key、quoted key、key:value 无空格写法、空值、顶层数组。
3. 重写注释处理，仅将行首或空白后的 # 视为注释，保留 pa#ss、URL fragment 等值。
4. 改善 flow map/flow array 解析，按引号与括号层级拆分逗号，支持引号内逗号和冒号。
5. 增加基础 anchor/alias/merge(<<) 支持，并在缩进异常时记录 errors，避免 undefined.children 崩溃。
----------------------------------------------------------
*/
function YAML() {
        var self = this;
        var errors = [];
        var reference_blocks = Object.create(null);
        var processing_time = 0;
        var lines = [];
        var sourceLines = [];
        var sourceIndexes = [];
        var cursor = 0;

        this.errors = errors;
        this.processing_time = processing_time;

        function clone(obj) {
                if (obj === null || typeof obj !== "object") {
                        return obj;
                }
                try {
                        return JSON.parse(JSON.stringify(obj));
                } catch (err) {
                        return obj;
                }
        }

        function isObject(obj) {
                return obj !== null && typeof obj === "object" && !Array.isArray(obj);
        }

        function mergeInto(target, source) {
                if (!isObject(target) || !isObject(source)) {
                        return target;
                }
                for (var key in source) {
                        if (typeof target[key] == "undefined") {
                                target[key] = clone(source[key]);
                        }
                }
                return target;
        }

        function countIndent(line) {
                var match = String(line).match(/^\s*/);
                return match ? match[0].length : 0;
        }

        function trimRight(str) {
                return String(str).replace(/\s+$/, "");
        }

        function stripComments(line) {
                var quote = "";
                var escaped = false;
                var result = "";
                for (var i = 0; i < line.length; i++) {
                        var ch = line[i];
                        if (quote) {
                                result += ch;
                                if (quote == "\"" && ch == "\\" && !escaped) {
                                        escaped = true;
                                        continue;
                                }
                                if (quote == "'" && ch == "'" && line[i + 1] == "'") {
                                        result += line[++i];
                                        continue;
                                }
                                if (ch == quote && !escaped) {
                                        quote = "";
                                }
                                escaped = false;
                                continue;
                        }
                        if (ch == "\"" || ch == "'") {
                                quote = ch;
                                result += ch;
                        } else if (ch == "#" && (i == 0 || /\s/.test(line[i - 1]))) {
                                return trimRight(result);
                        } else {
                                result += ch;
                        }
                }
                return trimRight(result);
        }

        function preProcess(src) {
                sourceLines = String(src).split("\n");
                sourceIndexes = [];
                return sourceLines
                        .map(line => stripComments(line.replace(/\r/g, "")))
                        .filter(function(line, index) {
                                var trimmed = line.trim();
                                var keep = trimmed != "" && trimmed != "---" && trimmed != "..." &&
                                        !/^%YAML[ \t]+\d+\.\d+$/.test(line);
                                if (keep) sourceIndexes.push(index);
                                return keep;
                        });
        }

        function splitTopLevel(str, delimiter) {
                var result = [];
                var buf = "";
                var quote = "";
                var escaped = false;
                var depth = 0;
                for (var i = 0; i < str.length; i++) {
                        var ch = str[i];
                        if (quote) {
                                buf += ch;
                                if (quote == "\"" && ch == "\\" && !escaped) {
                                        escaped = true;
                                        continue;
                                }
                                if (quote == "'" && ch == "'" && str[i + 1] == "'") {
                                        buf += str[++i];
                                        continue;
                                }
                                if (ch == quote && !escaped) {
                                        quote = "";
                                }
                                escaped = false;
                                continue;
                        }
                        if (ch == "\"" || ch == "'") {
                                quote = ch;
                                buf += ch;
                        } else if (ch == "[" || ch == "{") {
                                depth++;
                                buf += ch;
                        } else if (ch == "]" || ch == "}") {
                                depth--;
                                buf += ch;
                        } else if (ch == delimiter && depth == 0) {
                                result.push(buf.trim());
                                buf = "";
                        } else {
                                buf += ch;
                        }
                }
                if (buf.trim() != "" || str.trim() == "") {
                        result.push(buf.trim());
                }
                return result;
        }

        function findTopLevelColon(str) {
                var quote = "";
                var escaped = false;
                var depth = 0;
                for (var i = 0; i < str.length; i++) {
                        var ch = str[i];
                        if (quote) {
                                if (quote == "\"" && ch == "\\" && !escaped) {
                                        escaped = true;
                                        continue;
                                }
                                if (quote == "'" && ch == "'" && str[i + 1] == "'") {
                                        i++;
                                        continue;
                                }
                                if (ch == quote && !escaped) {
                                        quote = "";
                                }
                                escaped = false;
                                continue;
                        }
                        if (ch == "\"" || ch == "'") {
                                quote = ch;
                        } else if (ch == "[" || ch == "{") {
                                depth++;
                        } else if (ch == "]" || ch == "}") {
                                depth--;
                        } else if (ch == ":" && depth == 0) {
                                return i;
                        }
                }
                return -1;
        }

        function unescapeDoubleQuoted(str) {
                var escapes = {"\"": "\"", "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t"};
                return str.replace(/\\(?:U([0-9a-fA-F]{8})|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2})|(["\\\/bfnrt]))/g,
                        function(match, unicode, shortUnicode, hex, ch) {
                                if (ch) return escapes[ch];
                                var code = parseInt(unicode || shortUnicode || hex, 16);
                                return code <= 0x10ffff ? String.fromCodePoint(code) : match;
                        });
        }

        function parseKey(raw) {
                var key = String(raw).trim();
                if (/^".*"$/.test(key)) {
                        return unescapeDoubleQuoted(key.slice(1, -1));
                }
                if (/^'.*'$/.test(key)) {
                        return key.slice(1, -1).replace(/''/g, "'");
                }
                return key;
        }

        function parseKeyValue(str) {
                var idx = findTopLevelColon(str);
                if (idx <= 0) {
                        return null;
                }
                return {
                        key: parseKey(str.slice(0, idx)),
                        value: str.slice(idx + 1).trim()
                };
        }

        function parseAnchor(value) {
                var match = String(value).match(/^&([^\s]+)\s*(.*)$/);
                if (!match) {
                        return null;
                }
                return {
                        name: match[1],
                        value: match[2].trim()
                };
        }

        function processAlias(value) {
                var name = String(value).slice(1).trim();
                if (typeof reference_blocks[name] == "undefined") {
                        errors.push("Reference '" + name + "' not found");
                        return {};
                }
                return clone(reference_blocks[name]);
        }

        function parseFlowArray(value) {
                var inner = value.slice(1, -1).trim();
                if (inner == "") {
                        return [];
                }
                return splitTopLevel(inner, ",").map(value => processValue(value));
        }

        function parseFlowMap(value) {
                var inner = value.slice(1, -1).trim();
                var obj = Object.create(null);
                if (inner == "") {
                        return obj;
                }
                var parts = splitTopLevel(inner, ",");
                for (var i = 0; i < parts.length; i++) {
                        var item = parseKeyValue(parts[i]);
                        if (!item) {
                                continue;
                        }
                        var parsed = processValue(item.value, item.key);
                        if (item.key == "<<") {
                                if (Array.isArray(parsed)) {
                                        for (var j = 0; j < parsed.length; j++) {
                                                mergeInto(obj, parsed[j]);
                                        }
                                } else {
                                        mergeInto(obj, parsed);
                                }
                        } else {
                                obj[item.key] = parsed;
                        }
                }
                return obj;
        }

        function processValue(val, key) {
                val = typeof val == "undefined" || val === null ? "" : String(val).trim();
                if (val == "") {
                        return null;
                }
                if (val[0] == "*") {
                        // 兼容旧订阅中未加引号、以星号开头的节点名。
                        if (key == "name" && !(val.slice(1).trim() in reference_blocks)) return val;
                        return processAlias(val);
                }
                if (/^".*"$/.test(val)) {
                        return unescapeDoubleQuoted(val.slice(1, -1));
                }
                if (/^'.*'$/.test(val)) {
                        return val.slice(1, -1).replace(/''/g, "'");
                }
                if (val == "null" || val == "~") {
                        return null;
                }
                if (key == "name") return val;
                if (/^\[[\s\S]*\]$/.test(val)) {
                        return parseFlowArray(val);
                }
                if (/^\{[\s\S]*\}$/.test(val)) {
                        return parseFlowMap(val);
                }
                // 这些字段的数字、前导零和布尔拼写都是配置原文。
                if (/^(?:username|password|short-id)$/.test(key)) return val;
                if (val == "true") {
                        return true;
                }
                if (val == "false") {
                        return false;
                }
                if (val == ".NaN") {
                        return Number.NaN;
                }
                if (val == ".inf" || val == "+.inf") {
                        return Number.POSITIVE_INFINITY;
                }
                if (val == "-.inf") {
                        return Number.NEGATIVE_INFINITY;
                }
                if (/^[+-]?\d+$/.test(val)) {
                        return parseInt(val, 10);
                }
                if (/^[+-]?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(val)) {
                        return parseFloat(val);
                }
                return val;
        }

        function parseTextBlock(indent, folded) {
                var collected = [];
                while (cursor < lines.length) {
                        var line = lines[cursor];
                        var lineIndent = countIndent(line);
                        if (lineIndent < indent) {
                                break;
                        }
                        collected.push(line.slice(Math.min(indent, line.length)));
                        cursor++;
                }
                return folded ? collected.join(" ").replace(/\s+/g, " ").trim() : collected.join("\n");
        }

        function readFlow(value, parentIndent) {
                if (!/^[\[{]/.test(value)) return value;
                var depth = 0, chunk = value;
                while (true) {
                        for (var token of chunk.matchAll(/"(?:\\.|[^"\\])*"|'(?:''|[^'])*'|[\[\]{}]/g)) {
                                if (/^[\[{]$/.test(token[0])) depth++;
                                else if (/^[\]}]$/.test(token[0])) depth--;
                        }
                        if (depth <= 0) return value;
                        if (cursor >= lines.length || countIndent(lines[cursor]) < parentIndent) {
                                errors.push("Unclosed flow collection");
                                return value;
                        }
                        chunk = lines[cursor++].trim();
                        value += " " + chunk;
                }
        }

        function parseNestedValue(parentIndent, value, key) {
                if (/^[|>](?:[+-][1-9]?|[1-9][+-]?)?$/.test(value)) {
                        if (cursor < lines.length && countIndent(lines[cursor]) > parentIndent) {
                                var indicator = /[1-9]/.exec(value);
                                var indent = indicator ? parentIndent + Number(indicator[0]) : countIndent(lines[cursor]);
                                return parseTextBlock(indent, value.startsWith(">"));
                        }
                        return "";
                }
                if (value == "") {
                        if (cursor < lines.length) {
                                var nextIndent = countIndent(lines[cursor]);
                                if (nextIndent > parentIndent ||
                                        nextIndent == parentIndent && /^-(?:[ \t]|$)/.test(lines[cursor].trimStart())) {
                                        return parseBlock(nextIndent);
                                }
                        }
                        return null;
                }
                var quoted = value[0] == "\"" ? /^"(?:\\.|[^"\\])*"(?=\s|$)/ :
                        value[0] == "'" ? /^'(?:''|[^'])*'(?=\s|$)/ : null;
                if (quoted && !quoted.test(value)) {
                        while (!quoted.test(value) && cursor < lines.length && countIndent(lines[cursor]) > parentIndent) {
                                var continued = value[0] == "\"" && /(?:^|[^\\])(?:\\\\)*\\$/.test(value);
                                value = (continued ? value.slice(0, -1) : value + " ") + lines[cursor++].trim();
                        }
                        var scalar = quoted.exec(value);
                        if (scalar && /^(?:\s+#.*)?$/.test(value.slice(scalar[0].length))) value = scalar[0];
                        else errors.push("Unclosed quoted scalar");
                }
                return processValue(key == "name" ? value : readFlow(value, parentIndent), key);
        }

        function isClashProxyItem(line, headerIndent) {
                if (headerIndent === undefined || !line) return false;
                var item = /^( *)-[ \t]+(.*)$/.exec(line);
                if (!item || ![headerIndent, headerIndent + 2].includes(item[1].length)) return false;
                if (item[2].startsWith("{")) return true;
                var pair = parseKeyValue(item[2]);
                return !!pair && ["name", "type", "server", "<<"].includes(pair.key);
        }

        function parseMap(indent, root) {
                var obj = Object.create(null);
                while (cursor < lines.length) {
                        var line = lines[cursor];
                        var lineIndent = countIndent(line);
                        var trimmed = line.trim();
                        if (lineIndent < indent) {
                                break;
                        }
                        if (lineIndent > indent) {
                                errors.push("Invalid indentation at line " + (cursor + 1) + ": " + line);
                                cursor++;
                                continue;
                        }
                        if (/^-(?:[ \t]|$)/.test(trimmed)) {
                                break;
                        }
                        var pair = parseKeyValue(trimmed);
                        if (!pair) {
                                errors.push("Invalid map item at line " + (cursor + 1) + ": " + line);
                                cursor++;
                                continue;
                        }
                        cursor++;
                        var anchor = parseAnchor(pair.value);
                        var anchorName = anchor ? anchor.name : "";
                        var value = anchor ? anchor.value : pair.value;
                        // 兼容顶层 proxies 混用无缩进和两空格缩进的节点条目。
                        var directProxies = root && pair.key == "proxies";
                        if (directProxies) self.proxyRecords = [];
                        var proxyList = directProxies && value == "" &&
                                isClashProxyItem(lines[cursor], lineIndent);
                        var parsed = proxyList ? parseSeq(countIndent(lines[cursor]), lineIndent) :
                                parseNestedValue(lineIndent, value, pair.key);
                        if (anchorName) {
                                reference_blocks[anchorName] = clone(parsed);
                        }
                        if (pair.key == "<<") {
                                if (Array.isArray(parsed)) {
                                        for (var i = 0; i < parsed.length; i++) {
                                                mergeInto(obj, parsed[i]);
                                        }
                                } else {
                                        mergeInto(obj, parsed);
                                }
                        } else {
                                obj[pair.key] = parsed;
                        }
                }
                return obj;
        }

        function parseSeq(indent, proxyIndent) {
                var arr = [];
                while (cursor < lines.length) {
                        var line = lines[cursor];
                        var lineIndent = countIndent(line);
                        var trimmed = line.trim();
                        if (lineIndent != indent && !isClashProxyItem(line, proxyIndent)) {
                                if (lineIndent < indent) break;
                                errors.push("Invalid indentation at line " + (cursor + 1) + ": " + line);
                                cursor++;
                                continue;
                        }
                        if (!/^-(?:[ \t]|$)/.test(trimmed)) {
                                break;
                        }
                        var itemStart = cursor;
                        var itemText = trimmed.replace(/^-\s*/, "");
                        cursor++;
                        var anchor = parseAnchor(itemText);
                        var anchorName = anchor ? anchor.name : "";
                        itemText = anchor ? anchor.value : itemText;
                        var item;
                        var pair = parseKeyValue(itemText);
                        // Stash 的 MitM 列表中，host:* 是带通配端口的标量。
                        var plainAddress = /^(?:[a-z][a-z0-9+.-]*:\/\/|[a-z\d-]+(?:\.[a-z\d-]+)+:\*$)/i.test(itemText);
                        if (itemText == "") {
                                item = cursor < lines.length && countIndent(lines[cursor]) > lineIndent ? parseBlock(countIndent(lines[cursor])) : null;
                        } else if (pair && !plainAddress) {
                                item = Object.create(null);
                                var fieldIndent = lineIndent + (/^-[ \t]+/.exec(trimmed)?.[0].length ?? 2);
                                var value = parseNestedValue(fieldIndent, pair.value, pair.key);
                                if (pair.key == "<<") {
                                        for (var source of Array.isArray(value) ? value : [value]) mergeInto(item, source);
                                } else {
                                        item[pair.key] = value;
                                }
                                if (cursor < lines.length && countIndent(lines[cursor]) > lineIndent &&
                                        !isClashProxyItem(lines[cursor], proxyIndent)) {
                                        var next = parseBlock(countIndent(lines[cursor]));
                                        if (isObject(next)) {
                                                mergeInto(next, item);
                                                item = next;
                                        }
                                }
                        } else {
                                item = processValue(readFlow(itemText, lineIndent));
                                if (cursor < lines.length && countIndent(lines[cursor]) > lineIndent && item === null) {
                                        item = parseBlock(countIndent(lines[cursor]));
                                }
                        }
                        if (anchorName) {
                                reference_blocks[anchorName] = clone(item);
                        }
                        arr.push(item);
                        if (proxyIndent !== undefined) {
                                // 按解析时的节点边界取原文，保留缩进、引号及注释。
                                self.proxyRecords.push(sourceLines.slice(sourceIndexes[itemStart], sourceIndexes[cursor - 1] + 1)
                                        .join("\n").replace(/\r$/, ""));
                        }
                }
                return arr;
        }

        function parseBlock(indent, root = false) {
                if (cursor >= lines.length) {
                        return {};
                }
                var lineIndent = countIndent(lines[cursor]);
                if (lineIndent < indent) {
                        return {};
                }
                var first = lines[cursor].trim();
                if (/^[\[{]/.test(first)) {
                        cursor++;
                        return processValue(readFlow(first, lineIndent));
                }
                if (/^-(?:[ \t]|$)/.test(first)) {
                        return parseSeq(lineIndent);
                }
                return parseMap(lineIndent, root);
        }

        this.parse = function eval0(str) {
                errors = [];
                self.proxyRecords = [];
                reference_blocks = Object.create(null);
                processing_time = (new Date()).getTime();
                lines = preProcess(str);
                cursor = 0;
                var result = lines.length == 0 ? {} : parseBlock(countIndent(lines[0]), true);
                processing_time = (new Date()).getTime() - processing_time;
                self.errors = errors;
                self.processing_time = processing_time;
                return result;
        }
}


/***********************************************************************************************/
function Tools() {
    const filter = (src, ...regex) => {
        const initial = [...Array(src.length).keys()].map(() => false);
        return regex.reduce((a, expr) => OR(a, src.map(item => expr.test(item))), initial)
    }

    const rename = {
        replace: (src, old, now) => {
            return src.map(item => item.replace(old, now));
        },

        delete: (src, ...args) => {
            return src.map(item => args.reduce((now, expr) => now.replace(expr, ''), item));
        },

        trim: (src) => {
            return src.map(item => item.trim().replace(/[^\S\r\n]{2,}/g, ' '));
        }
    }

    const getNodeInfo = servers => {
        const nodes = {
            names: servers.map(s => (s.match(/,\s*tag=(.*)$/) || ["", ""])[1]),
            types: servers.map(s => {
                const type = s.slice(0, s.indexOf("=")).trim().toLowerCase();
                return Object.prototype.hasOwnProperty.call(nodeTypeStyles, type) ? type : "unknown";
            })
        };
        return nodes;
    }


    return {
        filter, rename, getNodeInfo
    }
}

function AND(...args) {
    return args.reduce((a, b) => a.map((c, i) => b[i] && c));
}

function OR(...args) {
    return args.reduce((a, b) => a.map((c, i) => b[i] || c))
}

function NOT(array) {
    return array.map(c => !c);
}
