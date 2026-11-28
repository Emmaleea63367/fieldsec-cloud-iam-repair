# 临时云岗位收回中的继承授权修复

这里保存本机演练用的合成观测。标识、内容和回执只对应本地样本。

## 资料与字段

`fixtures/observations.json` 保存各来源的观测、目录或回执。演练中的时钟与机器墙钟无关。条目未给时间时属于输入的起始状态。不同来源给出的回执只描述各自看到的事实。

resources 为资源、直接父级及环境标签。bindings 给作用资源、主体或 group:组、动作集合、可选环境条件与 allow/deny。条件在被访问资源上检查。主体仍有效的 deny 优先于 allow。历时和期限为演练分钟。
leases 给租约、主体、资源、动作和到期；执行端的 lease-revoke 与 role-probe 独立于目录回执。membership/remove、move、directory-ack 来自目录观测。
不建模通配符，动作和资源标识为集合元素。租约有效期实测限于指定主体、资源和动作。常驻动作连续性时段见 requiredContinuity。scopePins 是审批可作用的具体目标，资源迁移不扩张集合。

## 本地读取

使用 Node.js 22.23.4，依赖 Node.js 自带模块。

```sh
npm ci --offline --ignore-scripts
npm test
npm run inspect
```

资料查看命令输出各顶层资料项的记录数量。其可选参数是另一个 JSON 观测文件的路径。测试检查合成样本的关系与读取；资料查看不向真实设备或存储提交处置操作。
