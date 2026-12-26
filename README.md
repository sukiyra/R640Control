# R640 Control

在 Windows 上查看 Dell PowerEdge 的整机功耗、风扇转速和温度，调整 iDRAC 支持的散热策略，或从设备列表直接打开虚拟控制台。

**[产品主页](https://sukiyra.github.io/R640Control/)**　·　**[下载 Windows x64 安装包](https://github.com/sukiyra/R640Control/releases/download/v3.1.0/R640Control-3.1.0-Setup-x64.exe)**　·　[版本说明](https://github.com/sukiyra/R640Control/releases/tag/v3.1.0)　·　[SHA-256 校验文件](https://github.com/sukiyra/R640Control/releases/download/v3.1.0/SHA256SUMS.txt)

![R640 Control 实时监测窗口，全部读数来自模拟设备](docs/assets/monitor.png)

> 图中设备及采样数据均为演示。该仓库提供 Windows 发行包、产品网站与使用说明。

## 使用前

- 需要 64 位 Windows 10 或 11、.NET Framework 4.8 和能够访问 iDRAC 管理口的局域网。
- 在 PowerEdge R640 和 iDRAC9 上验证。其他型号依赖对应固件的 Redfish 支持和账号权限。未确认支持的控制项会停用。
- 内置虚拟控制台需要 [Microsoft Edge WebView2 运行时](https://developer.microsoft.com/microsoft-edge/webview2/)、兼容固件、相应的 iDRAC 授权和账号权限。必要时可以切换到浏览器手动登录。

## 开始监测

1. 退出旧版，下载并校验安装包。安装到当前 Windows 用户即可。若在同一账户中升级，设备资料和历史记录会保留。
2. 打开 **设备管理 → 添加设备**，填写 iDRAC 的局域网 IPv4 地址及账号。用可信渠道核对证书指纹后再保存。
3. 在 **实时监测** 里查看功耗、各风扇 RPM 和进出风温度。主机运行时约每 10 秒采样，另计网络响应时间。历史记录支持导出 CSV。
4. 按 **Ctrl + K** 打开当前设备的虚拟控制台。自动登录仅用于 iDRAC，服务器操作系统仍需单独登录。可按设备关闭此功能。
5. 最小化后窗口保留在任务栏并继续采样。关闭主窗口会退出程序，已写入的服务器设置会保留。

## 调节风扇和功耗

风扇控制支持热配置文件、PWM 下限和额外提速。iDRAC 仍会根据温度调整转速，PWM 下限不能锁定某个 RPM。首次写入前会备份原散热设置。建议先在负载相近的时段比较功耗、温度和风扇曲线，再决定是否调整。

BIOS 能效配置需在后续启动时生效，程序不会自行重启主机。启用功率上限可能降低性能，部分设备的超限策略可能关机。应用变更前请检查目标设备和策略。

## 下载校验与隐私

本版未加 Windows 代码签名。在下载目录运行以下命令，将结果与 [校验文件](https://github.com/sukiyra/R640Control/releases/download/v3.1.0/SHA256SUMS.txt) 核对。

```powershell
Get-FileHash -Algorithm SHA256 .\R640Control-3.1.0-Setup-x64.exe
```

设备资料、历史记录和备份保存在 `%LOCALAPPDATA%\R640Control`。密码由 Windows DPAPI 按当前用户保护。卸载后保留该目录。反馈问题请先遮挡管理口地址、账户、服务编号与真实设备读数，勿上传设备配置、凭据或控制台画面。

本项目为独立工具，与 Dell Technologies 无隶属关系。安装包包含 [WebView2 SDK 许可](third-party/WebView2/LICENSE.txt)和[第三方声明](third-party/WebView2/NOTICE.txt)，使用 [Inno Setup](https://jrsoftware.org/) 构建。
