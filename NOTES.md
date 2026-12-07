# The Last Light of Gull Rock — 参赛作品记录

**悬赏：** Make the best point and click game（$100，50 名分奖，第 1 名 $20，第 50 名 $1）
**链接：** https://make.fun/bounty/best-point-and-click-game-20261206-2000
**状态：已完成、可提交。未提交，未签名，未建仓库。等用户确认。**
**R3 截止：2026-12-07 22:00 北京时间；Final：2026-12-08 04:00。**

## 游戏

原创点击冒险游戏《The Last Light of Gull Rock》（海鸥岩的最后一盏灯）。
你扮演新任守塔人 Wren：暴风雨将至，灯塔的灯灭了，客轮 Meridian 天亮前抵达，必须在她撞上礁石前把灯点亮。

- **3 个场景：** 悬崖小径（室外）、守塔人书房（室内）、灯室（塔顶）
- **6 件可拾道具：** 油罐、熏鱼、黄铜钥匙、火柴、软布、曲柄
- **5 个解谜步骤（都从故事里推出来，不是瞎组合）：**
  1. 喂鱼给独眼海鸥 Captain → 他丢下黄铜钥匙（NPC 会记住：喂过之后他的台词永久改变）
  2. 钥匙开灯塔门
  3. 读日志得知线索 → 油罐给灯加油
  4. 软布擦净透镜
  5. 曲柄转三圈（日志警告：四圈会崩断弹簧）→ 火柴点灯
- **结局：** 灯光扫过海面，Meridian 转向脱险，黎明升起，显示步数/用时，有 Play again 重玩按钮
- **画面：** 全手绘 Canvas 场景（黄昏海天、灯塔、书房、菲涅尔透镜、黎明），发光脉动热点、悬停标签、光标提示、底部对白栏和物品栏；船随剧情推进一点点靠近礁石
- **操作说明写在游戏内：** How to play 弹窗 + 底部操作提示行 + Journal 按钮（按当前进度提示下一步）
- **零外部依赖：** 无图片、无字体、无 CDN、无网络请求（grep 验证过 game/ 里没有任何 http(s) 引用）

## 关于“单文件”——以 kit 为准的说明

每日检查摘要里写的是“单文件 HTML5 游戏”，但 kit 的 RULES.txt 实际要求是：**game/ 文件夹下的静态文件，index.html 在根目录**，并不要求单文件。而且裁判标准第 5 条明确奖励“源码按职责拆成多个文件、按功能命名”。所以我按 kit 做了多文件结构（11 个源码文件），而不是把所有代码塞进一个 index.html。这是更符合裁判标准的做法，不是偷工减料。

## 文件与大小

```
point-click-game/
  main.ts            5,871 字节（提交入口，自己写的）
  serve.ts           2,134 字节（本地试玩服务器）
  LICENSE            MIT（kit starter 的）
  README.md          含 make.fun 徽章（仓库名占位见下）
  shots.json         4 张截图的清单
  .makefun/owner.json  钱包 3XzhA9CFJDxh2Zg6xKaUThpwEjhCZu5p5E8CPPVU7aVK
  vendor/makefun-game.ts  56,282 字节（kit 原件，未改动，sha256 与 kit.json 一致）
  game/              52,734 字节，共 12 项
    index.html       2,845 字节（上限 1 MiB ✓）
    style.css        6,030 字节
    src/             9 个模块，约 1,500 行：config / state / dialogue /
                     puzzles / scenes / render / input / shots / main
  screenshots/       238,242 字节，共 4 张
    1-start.jpg  61,474 字节（封面：悬崖场景，2 件物品在栏）
    2-play.jpg   75,805 字节（书房，日志线索，4 件物品在栏）
    3-lamp.jpg   55,934 字节（灯室，透镜已擦净）
    4-dawn.jpg   45,029 字节（黎明结局）
    全部 1280×800，单张 < 256 KiB ✓，3–4 张 ✓
  screenshot.png     封面同款 PNG（130,797 字节）
```

- `MAKEFUN_OUTPUT_DIR=out node main.ts` 成功写出 dossier.json（373,630 字节 < 1.5 MiB 上限），两次运行字节完全一致（确定性 ✓）
- dossier 内容核查：Source files 11 个（52,734 字节），全部源码在 160 KiB 文本上限内，无截断

## 通关步骤（已验证可走通）

1. 点油罐（拾取）→ 点鱼桶（拾取熏鱼）→ 点海鸥（对话）→ 选熏鱼再点海鸥（喂鱼，得黄铜钥匙）
2. 选钥匙点灯塔门（开锁并进屋）→ 点日志（读线索）→ 点壁炉（火柴）→ 点椅子（软布）→ 点墙上曲柄（拾取）
3. 点楼梯上灯室 → 选油罐点灯（加油）→ 选软布点透镜（擦净）→ 选曲柄点绕线座 ×3 → 选火柴点灯 → 结局

通关后物品栏剩火柴、曲柄（其余都在解谜中消耗掉了）。

## 验证结果（2026-12-07 晚， headless Chrome 158）

- `?selftest=1`：**SELFTEST PASS**（won=true，15 步，剩余物品 matches, crank）
- **真实点击通关**（puppeteer 逐个点热点和物品栏，共 22 步）：到达结局，`endingShown=true`，统计行 “Lit in 15 moves · 8s”
- **零报错**：console error / pageerror / 请求失败 均为 0
- 4 张截图均为真实渲染，已逐张目视检查；修过 3 个问题：对白行未同步到 DOM、结局画布横幅与 DOM 结局层重复、曲柄用一次后选中态丢失（现为：道具未消耗则保持选中）
- **一个未竟验证**：本机 Chrome 的本地网络访问检查拦住了 `http://127.0.0.1:8901` 的导航，所以 HTTP 服务下的加载没能直接测到；验证是在 `file://` 下做的（对 ES 模块而言 file:// 反而更严格）。游戏零网络请求、全部相对路径引用，kit 自带的 serve.ts 就是标准静态服务方式，HTTP 下出问题的可能性很低。`makefun check` 会在服务端再验一次。

## 提交还差的步骤（都要用户 / 主会话做，我没碰）

1. **新建公开 GitHub 仓库**（2026-12-06 20:00 UTC 悬赏开赛之后创建才有效），把本目录全部内容推上去。仓库名建议 `gull-rock-lighthouse`；README.md 里的徽章 URL 用了 `xxkej/gull-rock-lighthouse` 占位——**建库后必须按实际 owner/repo 改**，否则提交检查会报 README 徽章错。
2. **GitHub About 设置**：网站填 make.fun 相关页、加 topic `makefun`（提交检查要求）。
3. **准备 transcripts**（提交必需）：本次构建会话的 agent 记录要打包成 transcripts.tar.gz。Muse 会话可用 `bundle --muse-usage` 方式附加；这是主会话要处理的事。
4. **预检**：`node cli/makefun.mjs check --kit <kit目录> --repo <仓库> --transcripts transcripts.tar.gz`（kit 在 `~/workspace/goals/make-fun/kit/best-point-and-click-game-20261206-2000-kit/`）。
5. **提交**：`node cli/makefun.mjs submit --competition best-point-and-click-game-20261206-2000 --repo-url https://github.com/<owner>/<repo> --commit <sha> --title "The Last Light of Gull Rock" --bundle transcripts.tar.gz --keypair wallet.json`。
6. **Phantom 签名**：本悬赏奖金已进 Solana 托管（escrow），提交必须由已绑定钱包签名 entry 消息（有效期 10 分钟，一次提交用一次）。**只能用户在 Phantom 里亲自签，Muse 没有私钥。**
7. **时间**：R3 截止今晚 22:00；提交后服务端还要排队评分（grade + 12 场裁判），越早交越稳。注意每 UTC 天最多 10 次提交、总共 20 次；最后一次提交为最终版本。

## 获奖前景（诚实评估）

- 参赛 12,143 人，R1 已排 8,041 人；进 Final heat 只有 dev board 前 200 名。绝大多数参赛作品也是 AI 当天赶出来的完整游戏，竞争很激烈。
- 本作的长处：真正完整可通关、5 步连贯解谜（不是装饰性点击）、NPC 会记住喂鱼、画面和截图按裁判标准第 1 条逐项对齐（彩绘场景 + 角色 + ≥3 个可用热点 + 对白行 + ≥2 件物品的物品栏）、源码按职责拆文件。
- 短板：Canvas 手绘比较朴素（和用心做美术的对手比不占优）；解谜偏线性、难度低；没有音效；船靠近礁石的紧迫感只体现在画面上，没有倒计时压力。
- **现实预期：大概率 $0；如果进前 200 并打进 Final，$1–$2 最可能；进前 40 才有 $2 以上，第 1 名 $20 希望渺茫。** 这是一次低成本练手（免费参赛，不花钱），值得交，但别抱高期望。
