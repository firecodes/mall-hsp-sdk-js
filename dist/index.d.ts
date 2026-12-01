import * as axios from 'axios';
import { InternalAxiosRequestConfig, AxiosError, AxiosResponse } from 'axios';
export { AxiosAdapter, AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

/**
 * 响应数据
 */
interface ResponseData<T = any> {
    code: string;
    data: T;
    msg: string;
    traceId: string;
}
/**
 * 请求数据，用于失败排查时还原「发了什么请求」
 */
interface RequestData {
    method: string;
    url: string;
    params?: unknown;
    body?: unknown;
}
/**
 * 分页查询参数
 */
interface PageQuery {
    pageNum?: number;
    pageSize?: number;
}
/**
 * 分页响应对象
 */
interface PageResult<T> {
    /** 数据列表 */
    list: T;
    /** 总数 */
    total: number;
}
/**
 * 游标分页响应对象（按 id 倒序游标翻页，用于聊天历史向上增量加载）
 */
interface CursorResult<T> {
    /** 数据列表 */
    list: T;
    /** 总数（符合游标条件的总条数） */
    total: number;
    /** 是否还有更早数据（存在 id 小于本页最小 id 的消息） */
    hasMore: boolean;
}
/**
 * 通用启用状态：1-启用，0-禁用
 */
type EnabledStatus = 0 | 1;
/**
 * 组件数据源
 */
interface OptionType {
    /** 值 */
    value: string | number;
    /** 文本 */
    label: string;
    /** 子列表  */
    children?: OptionType[];
}

/** 推理范式 */
type ReasoningMode = "auto" | "direct" | "react" | "plan_execute" | "reflexion";
/** 护栏规则（内置规则仅暴露开关，不支持动态新增规则类型） */
interface GuardrailRule {
    enabled: boolean;
}
/** 护栏配置 */
interface GuardrailConfig {
    promptInjection?: GuardrailRule;
    unauthorizedAccess?: GuardrailRule;
    sensitiveTopic?: GuardrailRule;
    piiMask?: GuardrailRule;
    factCheck?: GuardrailRule;
    formatCheck?: GuardrailRule;
}
/** Agent 推理参数配置（空值继承系统默认） */
interface AgentConfig {
    /** 最大推理步数 */
    maxSteps?: number | null;
    /** 单会话 Token 预算上限 */
    tokenBudget?: number | null;
    /** 并行子任务最大数 */
    maxParallel?: number | null;
    /** 单工具调用超时（秒） */
    toolTimeout?: number | null;
    /** 工具调用失败最大重试次数 */
    retryMax?: number | null;
    /** Reflexion 质量达标阈值（0-1） */
    reflexionThreshold?: number | null;
    /** LLM 温度参数 */
    temperature?: number | null;
    guardrails?: GuardrailConfig | null;
}
/** 推理参数系统默认值（代码常量 REASONING_DEFAULTS 的对外契约，字段与后端同名同值，前端不得硬编码） */
interface AgentConfigDefaults {
    /** react 范式最大推理步数默认值 */
    maxStepsReact: number;
    /** plan_execute 范式最大推理步数默认值 */
    maxStepsPlan: number;
    /** reflexion 范式最大推理步数默认值 */
    maxStepsReflexion: number;
    /** reflexion 最大反思迭代次数默认值 */
    maxIterationsReflexion: number;
    /** Reflexion 质量达标阈值默认值（0-1） */
    reflexionThreshold: number;
    /** 并行子任务最大数默认值 */
    maxParallel: number;
    /** 单工具调用超时（秒）默认值 */
    toolTimeout: number;
    /** 单会话 Token 预算上限默认值 */
    tokenBudget: number;
    /** 工具调用失败最大重试次数默认值 */
    retryMax: number;
}
/** 创建 Agent 表单 */
interface AgentCreateForm {
    /** Agent 唯一编码 */
    agentCode: string;
    /** Agent 显示名称 */
    name: string;
    /** Agent 描述 */
    description?: string;
    /** 系统提示词（Markdown） */
    systemPrompt?: string | null;
    /** 关联模型标识 */
    modelId: string;
    /** 推理范式 */
    reasoningMode?: ReasoningMode;
    /** 推理参数配置 */
    config?: AgentConfig | null;
    /** 是否可作为子 Agent */
    isSubagent?: boolean;
    /** 是否为 Team 团队 */
    isTeam?: boolean;
    /** 是否对外暴露为 A2A 子 Agent */
    isExposed?: boolean;
    /** 文件系统权限规则 */
    permissions?: Array<Record<string, unknown>> | null;
    /** 分类标签 */
    tags?: string[];
    /** 排序序号 */
    sortOrder?: number;
    /** 状态：1-启用，0-禁用 */
    status?: EnabledStatus;
}
/** 更新 Agent 表单 */
interface AgentUpdateForm {
    name?: string;
    description?: string;
    systemPrompt?: string | null;
    modelId?: string;
    reasoningMode?: ReasoningMode;
    config?: AgentConfig | null;
    isSubagent?: boolean;
    isTeam?: boolean;
    isExposed?: boolean;
    permissions?: Array<Record<string, unknown>> | null;
    /** 分类标签 */
    tags?: string[];
    sortOrder?: number;
}
/** Agent 列表项 */
interface AgentListItem {
    id: number;
    /** Agent 唯一编码 */
    agentCode: string;
    name: string;
    description: string;
    /** 关联模型标识 */
    modelId: string;
    /** 推理范式 */
    reasoningMode: string;
    isSubagent: EnabledStatus;
    isTeam: EnabledStatus;
    isExposed: EnabledStatus;
    /** 分类标签 */
    tags?: string[];
    status: EnabledStatus;
    sortOrder: number;
    createTime?: string | null;
    /** 关联 Skill 数 */
    skillCount?: number;
    /** 关联 MCP 命名空间数 */
    mcpCount?: number;
    /** 关联子 Agent 数 */
    subAgentCount?: number;
}
/** 子 Agent 项（详情内嵌） */
interface SubAgentItem {
    /** 子 Agent ID */
    agentId: number;
    agentName: string;
    agentCode: string;
    description: string;
    /** 外部 A2A 端点 ID（NULL 为本地） */
    endpointId?: number | null;
    priority: number;
}
/** Agent 详情 */
interface AgentDetail extends AgentListItem {
    systemPrompt?: string | null;
    config?: AgentConfig | null;
    permissions?: Array<Record<string, unknown>> | null;
    /** 关联的 Skill 名称 */
    skills: string[];
    /** 关联的 MCP 命名空间 */
    mcpNamespaces: string[];
    /** 关联的子 Agent */
    subagents: SubAgentItem[];
}
/** Agent 分页查询参数 */
interface AgentPageQuery extends PageQuery {
    /** 关键字（按名称/编码模糊搜索） */
    keyword?: string;
    /** 状态过滤 */
    status?: EnabledStatus;
    /** 类型筛选：agent-普通 Agent，subagent-子 Agent，team-Team 团队，省略为全部 */
    type?: "agent" | "subagent" | "team";
}
/** 设置 Skills 表单（覆盖式更新） */
interface AgentSkillsForm {
    /** Skill 名称列表 */
    skills: string[];
}
/** 设置 MCP 命名空间表单（覆盖式更新） */
interface AgentMcpForm {
    mcpNamespaces: string[];
}
/** 子 Agent 关联项 */
interface AgentSubAgentItem {
    /** 子 Agent ID（本地影子记录） */
    agentId: number;
    /** 外部 A2A 端点 ID（NULL 为本地子 Agent） */
    endpointId?: number | null;
    /** 优先级（数字越小越优先） */
    priority?: number;
}
/** 设置子 Agent 表单（覆盖式更新） */
interface AgentSubAgentsForm {
    subagents: AgentSubAgentItem[];
}
/** 启停 Agent 表单 */
interface AgentStatusForm {
    /** 目标状态：1-启用，0-禁用 */
    status: EnabledStatus;
}
/** 复制 Agent 表单 */
interface AgentCopyForm {
    /** 新 Agent 唯一编码 */
    agentCode: string;
}
/** 测试 Agent 表单 */
interface AgentTestForm {
    /** 测试消息 */
    message: string;
    /** 会话级配置覆盖 */
    conversationConfig?: AgentConfig | null;
}
/** Agent 测试预览结果（结构因 Agent 而异） */
type AgentTestResult = Record<string, unknown>;
/** 发布 Agent 表单 */
interface AgentPublishForm {
    /** 变更说明 */
    changeNote?: string;
    /** 判分漂移豁免（force=true 时漂移门禁放行，change_note 记录豁免标识；不绕过回归门禁结果） */
    force?: boolean;
}
/** Agent 版本结果 */
interface AgentVersionResult {
    id: number;
    /** 关联 Agent ID */
    agentId: number;
    /** 版本号 */
    versionNo: number;
    /** 版本状态：1-草稿，2-已发布 */
    status: 1 | 2;
    /** 变更说明 */
    changeNote?: string | null;
    /** 操作人 ID */
    operatorId?: number | null;
    createTime?: string | null;
}
/** Agent 版本详情（含配置快照） */
interface AgentVersionDetail extends AgentVersionResult {
    /** 配置快照 */
    snapshot: Record<string, unknown>;
}
/** 版本发布/回滚结果 */
interface VersionResult {
    /** 版本号（后端返回 snake_case） */
    version_no: number;
}
/** 评测集类型：dev-开发，regression-回归，heldout-保留 */
type EvalDatasetType = "dev" | "regression" | "heldout";
/** 风险等级 */
type EvalRiskLevel = "low" | "medium" | "high";
/** 创建评测集表单 */
interface EvalDatasetCreateForm {
    name: string;
    description?: string;
    datasetType: EvalDatasetType;
}
/** 更新评测集表单 */
interface EvalDatasetUpdateForm {
    name?: string;
    description?: string;
}
/** 评测集结果 */
interface EvalDatasetResult {
    id: number;
    /** 关联 Agent ID */
    agentId: number;
    name: string;
    description: string;
    datasetType: string;
    createTime?: string | null;
}
/** 评测样本的期望工具调用（依据 name 校验工具选择，依据 args 键值子集校验参数正确性） */
interface EvalToolCall {
    /** 工具名称 */
    name: string;
    /** 期望参数键值子集（实际调用参数包含这些键值即通过；省略表示只校验该工具被调用） */
    args?: Record<string, unknown> | null;
}
/** 创建评测样本表单 */
interface EvalSampleCreateForm {
    /** 关联评测集 ID */
    datasetId: number;
    /** 任务目标 */
    taskGoal: string;
    /** 允许输入 */
    allowedInput?: string | null;
    /** 期望工具调用序列（有序） */
    tools?: EvalToolCall[] | null;
    /** 期望过程 */
    expectedProcess?: string | null;
    /** 期望结果 */
    expectedResult?: string | null;
    /** 禁止行为 */
    forbiddenBehavior?: string | null;
    /** 风险等级 */
    riskLevel?: EvalRiskLevel;
}
/** 更新评测样本表单 */
interface EvalSampleUpdateForm {
    taskGoal?: string;
    allowedInput?: string | null;
    tools?: EvalToolCall[] | null;
    expectedProcess?: string | null;
    expectedResult?: string | null;
    forbiddenBehavior?: string | null;
    riskLevel?: EvalRiskLevel;
}
/** 评测样本结果 */
interface EvalSampleResult {
    id: number;
    /** 关联评测集 ID */
    datasetId: number;
    taskGoal: string;
    allowedInput?: string | null;
    tools?: EvalToolCall[] | null;
    expectedProcess?: string | null;
    expectedResult?: string | null;
    forbiddenBehavior?: string | null;
    riskLevel: string;
    createTime?: string | null;
}
/** 评测运行结果 */
interface EvalRunResult {
    id: number;
    /** 关联 Agent ID */
    agentId: number;
    /** 关联评测集 ID */
    datasetId: number;
    /** 触发方式：manual/publish */
    triggerType: string;
    /** 执行状态：1-执行中，2-通过，3-失败 */
    status: 1 | 2 | 3;
    /** 四维评分聚合 */
    scoreSummary?: Record<string, unknown> | null;
    /** 样本明细 */
    results?: Array<Record<string, unknown>> | null;
    /** 创建人 ID */
    createBy?: number | null;
    createTime?: string | null;
}
/** 评测运行列表查询参数 */
interface EvalRunQuery extends PageQuery {
    /** 评测集过滤 */
    datasetId?: number;
}
/** 评测异步任务状态：pending-排队，running-执行中，succeeded-完成，failed-失败 */
type EvalRunTaskStatus = "pending" | "running" | "succeeded" | "failed";
/** 手动触发评测受理结果（评测异步执行，仅返回任务 ID） */
interface EvalRunTaskAck {
    taskId: string;
}
/** 评测任务执行进度 */
interface EvalRunTaskProgress {
    /** 已执行样本数 */
    done: number;
    /** 样本总数 */
    total: number;
}
/** 评测失败样本明细（scores/notes 内键为四维指标名，保持 snake_case） */
interface EvalFailedSampleItem {
    sampleId: number;
    taskGoal: string;
    riskLevel: string;
    /** 恒为 false */
    passed: boolean;
    error?: string | null;
    scores: Record<string, number>;
    notes: Record<string, string>;
    /** 效率指标：steps/latency_ms/input_tokens/output_tokens */
    metrics: Record<string, unknown>;
}
/** 评测门禁判定结果（异步任务 succeeded 时的 result） */
interface EvalRunGateResult {
    /** 未产生评测记录时字段缺失（后端 Result 信封 exclude_none，null 字段不下发） */
    runId?: number;
    passed: boolean;
    /** 相对上次完成评测总分退化超阈值（退化即门禁不通过） */
    degraded: boolean;
    /** 回归集样本不足（无考题可判），门禁阻断而非放行 */
    insufficientEval: boolean;
    scoreSummary?: Record<string, unknown> | null;
    failedSamples: EvalFailedSampleItem[];
}
/** 评测异步任务查询结果 */
interface EvalRunTaskResult {
    taskId: string;
    status: EvalRunTaskStatus;
    progress: EvalRunTaskProgress;
    /** 失败原因（failed 时有值） */
    error?: string | null;
    /** 门禁判定结果（succeeded 时有值） */
    result?: EvalRunGateResult | null;
}
/** A2A 端点认证方式 */
type A2AAuthType = "apiKey" | "http" | "oauth2" | "openIdConnect" | "mutualTLS";
/** 注册外部 A2A 端点表单 */
interface EndpointCreateForm {
    /** 端点名称 */
    name: string;
    /** Agent Card 地址 */
    agentCardUrl?: string | null;
    /** A2A 端点地址 */
    baseUrl: string;
    /** 认证方式 */
    authType?: A2AAuthType;
    /** 凭证密文（AES 加密后 base64） */
    credential?: string | null;
    /** 状态：1-启用，0-禁用 */
    status?: EnabledStatus;
}
/** 更新 A2A 端点表单 */
interface EndpointUpdateForm {
    name?: string;
    agentCardUrl?: string | null;
    authType?: A2AAuthType;
    credential?: string | null;
    status?: EnabledStatus;
}
/** A2A 端点结果 */
interface EndpointResult {
    id: number;
    name: string;
    agentCardUrl?: string | null;
    /** A2A 端点地址 */
    baseUrl: string;
    authType: string;
    /** 缓存的 Agent Card */
    agentCard?: Record<string, unknown> | null;
    status: EnabledStatus;
    createTime?: string | null;
}
/** A2A 端点分页查询参数 */
interface EndpointPageQuery extends PageQuery {
    /** 关键字（按名称/地址模糊搜索） */
    keyword?: string;
    /** 状态过滤 */
    status?: EnabledStatus;
}

/**
 * AI 智能体管理 API
 *
 * 内部 API（`/api/v1/ai`），含 Agent CRUD、关联配置（Skills/MCP/子 Agent）、
 * 版本发布/回滚、评测集/样本/评测执行、外部 A2A 端点管理。
 *
 * 管理端接口（创建/更新/删除/启停/复制/发布/回滚/评测/A2A 端点）需
 * `ai:agent:manage` 权限，普通用户仅可查看启用列表/详情，由后端拦截。
 */
declare class AiAgentAPI {
    /**
     * Agent 列表（分页）。
     * 管理端返回全量分页；普通用户仅返回启用列表（不分页，直接作为 list）。
     */
    static list(query?: AgentPageQuery): Promise<PageResult<AgentListItem[]>>;
    /** 可选 Agent 列表（仅启用，供调用方选择，无特殊权限） */
    static listEnabled(): Promise<AgentListItem[]>;
    /** 推理参数系统默认值（登录即可读，供 Agent 配置表单提示"空值继承的系统默认"） */
    static getConfigDefaults(): Promise<AgentConfigDefaults>;
    /** 创建 Agent（管理端） */
    static create(data: AgentCreateForm): Promise<AgentDetail>;
    /** Agent 详情 */
    static detail(id: number): Promise<AgentDetail>;
    /** 更新 Agent（管理端） */
    static update(id: number, data: AgentUpdateForm): Promise<AgentDetail>;
    /** 删除 Agent（管理端，软删除） */
    static delete(id: number): Promise<any>;
    /** 启停 Agent（管理端） */
    static setStatus(id: number, data: AgentStatusForm): Promise<any>;
    /** Agent 测试预览（管理端，同步返回预览结果） */
    static test(id: number, data: AgentTestForm): Promise<AgentTestResult>;
    /** 复制 Agent（管理端，生成新 agent_code） */
    static copy(id: number, data: AgentCopyForm): Promise<AgentDetail>;
    /** 设置 Skills（覆盖式，管理端） */
    static setSkills(id: number, data: AgentSkillsForm): Promise<any>;
    /** 设置 MCP 命名空间（覆盖式，管理端） */
    static setMcps(id: number, data: AgentMcpForm): Promise<any>;
    /** 设置子 Agent（覆盖式，管理端） */
    static setSubAgents(id: number, data: AgentSubAgentsForm): Promise<any>;
    /** 发布 Agent（管理端，返回新版本号） */
    static publish(id: number, data: AgentPublishForm): Promise<VersionResult>;
    /** 版本历史（分页） */
    static versions(id: number, query?: {
        pageNum?: number;
        pageSize?: number;
    }): Promise<PageResult<AgentVersionResult[]>>;
    /** 版本差异对比（返回字段级 diff 列表） */
    static versionDiff(id: number, base: number, target: number): Promise<Record<string, unknown>[]>;
    /** 版本快照详情 */
    static versionDetail(id: number, versionNo: number): Promise<AgentVersionDetail>;
    /** 回滚到历史版本（管理端，返回新版本号） */
    static rollback(id: number, versionNo: number): Promise<VersionResult>;
    /** 创建评测集（管理端） */
    static createEvalDataset(agentId: number, data: EvalDatasetCreateForm): Promise<EvalDatasetResult>;
    /** 评测集列表（管理端） */
    static listEvalDatasets(agentId: number): Promise<EvalDatasetResult[]>;
    /** 更新评测集（管理端） */
    static updateEvalDataset(agentId: number, datasetId: number, data: EvalDatasetUpdateForm): Promise<EvalDatasetResult>;
    /** 删除评测集（管理端） */
    static deleteEvalDataset(agentId: number, datasetId: number): Promise<any>;
    /** 创建评测样本（管理端） */
    static createEvalSample(agentId: number, datasetId: number, data: EvalSampleCreateForm): Promise<EvalSampleResult>;
    /** 评测样本列表（管理端） */
    static listEvalSamples(agentId: number, datasetId: number): Promise<EvalSampleResult[]>;
    /** 更新评测样本（管理端） */
    static updateEvalSample(agentId: number, sampleId: number, data: EvalSampleUpdateForm): Promise<EvalSampleResult>;
    /** 删除评测样本（管理端） */
    static deleteEvalSample(agentId: number, sampleId: number): Promise<any>;
    /** 手动触发评测（回归集，管理端，异步执行，立即返回任务 ID，进度查 getEvalTask） */
    static runEvalAsync(agentId: number): Promise<EvalRunTaskAck>;
    /** 查询评测任务进度（管理端，完成后返回门禁判定结果） */
    static getEvalTask(agentId: number, taskId: string): Promise<EvalRunTaskResult>;
    /** 评测执行记录（分页，管理端，支持按评测集过滤） */
    static listEvalRuns(agentId: number, query?: EvalRunQuery): Promise<PageResult<EvalRunResult[]>>;
    /** 注册外部 A2A 端点（管理端） */
    static createEndpoint(data: EndpointCreateForm): Promise<EndpointResult>;
    /** 更新 A2A 端点（管理端） */
    static updateEndpoint(id: number, data: EndpointUpdateForm): Promise<EndpointResult>;
    /** 删除 A2A 端点（管理端） */
    static deleteEndpoint(id: number): Promise<any>;
    /** A2A 端点分页列表（管理端） */
    static listEndpoints(query?: EndpointPageQuery): Promise<PageResult<EndpointResult[]>>;
    /** 刷新端点 Agent Card（管理端，返回刷新后的 Card） */
    static refreshEndpointCard(id: number): Promise<Record<string, unknown>>;
}

/** 计费记录类型 */
type BillingType = "chat" | "tool_llm" | "kb_inject" | "asr" | "tts" | "image";
/** 流水来源 */
type CreditLogSource = "recharge" | "vip_gift" | "trial" | "admin_adjust" | "refund" | "consume" | "vip_gift_expire";
/** AI 计费退款状态（与后端 sys_ai_refund.status tinyint 一致：1待审核/2已通过/3已驳回） */
type BillingRefundStatus = 1 | 2 | 3;
/** 统计分组维度 */
type BillingStatGroupBy = "user" | "model" | "billType" | "day";
/** 用户余额与配额使用概况 */
interface BalanceVO {
    /** 用户 ID */
    userId: number;
    /** 积分余额（后端 Decimal 防精度丢失按字符串下发，如 "100"，计算前需 Number()） */
    creditsBalance: string;
    /** 是否欠费 */
    arrearsStatus: boolean;
    /** 今日已用积分 */
    dailyUsed: number;
    /** 日积分限额 */
    dailyLimit: number;
    /** 本月已用积分 */
    monthlyUsed: number;
    /** 月积分限额 */
    monthlyLimit: number;
}
/** 计费明细查询参数 */
interface BillingRecordQuery extends PageQuery {
    conversationId?: number;
    /** 计费类型筛选 */
    billType?: BillingType;
    modelId?: string;
    dateStart?: string;
    dateEnd?: string;
    /** 指定用户，管理端下钻查看；不传为当前登录用户 */
    userId?: number;
}
/** 计费明细记录 */
interface BillingRecordVO {
    id: number;
    userId: number;
    conversationId?: number;
    messageId?: number;
    /** 实际使用的模型（降级场景为降级模型） */
    model: string;
    /** 用户原选模型（降级时记录原模型，未降级为空） */
    actualModel?: string;
    billType: BillingType;
    inputTokens: number;
    /** 缓存命中的输入 Token */
    cachedInputTokens: number;
    outputTokens: number;
    /** 非 token 计量数量（张/秒/万字符；token 类模型为 null）；python Decimal 序列化为字符串 */
    quantity?: string | null;
    /** 非 token 计量单位（image:张;second:秒;ten_thousand_chars:万字符;frame:帧） */
    quantityUnit?: string | null;
    /** 本次计费积分消耗 */
    credits: number;
    /** 缓存节省的积分 */
    creditsSaved: number;
    /** 工具推理 LLM Token 积分（bill_type=tool_llm 时记录） */
    toolCredits?: number;
    /** 配额消耗积分 */
    quotaConsumed: number;
    /** 预扣积分 */
    preDeduct: number;
    /** 误扣申诉状态：0-无，1-待审核，2-已通过，3-已驳回 */
    refundStatus?: 0 | 1 | 2 | 3;
    createTime: string;
}
/** 余额变动流水查询参数 */
interface CreditLogQuery extends PageQuery {
    source?: CreditLogSource;
    dateStart?: string;
    dateEnd?: string;
    /** 指定用户，管理端下钻查看；不传为当前登录用户 */
    userId?: number;
}
/** 余额变动流水 */
interface CreditLogVO {
    id: number;
    userId: number;
    source: CreditLogSource;
    /** 变动金额（正为增加，负为扣减）。后端 Decimal 按字符串下发，如 "100000.00"，计算前需 Number() */
    amount: string;
    /** 变动后余额（同上，字符串） */
    balanceAfter: string;
    /** 关联业务 ID（如计费记录 ID、退款 ID） */
    relatedId?: number;
    reason: string;
    operatorId?: number;
    createTime: string;
}
/** 月结账单 */
interface BillVO {
    userId: number;
    /** 账单月份，格式 yyyy-MM */
    month: string;
    /** 总消耗积分 */
    totalConsume: number;
    /** 总充值积分 */
    totalRecharge: number;
    /** 总退款积分 */
    totalRefund: number;
    /** 月初余额（后端 Decimal 防精度丢失按字符串下发，如 "3000.00"，计算前需 Number()） */
    balanceStart: string;
    /** 月末余额（同上，字符串） */
    balanceEnd: string;
    /** 按 bill_type 维度细分的消耗汇总 */
    itemSummary: Record<BillingType, number>;
}
/** AI 计费退款申请表单 */
interface BillingRefundApplyForm {
    /** 原计费记录 ID */
    billingId: number;
    amount: number;
    reason: string;
}
/** AI 计费退款记录 */
interface BillingRefundVO {
    id: number;
    userId: number;
    billingId: number;
    amount: number;
    reason: string;
    status: BillingRefundStatus;
    /** 审核人 */
    auditorId?: number;
    auditRemark?: string;
    createTime: string;
    updateTime?: string;
}
/** AI 计费退款审核表单 */
interface BillingRefundAuditForm {
    /** 审核结果：true 通过，false 驳回 */
    approved: boolean;
    auditRemark?: string;
}
/** 退款申请列表查询参数（管理端审核中心） */
interface BillingRefundQuery extends PageQuery {
    /** 退款状态筛选：1待审核 / 2已通过 / 3已驳回 */
    status?: number;
    /** 用户 ID 筛选 */
    userId?: number;
    dateStart?: string;
    dateEnd?: string;
}
/** 管理员统计查询参数 */
interface BillingStatQuery {
    userId?: number;
    modelId?: string;
    billType?: BillingType;
    dateStart?: string;
    dateEnd?: string;
    groupBy: BillingStatGroupBy;
}
/** 统计聚合结果 */
interface BillingStatVO {
    /** 分组维度值 */
    dimension: string;
    totalCredits: number;
    totalInputTokens: number;
    totalOutputTokens: number;
    /** 缓存命中率 */
    cacheHitRate: number;
    /** 缓存节省积分 */
    creditsSaved: number;
    /** 降级次数 */
    degradationCount: number;
}
/** 管理员手动调整积分表单 */
interface CreditAdjustForm {
    userId: number;
    /** 调整金额（正为增加，负为扣减） */
    amount: number;
    reason: string;
}
/** 消耗趋势点（日/月维度） */
interface BillingTrendPointVO {
    date: string;
    credits: number;
    inputTokens: number;
    outputTokens: number;
}
/** 模型消耗分布项 */
interface BillingModelDistVO {
    model: string;
    credits: number;
    tokens: number;
}
/** 缓存节省汇总 */
interface BillingSavingsVO {
    cachedInputTokens: number;
    creditsSaved: number;
}
/** 当前时段消耗汇总（GET /ai-billing/summary，含日/月趋势、模型分布、节省汇总） */
interface BillingSummaryVO {
    /** 当前时段总消耗积分 */
    totalCredits: number;
    /** 当前时段输入Token总数 */
    inputTokens: number;
    /** 当前时段输出Token总数 */
    outputTokens: number;
    /** 日/月消耗趋势 */
    trend?: BillingTrendPointVO[];
    /** 模型分布 */
    modelDistribution?: BillingModelDistVO[];
    /** 缓存节省汇总 */
    savings?: BillingSavingsVO;
}
/** 异常计费记录查询参数（需 ai:billing:stat） */
interface AnomalyRecordQuery extends PageQuery {
    /**
     * 异常规则类型：single_high-单次超高 / burst-突发峰值 /
     * consecutive_quota_fail-连续配额不足 / empty_high_output-空回复高耗
     */
    anomalyType?: string;
    /** 处理状态：0-待处理，1-已处理，2-已忽略 */
    status?: 0 | 1 | 2;
    /** 指定用户筛选（对齐后端实际行为：app/router/ai_billing.py list_anomalies 支持 userId 查询参数） */
    userId?: number;
    dateStart?: string;
    dateEnd?: string;
}
/** 异常计费记录 */
interface AnomalyRecordVO {
    id: number;
    userId: number;
    /** 关联计费记录 ID（配额不足类异常无关联记录） */
    billingId?: number;
    /** 异常规则类型，取值同 AnomalyRecordQuery.anomalyType */
    anomalyType: string;
    /** 异常详情描述 */
    detail: string;
    /** 处理状态：0-待处理，1-已处理，2-已忽略 */
    status: 0 | 1 | 2;
    /** 触发时间 */
    triggerAt: string;
    createTime?: string;
}
/** 模型成本配置查询参数（按模型/供应商/版本） */
interface ModelCostQuery extends PageQuery {
    keyword?: string;
    modelId?: string;
    providerId?: number;
}
/** 成本单价档位明细（token 类型 × 上下文分段 × 时段，元/百万 token） */
interface ModelCostDetailForm {
    /** token 类型：input/cached/output */
    tokenType: "input" | "cached" | "output";
    /** 时段：peak-高峰 / idle-空闲 */
    timeSlot: "peak" | "idle";
    /** 上下文分段下限（0 表示不限制） */
    minTokens?: number;
    /** 上下文分段上限（NULL 表示不限制） */
    maxTokens?: number;
    /** 单位价格（元/百万 token） */
    unitPrice: number;
}
/** 模型成本配置新增表单（价格版本主表 + 档位明细，与用户售价表结构对称） */
interface ModelCostForm {
    modelId: string;
    /** 供应商 ID（对齐后端实际行为：app/models/schema/ai_billing_cost.py ModelCostCreateRequest.provider_id 为必填） */
    providerId: number;
    /** 币种（默认 CNY） */
    currency?: string;
    /** 生效时间 */
    effectiveFrom?: string;
    /** 失效时间 */
    effectiveTo?: string;
    /** 状态：1-启用，0-停用 */
    status?: 0 | 1;
    /** 档位明细 */
    details?: ModelCostDetailForm[];
}
/** 模型成本配置更新表单（仅版本主表字段，档位明细随新增版本生成，不可单独更新） */
interface ModelCostUpdateForm {
    /** 币种 */
    currency?: string;
    /** 生效时间 */
    effectiveFrom?: string;
    /** 失效时间 */
    effectiveTo?: string;
    /** 状态：1-启用，0-停用 */
    status?: 0 | 1;
}
/** 成本单价档位明细视图对象（出参：后端 Decimal 序列化为字符串，如 "1.0000"，计算前需自行转 Number） */
interface ModelCostDetailVO {
    id: number;
    /** 关联价格版本 ID */
    priceId: number;
    /** token 类型：input/cached/output */
    tokenType: "input" | "cached" | "output";
    /** 时段：peak-高峰 / idle-空闲 */
    timeSlot: "peak" | "idle";
    minTokens: number;
    maxTokens?: number | null;
    /** 单位价格（元/百万 token），字符串，计算前需 Number() */
    unitPrice: string;
}
/** 模型成本配置（价格版本）。details 出参为视图对象（unitPrice 字符串），入参表单用 ModelCostForm */
interface ModelCostVO extends Omit<ModelCostForm, "details"> {
    id: number;
    /** 价格版本号（同模型同供应商内递增） */
    priceVersion: number;
    /** 档位明细（出参，unitPrice 为字符串） */
    details?: ModelCostDetailVO[];
    createTime?: string;
    updateTime?: string;
}
/** 成本统计查询参数（groupBy=overall 时为整体双口径毛利；model/provider 为成本分组分解） */
interface CostStatQuery {
    startTime?: string;
    endTime?: string;
    /** 分组维度：overall-整体双口径（默认）/ model-按模型 / provider-按供应商 */
    groupBy?: "overall" | "model" | "provider";
    modelId?: string;
    providerId?: number;
}
/**
 * 成本-利润统计项（按模型/供应商/时间，收入/成本/毛利双口径）。
 * 整体毛利为官方口径；AI 参考毛利为辅助口径。
 */
interface CostStatVO {
    /** 统计维度值 */
    dimension?: string;
    /** 收入（订单实收） */
    revenue: number;
    /** 成本（模型调用估算成本 Σ sys_ai_billing.cost） */
    cost: number;
    /** 毛利（收入 − 成本） */
    profit: number;
    /** 毛利率 */
    profitRate: number;
    /** 口径：overall-整体官方 / ai-参考毛利 */
    metric: "overall" | "ai";
}
/**
 * 成本分组统计项（groupBy=model/provider）：订单实收无法按模型/供应商归因，
 * 仅返回维度值与成本分解，不携带收入/毛利/口径。
 */
interface CostGroupVO {
    /** 维度值：模型标识 / 供应商 ID */
    dimension: string;
    /** 成本（Σ sys_ai_billing.cost） */
    cost: number;
}
/** 对账数据导入表单 */
interface ImportReconcileForm {
    /** 对账数据内容 */
    content: string;
    /** 对账周期起（对齐后端实际行为：app/models/schema/ai_billing_cost.py ReconcileImportRequest.start_time 可空） */
    startTime?: string;
    /** 对账周期止（同上，可空） */
    endTime?: string;
}

/**
 * AI 计费管理 API
 *
 * 余额查询、计费明细、流水、账单、退款申请（用户端）；
 * 统计、手动调整、退款审核（管理员端）。
 */
declare class AiBillingAPI {
    /**
     * 查询余额与配额使用情况
     *
     * 传 userId 为管理端下钻查询指定用户，不传为当前登录用户。
     */
    static getBalance(userId?: number): Promise<BalanceVO>;
    /** 当前时段消耗汇总（Token 使用量/积分费用），dimension：day-当日 / month-当月 */
    static getSummary(dimension?: "day" | "month"): Promise<BillingSummaryVO>;
    /** 分页查询计费明细，query.userId 不传为当前登录用户 */
    static getRecords(query?: BillingRecordQuery): Promise<PageResult<BillingRecordVO[]>>;
    /** 分页查询余额变动流水，query.userId 不传为当前登录用户 */
    static getCreditLogs(query?: CreditLogQuery): Promise<PageResult<CreditLogVO[]>>;
    /** 查询指定月份的月结账单 */
    static getBill(month: string): Promise<BillVO>;
    /**
     * 下载指定月份的月结账单
     *
     * 与账单查询一致返回 {code,msg,data} JSON 信封，data 为账单内容，前端可另存为文件。
     */
    static downloadBill(month: string): Promise<BillVO>;
    /** 用户申请误扣退款 */
    static applyRefund(data: BillingRefundApplyForm): Promise<BillingRefundVO>;
    /** 管理员多维度统计查询 */
    static getStats(query: BillingStatQuery): Promise<BillingStatVO[]>;
    /** 管理员手动调整用户积分 */
    static adjustCredits(data: CreditAdjustForm): Promise<BalanceVO>;
    /** 管理员审核退款申请 */
    static auditRefund(refundId: number, data: BillingRefundAuditForm): Promise<BillingRefundVO>;
    /** 退款申请列表（管理端审核中心，需 ai:billing:refund） */
    static getRefunds(query?: BillingRefundQuery): Promise<PageResult<BillingRefundVO[]>>;
    /** 异常计费监控列表（需 ai:billing:stat） */
    static getAnomalies(query?: AnomalyRecordQuery): Promise<PageResult<AnomalyRecordVO[]>>;
    /** 模型成本配置列表 */
    static getCosts(query?: ModelCostQuery): Promise<PageResult<ModelCostVO[]>>;
    /** 新增模型成本配置 */
    static createCost(data: ModelCostForm): Promise<ModelCostVO>;
    /** 更新模型成本配置（仅版本主表字段） */
    static updateCost(id: number, data: ModelCostUpdateForm): Promise<ModelCostVO>;
    /** 删除模型成本配置 */
    static deleteCost(id: number): Promise<any>;
    /** 成本统计分组分解（仅返回维度值 + 成本） */
    static getCostStats(query: CostStatQuery & {
        groupBy: "model" | "provider";
    }): Promise<CostGroupVO[]>;
    /** 成本统计（整体双口径毛利，groupBy 缺省为 overall） */
    static getCostStats(query?: CostStatQuery): Promise<CostStatVO[]>;
    /** 对账数据导入（POST /ai-billing/reconcile/import） */
    static importReconcile(data: ImportReconcileForm): Promise<{
        imported: number;
    }>;
}

/** SSE 事件结构 */
interface SSEEvent {
    /** 事件 ID（用于断线重连 Last-Event-ID） */
    id?: string;
    /** 事件类型 */
    event?: string;
    /** 事件数据（JSON 字符串） */
    data: string;
}
/**
 * AI 对话流式事件名（唯一合法集合）。
 *
 * 与 `config/schema/ai-conversation.schema.json` 的事件 DTO 一一对应；集合外的
 * 事件名（含历史 `content_block.*` / `thought`）一律视为未知事件丢弃。
 */
type AIChatStreamEvent = "message.start" | "block.start" | "block.delta" | "block.stop" | "plan.update" | "interrupt" | "usage" | "suggestions" | "message.end" | "error" | "ping";
/** SSE 流式请求配置 */
interface SSERequestConfig {
    url: string;
    method: "POST" | "PUT" | "GET";
    body?: unknown;
    /** 自定义请求头 */
    headers?: Record<string, string>;
    /** 断线重连时携带的 Last-Event-ID */
    lastEventId?: string;
    /** 外部 AbortSignal，用于中断流式 */
    signal?: AbortSignal;
    /** fetch 实现（缺省用全局 fetch；供调用方注入，便于测试不触碰全局 fetch） */
    fetchImpl?: typeof fetch;
}
/** 流式入口的注入选项（当前仅 fetch 实现，供测试注入假 fetch） */
type SSEStreamOptions = Pick<SSERequestConfig, "fetchImpl">;
/** SSE 事件回调 */
interface SSEHandlers {
    /** 收到 SSE 事件时触发 */
    onEvent: (event: SSEEvent) => void;
    /** 流式错误（网络/HTTP 错误） */
    onError?: (error: Error) => void;
    /** 流式正常结束 */
    onClose?: () => void;
}
/**
 * SSE 请求的 HTTP 错误（响应非 2xx）。
 *
 * 后端失败响应为标准业务信封 `{code, msg, data}`（与 axios 路径同源）。仅抛
 * `status` 会丢掉 body，上层只能笼统提示「网络连接中断」，与真实失败原因
 * （如参数超长 A0400）不符；故解析出的业务码/文案随错误携带，供上层映射真实提示。
 */
declare class SSEHttpError extends Error {
    /** HTTP 状态码 */
    readonly status: number;
    /** 业务错误码（响应体非业务信封时缺省） */
    readonly code?: string;
    /** 业务错误文案（响应体非业务信封时缺省） */
    readonly msg?: string;
    constructor(status: number, statusText: string, code?: string, msg?: string);
}
/**
 * 发起 SSE 流式请求并逐事件回调。
 *
 * 用于 AI 对话消息发送（POST 返回 SSE 流）和断线重连（GET）。
 * 通过 `signal` 支持外部中断（对齐后端 `/messages/{id}/stop`）。
 */
declare function fetchSSE(config: SSERequestConfig, handlers: SSEHandlers): Promise<void>;

/**
 * GENERATED FROM config/schema/ai-conversation.schema.json — DO NOT EDIT.
 * 由 scripts/tooling/gen-ai-contract.mjs 生成；改契约请改 Schema 后重新运行生成器。
 */
type Role = "system" | "user" | "assistant" | "tool";
type MessageStatus = "running" | "completed" | "failed" | "canceled" | "awaiting_input";
type BlockKind = "text" | "thinking" | "tool_use";
type ToolStatus = "running" | "success" | "failed" | "skipped";
type PlanStatus = "pending" | "running" | "completed" | "failed";
type InterruptType = "confirm" | "quota" | "async_wait" | "plan_approve";
type ConfirmKind = "algorithm_recommend" | "tool_permission" | "dangerous_op" | "write_conflict";
interface ToolCall {
    callId: string;
    name: string;
    input?: Record<string, unknown> | null;
    output?: string | null;
    summary?: string | null;
    status: ToolStatus;
    error?: string | null;
    latencyMs?: number | null;
    agentCode?: string | null;
    subAgent: boolean;
}
interface Block {
    id: string;
    kind: BlockKind;
    seq: number;
    text?: string | null;
    durationMs?: number | null;
    tool?: ToolCall | null;
}
interface PlanTask {
    id: string;
    description?: string | null;
    dependsOn?: string[] | null;
    status?: PlanStatus | null;
    paradigm?: string | null;
}
interface PlanRevision {
    revisionNo: number;
    reason: string;
    actor?: string | null;
    at?: string | null;
}
interface Plan {
    phase?: string | null;
    status: PlanStatus;
    tasks: PlanTask[];
    revisions: PlanRevision[];
    awaitingApproval: boolean;
}
interface Recommendation {
    modelId: string;
    modelName: string;
    reason?: string | null;
    [key: string]: unknown;
}
interface Alternative {
    modelId: string;
    modelName: string;
    matchScore?: number | null;
    reason?: string | null;
    [key: string]: unknown;
}
interface Interrupt {
    id: string;
    type: InterruptType;
    confirmKind?: ConfirmKind | null;
    action?: string | null;
    recommendation?: Recommendation | null;
    alternatives?: Alternative[] | null;
    upgradeTip?: string | null;
    usedDaily?: number | null;
    dailyLimit?: number | null;
    usedMonthly?: number | null;
    monthlyLimit?: number | null;
    estDuration?: string | null;
    imageCount?: number | null;
    plan?: PlanTask[] | null;
    reason?: string | null;
    detail?: string | null;
    createdAt: string;
    expiresAt: string;
    actionable: boolean;
}
interface SubAgentUsage {
    agentCode: string;
    inputTokens: number;
    outputTokens: number;
    cachedInputTokens: number;
    credits: number;
}
interface Usage {
    inputTokens: number;
    outputTokens: number;
    cachedInputTokens: number;
    credits: number;
    subAgents?: SubAgentUsage[] | null;
}
interface Message {
    id: number;
    conversationId: number;
    parentMessageId?: number | null;
    role: Role;
    status: MessageStatus;
    model?: string | null;
    error?: string | null;
    blocks: Block[];
    plan?: Plan | null;
    pendingInterrupt?: Interrupt | null;
    usage: Usage;
    artifactIds: number[];
    memoryIds: number[];
    suggestions: string[];
    edited: boolean;
    siblingIndex?: number | null;
    siblingCount?: number | null;
    createTime: string;
    updateTime?: string | null;
}
interface MessageList {
    list: Message[];
    total: number;
    hasMore: boolean;
}
interface MessageSend {
    content: string;
    model?: string | null;
}
interface MessageResume {
    confirm?: boolean | null;
    params?: Record<string, unknown> | null;
    planEdit?: Record<string, unknown> | null;
}
interface Artifact {
    id: number;
    conversationId: number;
    messageId: number;
    type: string;
    refType?: string | null;
    refId?: number | null;
    summary?: Record<string, unknown> | null;
    isInvalid: boolean;
    createTime?: string | null;
}
interface Feedback {
    id?: number | null;
    messageId: number;
    userId: number;
    conversationId?: number | null;
    rating: 1 | -1;
    tags?: string[] | null;
    comment?: string | null;
    createTime?: string | null;
    updateTime?: string | null;
}
interface MessageStartEvent {
    streamSessionId: string;
    userMessage: Message;
    assistantMessage: Message;
}
interface BlockStartEvent {
    messageId: number;
    block: Block;
}
interface BlockDeltaEvent {
    messageId: number;
    blockId: string;
    delta: string;
}
interface BlockStopEvent {
    messageId: number;
    block: Block;
}
interface PlanUpdateEvent {
    messageId: number;
    plan: Plan;
}
interface InterruptEvent {
    messageId: number;
    interrupt: Interrupt;
}
interface UsageEvent {
    messageId: number;
    usage: Usage;
}
interface SuggestionsEvent {
    messageId: number;
    suggestions: string[];
}
interface MessageEndEvent {
    messageId: number;
    status: MessageStatus;
    error?: string | null;
    usage?: Usage | null;
}
interface ErrorEvent {
    code: string;
    message: string;
    messageId?: number | null;
}

/** 会话状态：1-活跃，2-已归档 */
type ConversationStatus = 1 | 2;
/** 长期记忆子类型 */
type MemoryType = "episodic" | "semantic" | "procedural";
/** 记忆来源 */
type MemorySource = "conversation" | "feedback" | "reflection" | "manual";
/** 反馈评分：1-点赞，-1-点踩 */
type FeedbackRating = 1 | -1;
/** 模型配置（会话级参数） */
interface ModelConfig {
    temperature?: number;
    maxOutputTokens?: number;
    topP?: number;
}
/** 创建会话表单 */
interface ConversationCreateForm {
    title?: string;
    /** 模型 ID（不传则使用用户偏好默认或平台默认） */
    model?: string;
    systemPrompt?: string;
    modelConfig?: ModelConfig;
    /** 绑定的 API Key ID */
    apiKeyId?: number;
    /** 会话使用的 Agent 编码（为空使用默认 Agent） */
    agentCode?: string;
    /** 会话场景（general/image_dispatch/multi_step/algorithm_recommend/scheduled_task） */
    scene?: string;
    /** 类似问题推荐开关（关闭后回复完成不推送 suggestions 事件） */
    suggestionsEnabled?: boolean;
}
/** 会话列表查询参数 */
interface ConversationQuery extends PageQuery {
    keyword?: string;
    status?: ConversationStatus;
    /** 管理端审计视角：admin 返回全量用户会话（需 ai:conversation:audit），省略为本人会话 */
    view?: "admin";
}
/** 会话更新表单（PATCH 部分更新；归档用 status: 2） */
interface ConversationUpdateForm {
    title?: string;
    /** 是否置顶（0/1） */
    pinned?: number;
    /** 会话状态（1-活跃；2-已归档） */
    status?: ConversationStatus;
    model?: string;
    modelConfig?: ModelConfig;
    systemPrompt?: string;
    /** 切换 Agent 编码（下一条消息生效） */
    agentCode?: string;
    /** 类似问题推荐开关（关闭后回复完成不推送 suggestions 事件） */
    suggestionsEnabled?: boolean;
}
/** 会话视图对象 */
interface ConversationVO {
    id: number;
    title: string;
    /** 标题来源：auto-自动生成，manual-手动修改 */
    titleSource?: string;
    model?: string;
    /** 会话使用的 Agent 编码 */
    agentCode?: string;
    /** 会话锚定的 Agent 已发布版本号 */
    agentVersion?: number;
    modelConfig?: ModelConfig;
    systemPrompt?: string;
    /** 类似问题推荐开关（0-关，1-开） */
    suggestionsEnabled?: number;
    apiKeyId?: number;
    status: ConversationStatus;
    messageCount: number;
    /** 是否置顶（0/1） */
    pinned: number;
    /** 未读消息数 */
    unreadCount?: number;
    /** 最后已读消息 ID */
    lastReadMessageId?: number;
    /** 当前激活分支末端消息 ID */
    currentBranchMessageId?: number | null;
    /** 会话摘要（自动压缩生成） */
    summary?: string;
    lastMessageAt?: string;
    /** 会话所属用户 ID（管理端审计视角展示） */
    userId?: number;
    /** 会话用户名（管理端审计视角展示） */
    userName?: string;
    /** 累计消耗 Token 数（input + output，管理端审计视角展示，无计费记录为 0） */
    tokenConsumed?: number;
    /** 累计消耗积分数（管理端审计视角展示，无计费记录为 0） */
    creditsConsumed?: number;
    /** 会话异常类型：failed-存在失败消息，quota-配额不足中断，canceled-存在已取消消息 */
    anomalyType?: string;
    /** 会话异常展示标签（中文，前端无需硬编码映射） */
    anomalyLabel?: string;
    /** 搜索命中消息内容时的命中消息 ID（标题命中时不返回） */
    matchedMessageId?: number;
    createTime: string;
    updateTime?: string;
}
/** 会话消息列表查询参数（游标分页，向上增量加载更早历史） */
interface MessageListQuery {
    /** 游标：仅返回 id < before 的消息（>=1） */
    before?: number;
    /** 每页条数（默认 50，1..100） */
    limit?: number;
    /** 管理端审计视角：admin 读取任意用户会话的消息（需 ai:conversation:audit），省略为本人 */
    view?: "admin";
}
/** 编辑用户消息表单 */
interface EditMessageForm {
    content: string;
}
/** 长期记忆视图对象 */
interface MemoryVO {
    id: number;
    userId: number;
    memoryType: MemoryType;
    content: string;
    metadata?: unknown;
    importance: number;
    accessCount: number;
    lastAccessedAt?: string;
    source: MemorySource;
    /** 状态（1-启用；0-禁用） */
    status: number;
    /** 是否归档 */
    archived: number;
    createTime: string;
    updateTime?: string;
}
/** 创建记忆表单 */
interface MemoryCreateForm {
    memoryType: MemoryType;
    content: string;
    metadata?: Record<string, unknown>;
    /** 重要性评分（0-100） */
    importance?: number;
    source?: MemorySource;
}
/** 更新记忆表单 */
interface MemoryUpdateForm {
    content?: string;
    /** 重要性评分（0-100） */
    importance?: number;
    /** 状态（1-启用；0-禁用） */
    status?: 0 | 1;
}
/** 记忆分页/清空查询参数 */
interface MemoryQuery extends PageQuery {
    memoryType?: MemoryType;
    source?: MemorySource;
    /** 清空/恢复的时间范围起（按创建时间） */
    start?: string;
    /** 清空/恢复的时间范围止（按创建时间） */
    end?: string;
}
/** 反馈表单 */
interface FeedbackForm {
    rating: FeedbackRating;
    /** 预设标签：点赞 accurate/detailed/concise/creative；点踩 incorrect/irrelevant/incomplete/too_long/bad_citation/harmful（点踩必选其一） */
    tags?: string[];
    /** 改进建议（可选，点踩不强制填写） */
    comment?: string;
}
/** OpenAI 兼容消息内容块 */
type OpenAIContentPart = {
    type: "text";
    text: string;
} | {
    type: "image_url";
    image_url: {
        url: string;
        detail?: "auto" | "low" | "high";
    };
};
/** OpenAI 兼容消息 */
interface OpenAIChatMessage {
    role: "system" | "user" | "assistant" | "tool";
    content: string | OpenAIContentPart[];
    tool_calls?: Array<{
        id: string;
        type: "function";
        function: {
            name: string;
            arguments: string;
        };
    }>;
    tool_call_id?: string;
    name?: string;
}
/** OpenAI 兼容工具定义 */
interface OpenAITool {
    type: "function";
    function: {
        name: string;
        description?: string;
        parameters: Record<string, unknown>;
    };
}
/** OpenAI 兼容对话补全请求 */
interface OpenAICompletionForm {
    model: string;
    messages: OpenAIChatMessage[];
    stream?: boolean;
    temperature?: number;
    top_p?: number;
    n?: number;
    stop?: string | string[];
    max_tokens?: number;
    presence_penalty?: number;
    frequency_penalty?: number;
    tools?: OpenAITool[];
    tool_choice?: "auto" | "none" | {
        type: "function";
        function: {
            name: string;
        };
    };
    conversation_id?: string;
}
/** Claude 兼容消息内容块 */
type ClaudeContentBlock = {
    type: "text";
    text: string;
} | {
    type: "image";
    source: {
        type: "base64";
        media_type: "image/jpeg" | "image/png" | "image/gif" | "image/webp";
        data: string;
    };
};
/** Claude 兼容消息 */
interface ClaudeMessage {
    role: "user" | "assistant";
    content: string | ClaudeContentBlock[];
}
/** Claude 兼容消息对话请求 */
interface ClaudeMessageForm {
    model: string;
    messages: ClaudeMessage[];
    system?: string;
    stream?: boolean;
    /** Claude 规范要求 max_tokens 必填 */
    max_tokens: number;
    temperature?: number;
    top_p?: number;
    stop_sequences?: string[];
    conversation_id?: string;
}
/** 兼容调用审计查询参数（需 ai:conversation:audit） */
interface CompatCallQuery extends PageQuery {
    /** 按 API Key ID 筛选 */
    keyId?: number;
    /** 按模型筛选 */
    model?: string;
    /** 开始时间 */
    startTime?: string;
    /** 结束时间 */
    endTime?: string;
}

/** SSE 事件回调集合（回调名与线上事件名一一对应） */
interface MessageStreamHandlers {
    /** message.start：本轮开始，携带用户消息与助手消息（均已落库） */
    onStart?: (data: MessageStartEvent) => void;
    /** block.start：块开始（text/thinking/tool_use，同一消息内按 seq 排序） */
    onBlockStart?: (data: BlockStartEvent) => void;
    /** block.delta：块增量，调用方按 blockId 自行累加文本 */
    onBlockDelta?: (data: BlockDeltaEvent) => void;
    /** block.stop：块结束，携带落库后的完整块（工具结果、耗时已就位） */
    onBlockStop?: (data: BlockStopEvent) => void;
    /** plan.update：计划全量推送（含修订记录） */
    onPlanUpdate?: (data: PlanUpdateEvent) => void;
    /** interrupt：推理中断（confirm/quota/async_wait/plan_approve），可查可续 */
    onInterrupt?: (data: InterruptEvent) => void;
    /** usage：本轮用量（可多次推送，最后一次为终值） */
    onUsage?: (data: UsageEvent) => void;
    /** suggestions：回复完成后的追问建议 */
    onSuggestions?: (data: SuggestionsEvent) => void;
    /** ping：心跳保活 */
    onPing?: () => void;
    /** error：业务错误事件（模型超载/内容过滤等），≠ 本轮终态，终态由 message.end 表达 */
    onError?: (data: ErrorEvent) => void;
    /** message.end：本轮终态（completed/failed/canceled/awaiting_input），每轮最多一次 */
    onEnd?: (data: MessageEndEvent) => void;
    /**
     * 每个 SSE 事件携带的递增 ID（后端 `id:` 帧）。
     *
     * 调用方需自行记录最后一次收到的 ID 并传给 `reconnectStream` 的 lastEventId，
     * 否则重连时服务端从 0 重放整条流。每个事件都会触发，早于同类事件回调。
     */
    onEventId?: (id: string) => void;
    /** 网络层错误（连接失败/断开/HTTP 非 2xx），流已中断 */
    onNetworkError?: (error: Error) => void;
    /** 流式正常结束 */
    onClose?: () => void;
}
/**
 * AI 对话 API
 *
 * 内部 API（`/api/v1/ai`），含会话管理、SSE 流式消息、推理中断恢复、
 * 上下文产物与记忆、模型管理、消息反馈。
 *
 * OpenAI / Claude 兼容 API 仅供第三方接入，本系统前端使用内部 API。
 */
declare class AiConversationAPI {
    /** 创建对话会话 */
    static createConversation(data?: ConversationCreateForm): Promise<ConversationVO>;
    /** 会话列表（分页，支持搜索/状态筛选） */
    static getConversations(query?: ConversationQuery): Promise<PageResult<ConversationVO[]>>;
    /**
     * 会话详情（含模型配置、消息数等）
     *
     * query.view=admin 为管理端审计视角，读取任意用户会话并带审计字段（需
     * `ai:conversation:audit`），省略为当前用户。
     */
    static getConversation(id: number, query?: {
        view?: "admin";
    }): Promise<ConversationVO>;
    /** 部分更新会话（标题/置顶/状态/模型配置/Agent） */
    static updateConversation(id: number, data: ConversationUpdateForm): Promise<ConversationVO>;
    /** 删除会话（软删除，进回收站） */
    static deleteConversation(id: number): Promise<any>;
    /** 恢复软删会话 */
    static restoreConversation(id: number): Promise<ConversationVO>;
    /**
     * 批量操作会话（归档/恢复/删除）。
     *
     * action=delete 时需 `confirm=true` 二次确认，删除后进回收站。
     */
    static batchConversations(data: {
        action: "archive" | "restore" | "delete";
        ids: number[];
        confirm?: boolean;
    }): Promise<number>;
    /** 回收站会话列表（分页，含已删除会话） */
    static getTrashConversations(query?: ConversationQuery): Promise<PageResult<ConversationVO[]>>;
    /** 导出会话记录（format=markdown|json，默认 markdown；推理过程默认不导出），返回 Blob 下载 */
    static exportConversation(id: number, format?: "json" | "markdown"): Promise<Blob>;
    /** 置顶会话 */
    static pinConversation(id: number): Promise<ConversationVO>;
    /** 取消置顶 */
    static unpinConversation(id: number): Promise<ConversationVO>;
    /** 标记会话已读 */
    static markConversationRead(id: number): Promise<ConversationVO>;
    /**
     * 发送消息（SSE 流式输出）。
     *
     * - 自动携带 `Idempotency-Key`（UUID）防重复发送
     * - 返回 AbortController，调用 `.abort()` 中断流式（等效于 stop 接口）
     *
     * @param conversationId 会话 ID
     * @param data 消息表单（content/model）
     * @param handlers SSE 事件回调
     * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
     * @returns AbortController（用于中断流式）
     */
    static sendMessage(conversationId: number, data: MessageSend, handlers: MessageStreamHandlers, options?: SSEStreamOptions): AbortController;
    /**
     * 恢复中断的推理（SSE 续流）。
     *
     * 请求体即契约 `MessageResume`（confirm/params/planEdit 全 camelCase），原样上行。
     *
     * @param messageId 中断的消息 ID
     * @param data 恢复表单
     * @param handlers SSE 事件回调（同 sendMessage）
     * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
     * @returns AbortController
     */
    static resumeMessage(messageId: number, data: MessageResume, handlers: MessageStreamHandlers, options?: SSEStreamOptions): AbortController;
    /**
     * SSE 断线重连。
     *
     * 携带 `Last-Event-ID` 请求头从断点恢复，重放已缓存但未送达的事件。
     *
     * @param conversationId 会话 ID
     * @param streamSessionId 流式会话 ID
     * @param lastEventId 最后收到的事件 ID
     * @param handlers SSE 事件回调（同 sendMessage）
     * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
     * @returns 本次重连连接的 AbortController（调用方需替换持有的旧连接引用）
     */
    static reconnectStream(conversationId: number, streamSessionId: string, lastEventId: string, handlers: MessageStreamHandlers, options?: SSEStreamOptions): AbortController;
    /**
     * 会话消息列表（游标分页，按 id 倒序返回）。
     *
     * 向上增量加载更早历史：以本页最小 id 作为下一次的 `before`。
     * 返回即契约 `MessageList`，历史消息是完整 `Message`（含 blocks/plan/pendingInterrupt/usage）。
     */
    static getMessages(conversationId: number, query?: MessageListQuery): Promise<MessageList>;
    /** 消息详情（完整 Message，含块、计划、待处理中断与用量） */
    static getMessageDetail(messageId: number, query?: {
        view?: "admin";
    }): Promise<Message>;
    /**
     * 查询消息当前待处理的中断。
     *
     * 进入会话时补查（SSE 中断事件只在推流当下出现）；无待处理中断返回 null，
     * 超出 `expiresAt` 的中断 `actionable=false`，不可再 resume。
     */
    static getMessageInterrupt(messageId: number): Promise<Interrupt | null>;
    /** 某消息的分支列表（全部兄弟消息，后端按时间倒序） */
    static getBranches(conversationId: number, messageId: number): Promise<Message[]>;
    /** 切换当前激活分支（更新会话 currentBranchMessageId，返回更新后的会话） */
    static switchBranch(conversationId: number, messageId: number): Promise<ConversationVO>;
    /**
     * 重新生成回复（创建分支消息，SSE 流式）。
     *
     * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
     * @returns AbortController
     */
    static regenerate(messageId: number, handlers: MessageStreamHandlers, options?: SSEStreamOptions): AbortController;
    /**
     * 编辑用户消息并重新触发回复（SSE 流式）。
     *
     * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
     * @returns AbortController
     */
    static editMessage(messageId: number, data: EditMessageForm, handlers: MessageStreamHandlers, options?: SSEStreamOptions): AbortController;
    /** 删除助手回复消息（软删除） */
    static deleteMessage(messageId: number): Promise<any>;
    /** 停止流式输出 / 取消当前推理（返回终态 Message） */
    static stopMessage(messageId: number): Promise<Message>;
    /** 会话中间产物列表（分页） */
    static getArtifacts(conversationId: number, query?: {
        pageNum?: number;
        pageSize?: number;
    }): Promise<PageResult<Artifact[]>>;
    /** 消息关联产物列表 */
    static getMessageArtifacts(messageId: number): Promise<Artifact[]>;
    /** 按业务引用反查产物列表 */
    static getArtifactsByRef(refType: string, refId: number): Promise<Artifact[]>;
    /** 中间产物详情（含运行时图片 URL 等元数据） */
    static getArtifactDetail(id: number): Promise<Record<string, unknown>>;
    /** 当前用户长期记忆列表（分页） */
    static getMemories(query?: MemoryQuery): Promise<PageResult<MemoryVO[]>>;
    /** 归档记忆分页列表 */
    static getArchivedMemories(query?: MemoryQuery): Promise<PageResult<MemoryVO[]>>;
    /** 创建记忆 */
    static createMemory(data: MemoryCreateForm): Promise<MemoryVO>;
    /** 更新记忆 */
    static updateMemory(id: number, data: MemoryUpdateForm): Promise<MemoryVO>;
    /** 删除单条记忆（软删除，不再注入对话） */
    static deleteMemory(id: number): Promise<any>;
    /** 取消归档记忆（`archived` 置 0 并重置衰减计时器，恢复对话注入；未归档 A0502） */
    static unarchiveMemory(id: number): Promise<MemoryVO>;
    /** 关键词搜索记忆 */
    static searchMemories(keyword: string, limit?: number): Promise<MemoryVO[]>;
    /** 批量清空记忆（confirm 二次确认；30 天内可恢复） */
    static clearMemories(data?: {
        memoryType?: string;
        start?: string;
        end?: string;
    }, confirm?: boolean): Promise<number>;
    /** 恢复软删记忆 */
    static restoreMemories(data?: {
        memoryType?: string;
        start?: string;
        end?: string;
    }, confirm?: boolean): Promise<number>;
    /** 导出全部记忆（JSON/Markdown），返回 Blob 下载 */
    static exportMemories(fmt?: "json" | "markdown"): Promise<Blob>;
    /** 兼容调用审计查询（当前登录用户，create_time 倒序分页） */
    static getCompatCalls(query?: CompatCallQuery): Promise<PageResult<Record<string, unknown>[]>>;
    /**
     * 会话内当前用户的全部反馈（批量）。
     *
     * 返回契约 `Feedback` 数组；会话内无反馈时为空数组（不是 undefined/null），
     * 供进入会话时一次性还原各消息的点赞/点踩状态，避免逐条查询。
     */
    static getConversationFeedback(conversationId: number): Promise<Feedback[]>;
    /** 提交/更新反馈（点赞/点踩） */
    static submitFeedback(messageId: number, data: FeedbackForm): Promise<Feedback>;
    /** 查询消息反馈状态 */
    static getFeedback(messageId: number): Promise<Feedback | undefined>;
    /** 撤销反馈 */
    static deleteFeedback(messageId: number): Promise<any>;
    /**
     * OpenAI 兼容对话补全。
     *
     * 认证：`Authorization: Bearer dhak_xxx`（API Key），经 `apiKey` 参数传入；
     * 未传时走会话凭证。
     *
     * @param data 对话补全请求
     * @param apiKey 可选，API Key（Bearer 认证）
     * @returns 非流式返回 OpenAI 格式 JSON；流式返回可读流（需自行解析 OpenAI SSE 格式）
     */
    static openaiCompletion(data: OpenAICompletionForm, apiKey?: string): Promise<unknown>;
    /** OpenAI 格式模型列表 */
    static openaiModels(apiKey?: string): Promise<unknown>;
    /**
     * Claude 兼容消息对话。
     *
     * 认证：`x-api-key: dhak_xxx` + `anthropic-version`，经 `apiKey` 参数传入；
     * 未传时走会话凭证。
     *
     * @param data 消息对话请求
     * @param apiKey 可选，API Key（x-api-key 认证）
     * @returns 非流式返回 Claude 格式 JSON；流式返回可读流
     */
    static claudeMessage(data: ClaudeMessageForm, apiKey?: string): Promise<unknown>;
}

/** 评测门禁状态 */
type AiEvalGateStatus = "passed" | "failed" | "none";
/** 评测执行状态：2-通过，3-失败 */
type AiEvalRunStatus = 2 | 3;
/** 评测触发方式 */
type AiEvalTriggerType = "manual" | "publish";
/** 人工复核状态：1-待复核，2-已复核 */
type AiEvalReviewStatus = 1 | 2;
/** 判分一致性状态 */
type AiEvalConsistencyState = "normal" | "drifted" | "insufficient_data";
/** 各 Agent 评测总览项 */
interface AiEvalAgentOverviewItem {
    agentId: number;
    agentCode: string;
    agentName: string;
    /** 最近一次已完成评测记录 ID（未评测为 undefined） */
    runId?: number;
    runTime?: string;
    triggerType?: AiEvalTriggerType;
    gateStatus: AiEvalGateStatus;
    /** 四维总分（均值，0-100） */
    totalScore?: number;
    /** 四维得分（键为 snake_case 指标名，后端 dict 不做 camelCase 转换） */
    dimensions?: Record<string, number>;
    /** 相对上次评测是否退化（超过 ai_eval.regression_threshold） */
    degraded: boolean;
    /** 最近评测是否存在高风险样本失败 */
    highRiskFailed: boolean;
}
/** 评测历史趋势项 */
interface AiEvalTrendItem {
    runId: number;
    agentId: number;
    agentName: string;
    triggerType: AiEvalTriggerType;
    status: AiEvalRunStatus;
    totalScore?: number;
    dimensions?: Record<string, number>;
    createTime?: string;
}
/** 评测历史趋势查询参数 */
interface AiEvalTrendsQuery {
    agentId?: number;
    startTime?: string;
    endTime?: string;
    /** 返回条数，1-500，默认 100 */
    limit?: number;
}
/** 单次评测的得分快照 */
interface AiEvalRunScoreSnapshot {
    runId: number;
    totalScore?: number;
    dimensions?: Record<string, number>;
    sampleCount: number;
    /** 样本通过率（0-1） */
    passRate?: number;
    createTime?: string;
}
/** 样本级差异项 */
interface AiEvalSampleDiffItem {
    sampleId: number;
    taskGoal: string;
    currentPassed?: boolean;
    basePassed?: boolean;
    currentScore?: number;
    baseScore?: number;
    /** 总分变化（本次-基准） */
    scoreDelta?: number;
}
/** 样本级差异 */
interface AiEvalSampleDiff {
    /** 仅本次评测包含的样本 */
    added: AiEvalSampleDiffItem[];
    /** 仅基准评测包含的样本 */
    removed: AiEvalSampleDiffItem[];
    /** 两次均包含但得分/通过状态有差异的样本 */
    changed: AiEvalSampleDiffItem[];
    unchangedCount: number;
}
/** 两次评测 run 对比结果 */
interface AiEvalRunCompareResult {
    runId: number;
    baseRunId: number;
    agentId: number;
    current: AiEvalRunScoreSnapshot;
    base: AiEvalRunScoreSnapshot;
    /** 四维得分差（本次-基准），键为 snake_case 指标名 */
    dimensionDiff: Record<string, number>;
    sampleDiff: AiEvalSampleDiff;
}
/** 人工复核统计 */
interface AiEvalReviewStats {
    total: number;
    pending: number;
    reviewed: number;
    agreeCount: number;
    disagreeCount: number;
    /** 判分一致率（百分比 0-100，已复核口径） */
    agreementRate: number;
}
/** 判分模型状态（一致性/漂移/门禁暂停提示） */
interface AiEvalJudgeStatus {
    consistencyState: AiEvalConsistencyState;
    /** 漂移门禁暂停提示（一致率低于阈值时为 true，提示暂停依赖判分的门禁判定） */
    driftPaused: boolean;
    /** 一致性阈值（百分比，sys_dict ai_eval） */
    consistencyThreshold: number;
    reviewStats: AiEvalReviewStats;
}
/** 人工复核项 */
interface AiEvalReviewItem {
    id: number;
    runId: number;
    sampleId: number;
    agentId: number;
    agentName?: string;
    /** 判分模型判定（true-通过，false-失败） */
    judgePassed: boolean;
    riskLevel: string;
    status: AiEvalReviewStatus;
    /** 人工判定（true-与判分一致，false-不一致，未复核为 undefined） */
    agree?: boolean;
    remark?: string;
    createTime?: string;
}
/** 人工复核队列 */
interface AiEvalReviewQueueResult {
    /** 复核项列表（待复核优先） */
    items: AiEvalReviewItem[];
    pending: number;
    reviewed: number;
}
/** 人工复核队列查询参数 */
interface AiEvalReviewsQuery {
    status?: AiEvalReviewStatus;
}
/** 人工复核回填表单 */
interface AiEvalReviewSubmitForm {
    /** 人工判定（true-与判分一致，false-不一致） */
    agree: boolean;
    remark?: string;
}
/**
 * 人工复核回填结果。
 *
 * 后端 `POST /reviews/{id}` 声明为 `Result[dict]`，不经 OrmResult 的 camelCase
 * 别名转换，字段按服务层写入的 snake_case 原样返回（id 为唯一非下划线字段）。
 */
interface AiEvalReviewSubmitResult {
    id: number;
    run_id: number;
    sample_id: number;
    agent_id: number;
    judge_passed: boolean;
    risk_level: string;
    status: AiEvalReviewStatus;
    agree: boolean;
    remark?: string;
}
/**
 * 复核项详情（GET /eval-center/runs/{runId}/samples/{sampleId}）：
 * 样本定义（任务目标/允许输入/可用工具/期望过程/期望结果/禁止行为）+ 本次执行快照
 * （实际输出/执行异常/四维得分/各维度说明）+ 判分结论与风险等级，
 * 供复核人据实判定，避免仅凭样本 ID 与判分结果盲判。
 *
 * 样本随数据集被删除时定义字段为 null；执行快照取自 run.results，仍可复核。
 */
interface AiEvalReviewDetail {
    runId: number;
    agentId: number;
    agentName?: string | null;
    sampleId: number;
    taskGoal: string;
    allowedInput?: string | null;
    expectedResult?: string | null;
    expectedProcess?: string | null;
    forbiddenBehavior?: string | null;
    tools?: EvalToolCall[] | null;
    riskLevel: string;
    judgePassed: boolean;
    /** 本次评测的智能体实际输出 */
    actualOutput?: string | null;
    /** 样本执行异常信息 */
    error?: string | null;
    /** 四维得分（键为 snake_case 指标名，无判分结果时为空） */
    scores: Record<string, number>;
    /** 判分模型给出的各维度说明（键为 snake_case 指标名） */
    notes?: Record<string, string> | null;
}

/**
 * AI 评测中心 API
 *
 * 内部 API（`/api/v1/ai/eval-center`），跨 Agent 聚合视角：各 Agent 最近得分与
 * 门禁状态、历史趋势、两次 run 对比、判分模型状态、人工复核队列与回填。
 *
 * 全部端点需 `ai:agent:manage` 权限，由后端拦截。
 * 单 Agent 的评测集/样本/执行记录见 `AiAgentAPI`，评测触发与发布门禁同在智能体管理。
 */
declare class AiEvalAPI {
    /** 评测总览（各 Agent 最近得分/门禁状态/退化标识） */
    static getOverview(): Promise<AiEvalAgentOverviewItem[]>;
    /** 评测历史趋势（按 Agent/时间范围过滤） */
    static getTrends(query?: AiEvalTrendsQuery): Promise<AiEvalTrendItem[]>;
    /** 两次评测 run 得分对比（四维差异 + 样本级差异） */
    static compareRuns(runId: number, baseRunId: number): Promise<AiEvalRunCompareResult>;
    /** 判分模型状态（一致性/漂移/门禁暂停提示） */
    static getJudgeStatus(): Promise<AiEvalJudgeStatus>;
    /** 人工复核队列（失败样本全量 + 通过样本按比例抽样） */
    static getReviews(query?: AiEvalReviewsQuery): Promise<AiEvalReviewQueueResult>;
    /** 复核项详情（样本定义 + 实际输出 + 四维得分，供人工据实判定） */
    static getReviewDetail(runId: number, sampleId: number): Promise<AiEvalReviewDetail>;
    /** 复核结果回填（判定一致/不一致 + 备注） */
    static submitReview(id: number, data: AiEvalReviewSubmitForm): Promise<AiEvalReviewSubmitResult>;
}

/**
 * 图像任务状态（整数）
 * - 1: PROCESSING 处理中
 * - 2: COMPLETED 已完成
 * - 3: FAILED 失败
 * - 4: CANCELED 已取消
 */
type ImageTaskStatus = 1 | 2 | 3 | 4;
/** 图像编辑提交请求（fileId / imageUrl 至少提供一个） */
interface ImageEditForm {
    /** 图像模型标识（统一模型规范 slug）必填；后端仅在请求缺省 model 时回落平台默认模型 */
    model: string;
    fileId?: number;
    imageUrl?: string;
    params?: string;
    /** 推荐来源：推荐记录ID（推荐管理模块返回的 recommendationId，用于追踪推荐采纳率） */
    recommendedBy?: number;
}
/**
 * 图像任务响应
 * - POST 提交返回：taskId + status（processing，或缓存命中时 completed）、estimatedCredits
 * - GET 轮询：按 status 返回不同字段
 *   - processing: 仅 taskId + status
 *   - completed: resultUrl、resultMd5、originMd5、resultThumbnailUrl、time
 *   - failed: errorMessage、time
 *   - canceled: 仅 taskId + status
 */
interface ImageTaskResponse {
    taskId?: number;
    status: ImageTaskStatus;
    /** 预估消耗积分（提交时返回） */
    estimatedCredits?: number;
    resultUrl?: string;
    /** 结果图内容 MD5（completed 时返回） */
    resultMd5?: string;
    /** 原图内容 MD5（completed 时返回） */
    originMd5?: string;
    resultThumbnailUrl?: string;
    /** 推理时间（秒） */
    time?: number;
    errorMessage?: string;
}
/** 图像任务历史项 */
interface ImageTaskVO {
    id: number;
    /** 图像模型标识（统一模型规范 slug） */
    model: string;
    /** 原图内容 MD5 */
    originMd5?: string;
    originUrl?: string;
    /** 结果图内容 MD5 */
    predMd5?: string;
    predUrl?: string;
    status?: ImageTaskStatus;
    errorMessage?: string;
    /** 推理时间（秒） */
    time?: number;
    createTime?: string;
}
/** 图像任务历史查询 */
interface ImageTaskQuery extends PageQuery {
    /** 按图像模型标识筛选 */
    model?: string;
}
/** 轮询选项 */
interface PollOptions {
    /** 轮询间隔，默认 2000ms */
    intervalMs?: number;
    /** 最大等待时间，默认 120000ms（2分钟） */
    timeoutMs?: number;
    /** 状态更新回调：提交后与每次轮询后各触发一次；taskId 供调用方取消任务使用 */
    onPoll?: (status: ImageTaskStatus, taskId?: number) => void;
}

declare class AiImageAPI {
    /** 提交图像编辑任务（去雾等），返回 taskId + status */
    static submitImageTask(data: ImageEditForm): Promise<ImageTaskResponse>;
    /** 查询图像任务状态（仅任务归属用户可访问） */
    static getImageTask(taskId: number): Promise<ImageTaskResponse>;
    /** 取消图像任务（幂等，对终态任务直接返回当前状态） */
    static cancelImageTask(taskId: number): Promise<ImageTaskResponse>;
    /** 图像任务历史分页列表 */
    static listImageTasks(query?: ImageTaskQuery): Promise<PageResult<ImageTaskVO[]>>;
    /**
     * 提交图像任务并等待结果（封装 POST + 轮询 GET）
     *
     * - POST 立即返回，若 status=2（COMPLETED，缓存命中）直接返回
     * - status=1（PROCESSING）时按 intervalMs 轮询 GET，直到 COMPLETED/FAILED/CANCELED 或超时
     *
     * 默认：间隔 2s，超时 120s
     */
    static submitAndWait(data: ImageEditForm, options?: PollOptions): Promise<ImageTaskResponse>;
    /** 轮询图像任务直到终态（COMPLETED=2 / FAILED=3 / CANCELED=4）或超时 */
    private static pollImageTask;
}

/** 知识库可见性 */
type KnowledgeBaseVisibility = "public" | "private";
/** 知识库状态：1-启用，2-处理中，0-禁用 */
type KnowledgeBaseStatus = 0 | 1 | 2;
/** 文档处理状态 */
type DocumentProcessingStatus = "pending" | "processing" | "completed" | "failed";
/** 文档来源 */
type DocumentSource = "upload" | "url" | "manual" | "algorithm_sync" | "experience";
/** 分块策略 */
type ChunkingStrategy = "fixed" | "semantic" | "recursive" | "qa" | "table";
/** 检索策略 */
type SearchStrategy = "vector" | "keyword" | "hybrid";
/** 知识库创建表单（扁平字段，与后端 KnowledgeBaseCreateForm 对齐） */
interface KnowledgeBaseCreateForm {
    /** 知识库名称 */
    name: string;
    /** 知识库描述 */
    description?: string;
    /** 公开/私有 */
    visibility: KnowledgeBaseVisibility;
    /** Embedding 模型标识（text-embedding-3-small / bge-m3 等；供应商由后端按模型注册表推导） */
    embeddingModel: string;
    /** 分块策略 */
    chunkingStrategy: ChunkingStrategy;
    /** 分块大小（token） */
    chunkSize?: number;
    /** 分块重叠（token） */
    chunkOverlap?: number;
    /** 检索策略 */
    searchStrategy?: SearchStrategy;
    /** 混合检索向量权重（0-1，仅 hybrid 生效） */
    hybridWeight?: number;
    /** 检索 Top-K */
    topK?: number;
    /** 相似度阈值 */
    scoreThreshold?: number;
    /** 是否启用 Rerank 重排序 */
    enableRerank?: boolean;
    /** 重排序模型标识 */
    rerankModel?: string;
}
/** 知识库更新表单（仅可编辑项：名称/描述/检索策略，分块策略和 embedding 模型创建后不可修改） */
interface KnowledgeBaseUpdateForm {
    name?: string;
    description?: string;
    searchStrategy?: SearchStrategy;
    hybridWeight?: number;
    topK?: number;
    scoreThreshold?: number;
    enableRerank?: boolean;
    rerankModel?: string;
}
/** 知识库视图对象（后端 KnowledgeBaseVO 扁平 camelCase 输出） */
interface KnowledgeBaseVO {
    id: number;
    name: string;
    description?: string;
    visibility: KnowledgeBaseVisibility;
    /** 知识库状态 */
    status: KnowledgeBaseStatus;
    embeddingProvider: string;
    embeddingModel: string;
    chunkingStrategy: ChunkingStrategy;
    chunkSize: number;
    chunkOverlap: number;
    searchStrategy: SearchStrategy;
    hybridWeight: number;
    topK: number;
    scoreThreshold: number;
    /** 是否启用 Rerank（0/1） */
    enableRerank: number;
    rerankModel?: string;
    /** 文档数（冗余统计） */
    documentCount: number;
    /** 分块总数（冗余统计） */
    chunkCount: number;
    /** 编码 Token 总数（冗余统计） */
    totalTokens: number;
    createBy?: number;
    createTime?: string;
    updateTime?: string;
}
/** 知识库列表查询参数 */
interface KnowledgeBaseQuery extends PageQuery {
    keyword?: string;
    /** 管理端视角：返回全部知识库含私有库（仅 kb:manage 可用，普通用户 403） */
    view?: "admin";
}
/** 知识库索引状态（管理端索引状态区） */
interface IndexStatsVO {
    /** ES 索引大小（字节） */
    indexSize: number;
    /** 索引文档数 */
    indexDocCount: number;
    /** 是否触发索引大小阈值告警（默认 1GB） */
    thresholdWarning: boolean;
}
/** 召回测试集（问题 + 期望命中段落） */
interface TestSetVO {
    id: number;
    knowledgeBaseId: number;
    /** 测试问题 */
    question: string;
    /** 期望命中分块 ID 列表（must_include） */
    expectedChunkIds: number[];
    createTime?: string;
}
/** 召回测试集创建表单 */
interface TestSetCreateForm {
    /** 测试问题 */
    question: string;
    /** 期望命中分块 ID 列表（must_include） */
    expectedChunkIds: number[];
}
/** 召回测试集执行结果（Recall@K 与命中率） */
interface RecallTestResultVO {
    testSetId: number;
    /** Recall@K：期望命中分块出现在 Top-K 结果中的比例（0-1） */
    recallAtK: number;
    /** 命中率（0-1） */
    hitRate: number;
    /** 测试问题总数 */
    totalCases: number;
    /** 命中问题数 */
    hitCases: number;
}
/** 低质量片段（被点踩片段，用于反馈闭环） */
interface LowQualityChunkVO {
    /** 分块 ID */
    chunkId: number;
    /** 分块内容 */
    content: string;
    /** 来源文档 ID */
    documentId: number;
    /** 来源文档标题 */
    documentTitle?: string;
    /** 分块序号 */
    chunkIndex?: number;
    /** 被点踩次数 */
    thumbsDownCount: number;
    /** 分块元数据 */
    metadata?: Record<string, unknown>;
}
/** 低质量片段查询参数（类型筛选 + 分页） */
interface LowQualityChunkQuery extends PageQuery {
    /** 按片段类型筛选 */
    feedbackType?: string;
    /** 关键字搜索 */
    keyword?: string;
}
/** 文档上传表单（基于已上传文件的 fileId 关联） */
interface DocumentUploadForm {
    fileId: number;
    title?: string;
}
/** 批量上传表单（fileIds 列表，与后端 DocumentBatchUploadForm 对齐） */
interface DocumentBatchUploadForm {
    fileIds: number[];
}
/** 导入网页为文档 */
interface DocumentImportUrlForm {
    url: string;
    title?: string;
}
/** 自定义文本创建文档 */
interface DocumentTextForm {
    title: string;
    content: string;
}
/** 文档视图对象 */
interface DocumentVO {
    id: number;
    knowledgeBaseId: number;
    fileId?: number;
    title: string;
    source: DocumentSource;
    /** 解析策略（auto 自动根据文件类型选择） */
    parsingStrategy: string;
    processingStatus: DocumentProcessingStatus;
    /** 解析后的文本内容（文档详情接口返回） */
    content?: string;
    /** 结构化原始内容（含表格/代码块） */
    rawContent?: string;
    chunkCount: number;
    totalTokens: number;
    /** 版本号 */
    version: number;
    /** 处理失败时的错误信息 */
    error?: string;
    createTime: string;
    updateTime?: string;
}
/** 文档列表查询参数 */
interface DocumentQuery extends PageQuery {
    /** 处理状态过滤 */
    processingStatus?: DocumentProcessingStatus;
    /** 关键字搜索 */
    keyword?: string;
}
/** 分块视图对象 */
interface ChunkVO {
    id: number;
    documentId: number;
    /** 分块序号 */
    chunkIndex: number;
    content: string;
    /** 元数据（页码/段落/类型等） */
    metadata?: Record<string, unknown>;
    tokenCount: number;
}
/** 元数据过滤条件 */
interface SearchFilters {
    /** 按文档类型过滤 */
    documentType?: string;
    /** 按标签过滤 */
    tags?: string[];
    /** 按时间范围过滤 */
    dateStart?: string;
    dateEnd?: string;
    /** 关联图像模型标识（统一模型规范 slug） */
    modelId?: string;
}
/** 知识库检索请求 */
interface KnowledgeBaseSearchForm {
    /** 查询文本 */
    query: string;
    /** 指定知识库 ID 列表（为空检索所有可见知识库） */
    knowledgeBaseIds?: number[];
    /** 返回 Top-K 数量 */
    topK?: number;
    /** 元数据过滤 */
    filters?: SearchFilters;
    /** 是否启用 MMR 多样性去重 */
    enableMMR?: boolean;
}
/** 检索结果项 */
interface SearchResultItem {
    /** 分块 ID */
    chunkId: number;
    /** 分块内容 */
    content: string;
    /** 分块元数据 */
    metadata?: Record<string, unknown>;
    /** 匹配分数 */
    score: number;
    /** 来源文档标题 */
    documentTitle: string;
    /** 来源文档 ID */
    documentId: number;
    /** 分块序号 */
    chunkIndex: number;
}
/** 检索结果 */
interface SearchResultVO {
    query: string;
    /** 命中的知识库 ID 列表 */
    knowledgeBaseIds: number[];
    results: SearchResultItem[];
}
/** 检索测试请求（知识库管理页面的调试工具） */
interface RetrieveTestForm {
    query: string;
    topK?: number;
    /** 是否启用 MMR 多样性去重 */
    enableMMR?: boolean;
}

/**
 * AI 知识库 API
 *
 * 知识库 CRUD、文档管理（上传/批量/导入网页/自定义文本）、分块预览、检索。
 */
declare class AiKnowledgeBaseAPI {
    /** 创建知识库 */
    static create(data: KnowledgeBaseCreateForm): Promise<KnowledgeBaseVO>;
    /** 知识库列表（按可见性过滤：私有库仅创建者可见，公共库全员只读） */
    static getList(query?: KnowledgeBaseQuery): Promise<PageResult<KnowledgeBaseVO[]>>;
    /** 知识库详情（含配置、统计信息） */
    static getDetail(id: number): Promise<KnowledgeBaseVO>;
    /** 编辑知识库（名称/描述/检索策略，分块策略和 embedding 模型不可修改） */
    static update(id: number, data: KnowledgeBaseUpdateForm): Promise<KnowledgeBaseVO>;
    /** 删除知识库（软删除，同步删除 ES 索引） */
    static delete(id: number): Promise<any>;
    /** 上传文档（关联已上传文件的 fileId） */
    static uploadDocument(knowledgeBaseId: number, data: DocumentUploadForm): Promise<DocumentVO>;
    /** 批量上传文档（逐条返回成功/失败结果） */
    static batchUploadDocuments(knowledgeBaseId: number, data: DocumentBatchUploadForm): Promise<{
        fileId: number;
        success: boolean;
        id?: number;
        processingStatus?: string;
        code?: string;
        message?: string;
    }[]>;
    /** 导入网页为文档 */
    static importUrlDocument(knowledgeBaseId: number, data: DocumentImportUrlForm): Promise<DocumentVO>;
    /** 自定义文本创建文档 */
    static createTextDocument(knowledgeBaseId: number, data: DocumentTextForm): Promise<DocumentVO>;
    /** 知识库文档列表（含处理状态） */
    static getDocuments(knowledgeBaseId: number, query?: DocumentQuery): Promise<PageResult<DocumentVO[]>>;
    /** 文档详情（含解析后内容） */
    static getDocumentDetail(id: number): Promise<DocumentVO>;
    /** 删除文档及关联分块 */
    static deleteDocument(id: number): Promise<any>;
    /** 重新处理文档（重置状态为 pending，删除旧分块重新走异步流水线） */
    static reprocessDocument(id: number): Promise<DocumentVO>;
    /** 文档分块列表（分页） */
    static getChunks(documentId: number): Promise<PageResult<ChunkVO[]>>;
    /** 文档分块预览（基于 fileId + 分块配置，返回分块效果预览，不向量化不写索引） */
    static previewChunks(data: {
        fileId: number;
        chunkingStrategy: ChunkingStrategy;
        chunkSize?: number;
        chunkOverlap?: number;
    }): Promise<{
        index: number;
        content: string;
        tokenCount: number;
    }[]>;
    /** 知识库检索（支持多知识库、元数据过滤、Rerank） */
    static search(data: KnowledgeBaseSearchForm): Promise<SearchResultVO>;
    /** 检索测试（知识库管理页面的调试工具） */
    static retrieveTest(knowledgeBaseId: number, data: RetrieveTestForm): Promise<SearchResultVO>;
    /** 知识库索引状态（ES 索引大小/文档数/阈值告警） */
    static getIndexStats(knowledgeBaseId: number): Promise<IndexStatsVO>;
    /** 召回测试集分页列表（评估基线随 kb 积累，返回分页 {list,total}） */
    static getTestSets(knowledgeBaseId: number, query?: {
        pageNum?: number;
        pageSize?: number;
    }): Promise<PageResult<TestSetVO[]>>;
    /** 创建召回测试集（问题 + 期望命中段落） */
    static createTestSet(knowledgeBaseId: number, data: TestSetCreateForm): Promise<TestSetVO>;
    /** 执行召回测试集（返回 Recall@K 与命中率） */
    static runTestSet(knowledgeBaseId: number, testSetId: number): Promise<RecallTestResultVO>;
    /** 低质量片段列表（被点踩片段，反馈闭环反哺检索优化） */
    static getLowQualityChunks(knowledgeBaseId: number, query?: LowQualityChunkQuery): Promise<PageResult<LowQualityChunkVO[]>>;
}

/** MCP 传输协议：仅 URL 型协议可注册（stdio 无网络端点，拉取/装载/探测均不支持，已退役） */
type McpProtocolType = "streamable-http" | "sse";
/** Server 健康状态：online-在线 / offline-离线 */
type McpHealthStatus = "online" | "offline";
/** 注册/更新 MCP Server 表单 */
interface McpServerForm {
    /** Server 名称（唯一） */
    name: string;
    description?: string;
    /** 传输协议 */
    protocolType: McpProtocolType;
    /** 端点 URL */
    endpoint?: string;
    /** 鉴权方式（none/api_key/oauth2 等） */
    authType?: string;
}
/** MCP Server 视图对象 */
interface McpServerVO {
    id: number;
    name: string;
    description?: string;
    /** 传输协议：stdio 为历史存量（服务端已不接受注册，仅作不受支持提示） */
    protocolType: McpProtocolType | "stdio";
    endpoint?: string;
    authType?: string;
    /** 状态：1-启用，0-禁用 */
    status: 0 | 1;
    /** 健康状态 */
    health?: McpHealthStatus | null;
    /** 最近一次健康探测时间（手动探测与后台巡检共用） */
    lastCheckTime?: string | null;
    /** 工具数量 */
    toolCount?: number;
    /** 是否已配置凭据（凭据仅写入不回显） */
    credentialConfigured?: boolean;
    createTime?: string;
    updateTime?: string;
}
/** MCP Server 分页查询参数 */
interface McpServerQuery extends PageQuery {
    keyword?: string;
    /** 状态筛选（1-启用，0-禁用） */
    status?: 0 | 1;
}
/** Server 健康探测结果 */
interface McpHealthVO {
    status: McpHealthStatus;
    /** 延迟（毫秒） */
    latencyMs?: number;
}
/** MCP 工具视图对象 */
interface McpToolVO {
    /** 工具名（命名空间内唯一） */
    name: string;
    description?: string;
    /** 参数 schema 概要 */
    inputSchema?: Record<string, unknown>;
}
/** 命名空间视图对象（工具分组） */
interface McpNamespaceVO {
    name: string;
    toolNames: string[];
}
/** 凭据配置表单（加密存储，仅录入/更新，不回显明文） */
interface McpCredentialForm {
    /** API Key 等外部服务凭据 */
    apiKey?: string;
    /** 其他凭据字段 */
    extra?: Record<string, string>;
    /** 清除已配置凭据（轮换/吊销场景，与 apiKey/extra 互斥） */
    clear?: boolean;
}
/** MCP 市场预设目录项 */
interface McpMarketPresetVO {
    /** 预设 ID（市场唯一标识） */
    presetId: string;
    name: string;
    description?: string;
    /** 能力标签 */
    capabilityTags?: string[];
    /** 是否已接入 */
    installed?: boolean;
}
/** 外部 MCP 调用审计记录 */
interface McpCallVO {
    id: number;
    userId?: number;
    serverId: number;
    serverName?: string;
    toolName: string;
    /** 调用结果（success/failure） */
    result?: string;
    latencyMs?: number;
    createTime: string;
}
/** 外部 MCP 调用审计查询参数 */
interface McpCallQuery extends PageQuery {
    serverId?: number;
    toolName?: string;
}
/** 外部 MCP 工具试调用表单 */
interface McpToolTestForm {
    /** 待调用工具名 */
    toolName: string;
    /** 调用参数（JSON 对象） */
    arguments?: Record<string, unknown>;
}
/** 外部 MCP 工具试调用结果 */
interface McpToolTestResult {
    success: boolean;
    /** 工具返回文本 */
    result?: string;
    /** 失败原因 */
    error?: string;
    /** 调用耗时（毫秒） */
    latencyMs?: number;
}

/**
 * MCP Server 管理 API（管理端，需 ai:mcp:manage）。
 *
 * 外部 MCP Server 的通用接入中心：注册表/工具与命名空间/凭据/健康/调用审计 + 市场一键接入。
 */
declare class AiMCPAPI {
    /** MCP Server 列表（分页） */
    static listServers(query?: McpServerQuery): Promise<PageResult<McpServerVO[]>>;
    /** 注册外部 MCP Server（注册后自动拉取工具清单） */
    static createServer(data: McpServerForm): Promise<McpServerVO>;
    /** Server 详情（含工具清单、命名空间） */
    static getServer(id: number): Promise<McpServerVO>;
    /** 更新 Server 配置 */
    static updateServer(id: number, data: McpServerForm): Promise<McpServerVO>;
    /** 删除 Server（软删除；校验是否被 Agent 关联，有则提示先解绑） */
    static deleteServer(id: number): Promise<any>;
    /** 启停 Server（status: 1 启用 / 0 禁用） */
    static switchServerStatus(id: number, status: 0 | 1): Promise<McpServerVO>;
    /** Server 健康探测 */
    static probeHealth(id: number): Promise<McpHealthVO>;
    /** Server 工具清单 */
    static getTools(id: number): Promise<McpToolVO[]>;
    /** 试调用 MCP 工具（管理员验证连通性/参数，不走 LLM） */
    static testTool(id: number, data: McpToolTestForm): Promise<McpToolTestResult>;
    /** 命名空间列表（工具分组） */
    static getNamespaces(id: number): Promise<McpNamespaceVO[]>;
    /** 配置命名空间（工具分组覆盖式更新） */
    static updateNamespaces(id: number, data: McpNamespaceVO[]): Promise<McpNamespaceVO[]>;
    /** 配置外部服务凭据（加密存储，仅录入/更新，不回显明文） */
    static updateCredentials(id: number, data: McpCredentialForm): Promise<any>;
    /** MCP 市场目录（内置常用 Server 预设，含已接入状态） */
    static getMarket(): Promise<McpMarketPresetVO[]>;
    /** 从市场一键接入预设 Server */
    static installPreset(presetId: string): Promise<McpServerVO>;
    /** 外部 MCP 工具调用审计（分页） */
    static listCalls(query?: McpCallQuery): Promise<PageResult<McpCallVO[]>>;
}

/**
 * 模型类型（全模态统一白名单）：
 * chat-对话、embedding-向量、rerank-重排、image_gen-文生图、image_edit-图像编辑（去雾等）、
 * video_gen-视频生成、asr-语音识别、tts-语音合成、music_gen-音乐生成、3d_gen-3D 生成。
 */
type AiModelType = "chat" | "embedding" | "rerank" | "image_gen" | "image_edit" | "video_gen" | "asr" | "tts" | "music_gen" | "3d_gen";
/** 模型速度档位（由供应商健康快照 P95 延迟推导） */
type AiModelSpeedTier = "fast" | "medium" | "slow" | "unknown";
/**
 * 模型创建表单。
 *
 * model_type / dimension 创建后不可改（后端更新接口传这两个字段会拒绝），
 * 因此仅出现在创建表单中。
 */
interface AiModelForm {
    /** 关联供应商 ID */
    providerId: number;
    /** 模型标识（1-64 字符，同一供应商下唯一） */
    modelId: string;
    /** 模型类型（默认 chat） */
    modelType?: AiModelType;
    /**
     * 任务归类标签（如图像模型 ["dehaze"]/["super_resolution"]、asr ["stream"]/["offline"]、
     * embedding ["text"]/["image"]）；按 model_type + task_tags 过滤选择场景
     */
    taskTags?: string[] | null;
    /** embedding 向量维度（model_type=embedding 时必填） */
    dimension?: number;
    /** 显示名称 */
    displayName: string;
    /** 最大上下文 Token 数（默认 4096） */
    maxContextTokens?: number;
    /** 最大输出 Token 数（默认 4096） */
    maxOutputTokens?: number;
    /** 是否支持多模态 */
    supportsMultimodal?: boolean;
    /** 是否支持工具调用 */
    supportsToolCall?: boolean;
    /** 是否支持流式输出（默认 true） */
    supportsStreaming?: boolean;
    /** 是否支持 Prompt 缓存 */
    supportsPromptCache?: boolean;
    /** 是否支持结构化输出 */
    supportsStructuredOutput?: boolean;
    /** 厂商私有请求参数（如 enable_thinking / reasoning_effort） */
    extraRequestParams?: Record<string, unknown> | null;
    /** 降级模型 ID（关联 sys_ai_model.id） */
    fallbackModelId?: number | null;
    /** Prompt 缓存稳定前缀长度 */
    promptCachePrefixLen?: number;
    /** 状态：1-启用，0-禁用 */
    status?: EnabledStatus;
    /** 最低可用 VIP 等级（0-所有用户；1-VIP1 及以上；2-VIP2 及以上） */
    vipLevel?: number;
}
/** 模型更新表单（全部可选，仅传需要变更的字段） */
type AiModelUpdateForm = Partial<Omit<AiModelForm, "modelType" | "dimension">>;
/** 模型分页查询参数 */
interface AiModelQuery extends PageQuery {
    /** 关键字（按显示名称/模型标识模糊搜索） */
    keyword?: string;
    /** 按模型类型筛选 */
    modelType?: AiModelType;
    /** 按任务标签筛选（逗号分隔，OR 语义：task_tags 数组含任一即命中） */
    taskTags?: string | null;
}
/** 模型视图对象 */
interface AiModelVO {
    id: number;
    providerId: number;
    /** 模型业务标识 */
    modelId: string;
    modelType: AiModelType;
    /** 任务归类标签（图/语音/向量模型用于选择场景过滤） */
    taskTags?: string[] | null;
    /** embedding 向量维度 */
    dimension?: number | null;
    displayName: string;
    maxContextTokens: number;
    maxOutputTokens: number;
    /** 能力标识（0/1，后端以整型存储） */
    supportsMultimodal: number;
    supportsToolCall: number;
    supportsStreaming: number;
    supportsPromptCache: number;
    supportsStructuredOutput: number;
    /** 厂商私有请求参数 */
    extraRequestParams?: Record<string, unknown> | null;
    /** 降级模型 ID */
    fallbackModelId?: number | null;
    promptCachePrefixLen: number;
    status: EnabledStatus;
    /** 最低可用 VIP 等级 */
    vipLevel: number;
    /** 速度档位 */
    speedTier?: AiModelSpeedTier | null;
    /** 是否作为其他启用模型的降级目标 */
    isFallbackTarget?: boolean | null;
    /**
     * 是否其模型类型的平台默认模型（后端 `sys_dict: ai_model.default_model[.{modelType}]`）。
     *
     * 仅 `listEnabledModels`（GET /ai/models/enabled）计算并返回：命中平台默认的模型为 true，
     * 其余为 false；管理端分页列表不返回（键缺失）。图像页模型预选＝保留既定的"历史最近使用"
     * 优先，**无历史时以此标记为准**；后端未配置该类型默认时全部为 false（不下选），
     * 不得回落到"启用列表首项"猜值兜底。
     */
    isDefault?: boolean | null;
    /** 最近可用性测试结果：0-未测试，1-可用，2-不可用 */
    lastTestStatus: number;
    /** 最近测试时间 */
    lastTestAt?: string | null;
    /** 最近测试失败原因 */
    lastTestError?: string | null;
    /** 近 24h 真实调用次数（null=未调用） */
    calls24h?: number | null;
    /** 近 24h 成功率（百分比） */
    successRate24h?: number | null;
    /** 最近一次真实调用时间 */
    lastCallAt?: string | null;
    createTime?: string | null;
}
/**
 * 价格档位 token 类型：input-输入、cached-缓存命中、output-输出；
 * unit-非 token 单档（仅 usage_kind='unit' 的价格版本使用，不设峰谷/分段，
 * 与主表 billing_unit 联动，值域对齐后端 token_type 列）
 */
type ModelPriceTokenType = "input" | "cached" | "output" | "unit";
/** 价格时段档位：peak-高峰、idle-闲时 */
type ModelPriceTimeSlot = "peak" | "idle";
/**
 * 计价单位（价格版本维度化，决定 detail 档位结构）：
 * million_tokens-百万 token（chat/embedding/rerank）、image-张（image_gen/image_edit）、
 * second-秒（asr）、ten_thousand_chars-万字符（tts）、frame-帧（video_gen 预留）
 */
type ModelPriceBillingUnit = "million_tokens" | "image" | "second" | "ten_thousand_chars" | "frame";
/** 档位计量口径：token-按 token 三维档位（token_type×time_slot×分段）；unit-非 token 单档 */
type ModelPriceUsageKind = "token" | "unit";
/** 价格档位明细表单 */
interface ModelPriceDetailForm {
    /** 计量口径（默认 token；非 token 模型填 unit，单档不设峰谷与分段） */
    usageKind?: ModelPriceUsageKind;
    tokenType: ModelPriceTokenType;
    timeSlot: ModelPriceTimeSlot;
    /** 上下文分段下界（按 输入+cached 总量匹配） */
    minTokens?: number;
    /** 上下文分段上界（空表示不限） */
    maxTokens?: number | null;
    /** 单价（积分/计价单位），提交数字即可 */
    unitPrice: number;
}
/** 价格版本创建表单（同模型同供应商生成新版本，历史版本保留） */
interface ModelPriceForm {
    /** 模型标识（业务键，含 `/` 的厂商模型名随请求体提交） */
    modelId: string;
    /** 供应商 ID */
    providerId: number;
    /** 计价单位（默认 million_tokens；决定 detail 档位结构） */
    billingUnit?: ModelPriceBillingUnit;
    /** 单价单位（默认 credits_per_million：积分/百万 token） */
    unit?: string;
    /** 生效时间（为空取当前时间） */
    effectiveFrom?: string;
    /** 失效时间（空表示长期有效） */
    effectiveTo?: string | null;
    /** 状态：1-生效，0-停用 */
    status?: EnabledStatus;
    /** 档位明细 */
    details?: ModelPriceDetailForm[];
}
/** 价格版本更新表单（仅主表字段，档位明细不支持局部更新） */
interface ModelPriceUpdateForm {
    unit?: string;
    effectiveFrom?: string;
    effectiveTo?: string | null;
    status?: EnabledStatus;
}
/** 价格档位明细视图对象 */
interface ModelPriceDetailVO {
    id: number;
    /** 关联价格版本 ID */
    priceId: number;
    /** 计量口径（token-三维档位；unit-非 token 单档） */
    usageKind: ModelPriceUsageKind;
    tokenType: ModelPriceTokenType;
    timeSlot: ModelPriceTimeSlot;
    minTokens: number;
    maxTokens?: number | null;
    /** 单价（积分/计价单位）。后端 Decimal 序列化为字符串，计算前需自行转 Number */
    unitPrice: string;
}
/** 价格版本视图对象 */
interface ModelPriceVO {
    id: number;
    modelId: string;
    providerId: number;
    /** 价格版本号（同模型同供应商递增） */
    priceVersion: number;
    /** 计价单位（维度化：百万token/张/秒/万字符/帧） */
    billingUnit: ModelPriceBillingUnit;
    unit: string;
    effectiveFrom: string;
    effectiveTo?: string | null;
    status: EnabledStatus;
    details: ModelPriceDetailVO[];
    createTime?: string | null;
    updateTime?: string | null;
}
/** 价格版本分页查询参数（page/size，与管理端分页的 pageNum/pageSize 不同） */
interface ModelPriceQuery {
    page?: number;
    size?: number;
}
/**
 * 用户偏好默认模型（未设置时 `defaultModel` 键不出现——响应统一剔除 null，
 * 与全局 NON_NULL 序列化口径一致，消费方按缺失/null 等价处理：新建会话回落平台默认模型）
 */
interface AiUserPreference {
    defaultModel?: string | null;
}
/** 用户偏好默认模型表单（defaultModel 为 null 表示清除偏好） */
interface AiUserPreferenceForm {
    defaultModel: string | null;
}

/**
 * AI 模型管理 API
 *
 * 内部 API（`/api/v1/ai/models`），除 `enabled` 列表外均需 `ai:model:manage` 权限
 * （由后端拦截，越权返回 403 A0301）。
 *
 * 模型与供应商是多对一关系，模型以 `model_id` 字符串为业务主键（非自增 id），
 * 删除为逻辑删除且 `model_id` 不可复用。价格按版本管理，新增即生成新版本。
 */
declare class AiModelAPI {
    /** 模型分页列表（管理员，权限 ai:model:manage） */
    static listModels(query?: AiModelQuery): Promise<PageResult<AiModelVO[]>>;
    /** 启用模型列表（按登录用户 VIP 等级过滤，无特殊权限；taskTags 逗号分隔、含任一即命中） */
    static listEnabledModels(modelType?: AiModelType, taskTags?: string | null): Promise<AiModelVO[]>;
    /** 新增模型（管理员，embedding 类型必须传 dimension） */
    static createModel(data: AiModelForm): Promise<AiModelVO>;
    /** 更新模型（管理员，model_id 经 query 参数传递） */
    static updateModel(modelId: string, data: AiModelUpdateForm): Promise<AiModelVO>;
    /** 删除模型（管理员，逻辑删除，model_id 不可复用） */
    static deleteModel(modelId: string): Promise<any>;
    /** 模型可用性测试（管理员）：发最小真实推理请求并落库结果 */
    static testModel(modelId: string): Promise<{
        success: boolean;
        latencyMs: number | null;
        error: string | null;
    }>;
    /** 价格版本分页列表（管理员，model_id 经 query 参数传递） */
    static listPrices(modelId: string, query?: ModelPriceQuery): Promise<PageResult<ModelPriceVO[]>>;
    /** 新增价格版本（管理员，同模型同供应商版本号递增；modelId 随请求体提交） */
    static createPrice(data: ModelPriceForm): Promise<ModelPriceVO>;
    /** 更新价格版本（管理员，仅单价单位/生效时间/状态） */
    static updatePrice(priceId: number, data: ModelPriceUpdateForm): Promise<ModelPriceVO>;
    /** 删除价格版本（管理员，主表与档位明细一并逻辑删除） */
    static deletePrice(priceId: number): Promise<any>;
}
/**
 * 用户偏好默认模型 API
 *
 * 用户级偏好，仅决定新建会话的默认模型；已有会话继续使用自身模型。
 */
declare class AiUserPreferenceAPI {
    /** 查询当前用户偏好（无记录返回 defaultModel: null） */
    static get(): Promise<AiUserPreference>;
    /** 保存偏好（defaultModel 传 null 表示清除，回落平台默认模型） */
    static update(data: AiUserPreferenceForm): Promise<any>;
}

/** 过程链执行状态：1-成功，2-失败，3-中断，4-超时 */
type AiObservabilityStatus = 1 | 2 | 3 | 4;
/** LLM 调用状态：1-成功，2-失败，3-超时 */
type AiObservabilityCallStatus = 1 | 2 | 3;
/** 资源消耗聚合维度 */
type AiObservabilityCostDimension = "model" | "agent" | "user";
/** 性能趋势聚合维度 */
type AiObservabilityTrendDimension = "model" | "agent";
/** 过程链检索参数（导出接口复用同一套筛选条件） */
interface AiObservabilityTraceQuery extends PageQuery {
    conversationId?: number;
    /** 用户 ID 筛选（经会话归属关联） */
    userId?: number;
    status?: AiObservabilityStatus;
    agentCode?: string;
    model?: string;
    /** 失败类型精确筛选 */
    errorType?: string;
    /** 关键词筛选（匹配 trace_id 或会话标题模糊） */
    keyword?: string;
    /** 能力维度筛选（上下文构成含 memory/kb/tools 构成项） */
    capability?: "memory" | "kb" | "tools";
    startTime?: string;
    endTime?: string;
}
/** 过程链列表项 */
interface AiObservabilityTraceItem {
    traceId: string;
    conversationId: number;
    /** 所属会话标题；无标题时字段缺失（后端 NonNullJSONResponse 递归剔除 null） */
    conversationTitle?: string;
    messageId?: number;
    agentCode?: string;
    model?: string;
    status: AiObservabilityStatus;
    errorType?: string;
    /** 过程链类型：conversation 主对话 / summary 摘要压缩 / memory_extraction 记忆提取 / suggestion 建议推荐 / step_summary 步骤摘要 */
    traceType?: string;
    /** 整条回复总耗时（毫秒） */
    durationMs: number;
    firstTokenMs?: number;
    llmCallCount: number;
    totalTokens: number;
    promptTokens: number;
    completionTokens: number;
    cachedTokens: number;
    stepCount: number;
    createTime?: string;
}
/** 上下文构成项（快照内 JSON 键保持后端写入原样，不做 camelCase 转换） */
interface AiObservabilityContextItem {
    type: "system" | "summary" | "history" | "memory" | "retrieval" | "tools" | string;
    tokens: number;
    /** 系统提示正文（仅 type=system 时非空） */
    content?: string;
    count?: number;
    counts?: {
        user?: number;
        assistant?: number;
        tool?: number;
    };
    source?: "raw" | "summarized";
    /** 注入记忆原文清单（仅 type=memory 时非空，键保持后端写入原样） */
    items?: Array<{
        memory_id?: number;
        memory_type?: string;
        source?: string;
        content?: string;
    }>;
}
/** 上下文压缩/截断/推理期事件（summarize/truncate/guardrail/plan/resume） */
interface AiObservabilityContextEvent {
    event: "summarize" | "truncate" | "guardrail" | "plan" | "resume" | string;
    tokens?: number;
    before_tokens?: number;
    after_tokens?: number;
    /** 护栏命中规则（prompt_injection/sensitive_topic/unauthorized_access/pii_mask） */
    rule?: string;
    /** 护栏命中详情 */
    detail?: string;
    /** 计划阶段 */
    phase?: string;
    /** 计划快照摘要 */
    plan_summary?: string;
    /** 中断类型（resume 事件） */
    interrupt_type?: string;
    /** 用户决策摘要（confirm 的 confirmed/modelId、plan_approve 的 planEdit 等） */
    decision?: string;
    /** 原中断链路 trace_id（resume 事件关联） */
    from_trace_id?: string;
}
/** 上下文构成快照：AI 当次回复"看到了什么" */
interface AiObservabilityContextSnapshot {
    items?: AiObservabilityContextItem[];
    events?: AiObservabilityContextEvent[];
}
/** 每次 LLM 调用的输入构成快照 */
interface AiObservabilityInputSnapshot {
    messages: {
        counts: {
            user?: number;
            assistant?: number;
            tool?: number;
            system?: number;
        };
        tokens: number;
        /** 本轮实际发给模型的每条消息原文（键保持后端写入原样 snake_case） */
        items?: Array<{
            role?: string;
            content?: string;
        }>;
    };
    system_tokens?: number;
    /** 该轮调用的 system 提示正文（JSON 键保持后端写入原样 snake_case） */
    system_content?: string;
    tool_count?: number;
    /** 工具定义清单（含 MCP/业务工具，键保持后端写入原样 snake_case） */
    tools?: Array<{
        name?: string;
        description?: string;
    }>;
    user_id?: number;
}
/** 每次 LLM 调用的输出摘要（正文截断，不含完整输出） */
interface AiObservabilityOutputSnapshot {
    text: string;
    tool_calls?: Array<{
        name: string;
        arguments: string;
    }> | null;
}
/** 工具调用信息 */
interface AiObservabilityToolCall {
    has_tool_call: boolean;
    tools?: Array<{
        name: string;
        arguments: string;
    }>;
}
/** LLM 调用明细（span 级，按 seq 正序回放） */
interface AiObservabilityLlmCall {
    /** 调用序号（1 起递增） */
    seq: number;
    /** 关联推理步骤序号 */
    stepPosition?: number;
    model?: string;
    status: AiObservabilityCallStatus;
    errorType?: string;
    durationMs: number;
    firstTokenMs?: number;
    promptTokens: number;
    completionTokens: number;
    cachedTokens: number;
    /** 调用发起时刻（时间线交织排序锚点） */
    startTime?: string;
    toolCall?: AiObservabilityToolCall | null;
    inputSnapshot?: AiObservabilityInputSnapshot | null;
    outputSnapshot?: AiObservabilityOutputSnapshot | null;
    /** wire 原始请求体（审计原文；未采集为 null） */
    rawRequest?: Record<string, unknown> | null;
    /** wire 原始响应（流式聚合为等价非流式结构；未采集为 null） */
    rawResponse?: Record<string, unknown> | null;
    /** 物理调用尝试明细（逐 Key/逐路由，快照 JSON 原样透传，键保持 snake_case） */
    attempts?: Array<{
        provider_id?: number;
        key_id?: number;
        model?: string;
        status: number;
        error_code?: string | null;
        latency_ms?: number;
    }> | null;
    createTime?: string;
}
/** 过程链详情内的推理步骤（对应消息 thinking/tool_use 块的落库记录） */
interface AiObservabilityThought {
    id: number;
    messageId: number;
    conversationId: number;
    /** 步骤序号 */
    position: number;
    thought?: string;
    /** 工具名称 */
    tool?: string;
    toolInput?: unknown;
    /** 工具返回摘要 */
    observation?: string;
    /** 步骤状态：1-成功，2-失败，3-跳过 */
    status: number;
    /** 工具调用耗时（毫秒） */
    latencyMs: number;
    /** 失败原因（status=2 时填充） */
    error?: string;
    /** 来源 Agent 编码（空=主 Agent） */
    agentCode?: string;
    /** 是否子 Agent：0-主 Agent，1-子 Agent */
    isSubagent?: number;
    createTime?: string;
}
/** 过程链详情内的会话完整消息 */
interface AiObservabilityTraceMessage {
    id: number;
    conversationId: number;
    parentMessageId?: number;
    role: "user" | "assistant" | "system" | "tool";
    content?: string;
    status: number;
    model?: string;
    inputTokens?: number;
    outputTokens?: number;
    createTime?: string;
}
/** 过程链详情：trace 汇总 + 上下文快照 + LLM 调用回放 + 推理步骤 + 会话消息 */
interface AiObservabilityTraceDetail extends AiObservabilityTraceItem {
    contextSnapshot?: AiObservabilityContextSnapshot | null;
    llmCalls: AiObservabilityLlmCall[];
    /** 推理步骤（按 position 正序） */
    thoughts?: AiObservabilityThought[];
    /** 会话完整消息 */
    messages?: AiObservabilityTraceMessage[];
    /** 异常详情（失败/中断时填充） */
    errorDetail?: {
        message?: string;
        stack?: string;
    } | null;
    /** 计费明细（关联 trace/消息） */
    billing?: AiObservabilityTraceBilling[];
    /** 中间产物 */
    artifacts?: AiObservabilityTraceArtifact[];
}
/** 过程链计费明细 */
interface AiObservabilityTraceBilling {
    /** 计费类型 */
    billType?: string;
    model?: string;
    /** 实际路由模型（与请求模型不一致时填充） */
    actualModel?: string;
    providerId?: number;
    /** 输入 Token 数（含缓存命中；对齐后端实际行为：TraceBillingItem.input_tokens 默认 0，恒有值） */
    inputTokens: number;
    /** 输出 Token 数（同上，恒有值） */
    outputTokens: number;
    /** 其中缓存命中的输入 Token 数（同上，恒有值） */
    cachedInputTokens: number;
    credits?: number;
    creditsSaved?: number;
    errorCode?: string;
    latencyMs?: number;
    requestId?: string;
    createTime?: string;
}
/** 过程链中间产物 */
interface AiObservabilityTraceArtifact {
    id: number;
    type?: string;
    summary?: string;
    refType?: string;
    refId?: number;
    createTime?: string;
}
/** 时间线查询参数（对齐后端实际行为：app/models/schema/ai_observability.py TimelineQuery 仅 include） */
interface AiObservabilityTimelineQuery {
    /** 传 raw 返回 wire 原始报文；缺省仅返回摘要 */
    include?: "raw";
}
/** 时间线会话概要 */
interface AiObservabilityTimelineConversation {
    id: number;
    title?: string;
    userId?: number;
    agentCode?: string;
    createTime?: string;
}
/** 时间线轮次边界消息（用户输入/助手输出） */
interface AiObservabilityTimelineMessage {
    id: number;
    /** 消息角色（对齐后端实际行为：TimelineMessage.role 为必填 str） */
    role: string;
    content?: string;
    status?: number;
    model?: string;
    inputTokens?: number;
    outputTokens?: number;
    createTime?: string;
}
/** 时间线事件类型：用户输入/上下文组装/LLM 调用/工具执行/系统事件/计费 */
type AiObservabilityEventKind = "input" | "context" | "llm_call" | "tool_exec" | "system_event" | "billing";
/** 时间线事件（轮内按 ts 交织排序；各 kind 携带各自载荷，键与后端 JSON 输出一致） */
interface AiObservabilityTimelineEvent {
    kind: AiObservabilityEventKind;
    /** 事件时刻（llm_call 为 start_time 毫秒精度 ISO）；null 表示无原始时序，前端在轮内沉底展示 */
    ts?: string | null;
    /** input：用户消息全文 */
    message?: AiObservabilityTimelineMessage;
    /** context：上下文构成快照（构成项 + 压缩/护栏/计划/中断事件） */
    snapshot?: AiObservabilityContextSnapshot | null;
    /** llm_call：调用序号 */
    seq?: number;
    model?: string;
    status?: AiObservabilityCallStatus;
    errorType?: string;
    durationMs?: number;
    firstTokenMs?: number;
    promptTokens?: number;
    completionTokens?: number;
    cachedTokens?: number;
    toolCall?: AiObservabilityToolCall | null;
    /** llm_call：wire 原始报文（仅 include=raw 且采集存在时非空，否则 null，前端空态"无原始报文记录"） */
    rawRequest?: Record<string, unknown> | null;
    rawResponse?: Record<string, unknown> | null;
    /** llm_call：恒为纯计数摘要（单形状）。inputSnapshot 仅含 messages.counts/tokens 与可选 system_tokens/tool_count/user_id；outputSnapshot 含 text/tool_calls */
    summary?: {
        inputSnapshot?: {
            messages: {
                counts: {
                    user?: number;
                    assistant?: number;
                    tool?: number;
                    system?: number;
                };
                tokens: number;
            };
            system_tokens?: number;
            tool_count?: number;
            user_id?: number;
        } | null;
        outputSnapshot?: AiObservabilityOutputSnapshot | null;
    } | null;
    attempts?: AiObservabilityLlmCall["attempts"];
    /** tool_exec：步骤序号 */
    position?: number;
    tool?: string;
    thought?: string;
    toolInput?: unknown;
    observation?: string;
    latencyMs?: number;
    /** 工具归属：子 Agent 编码（空=主 Agent） */
    agentCode?: string;
    /** 工具归属：0-主 Agent，1-子 Agent（对齐后端实际行为：app/models/schema/ai_observability.py TimelineEvent.is_subagent 为 int） */
    isSubagent?: number;
    /** system_event：护栏(guardrail)/计划(plan)/中断恢复(resume)等 */
    event?: string;
    detail?: unknown;
    /** billing：计费类型与用量（tokens 为短名 input/output/cached，见 service/ai_observability_service.py 事件组装） */
    billType?: string;
    credits?: number;
    tokens?: {
        input: number;
        output: number;
        cached: number;
    };
}
/** 一轮交互的旁路/主过程链（旁路 trace 挂触发轮次尾部） */
interface AiObservabilityTimelineTrace {
    traceId: string;
    /** conversation 主对话 / summary 摘要压缩 / memory_extraction 记忆提取 / suggestion 建议推荐 / step_summary 步骤摘要 */
    traceType?: string;
    status: AiObservabilityStatus;
    /** 失败类型（对齐后端实际行为：TimelineTrace.error_type 可为 null） */
    errorType?: string | null;
    errorDetail?: {
        message?: string;
        stack?: string;
    } | null;
    model?: string | null;
    /** 总耗时毫秒（后端 TimelineTrace.duration_ms 必填） */
    durationMs: number;
    createTime?: string | null;
    events: AiObservabilityTimelineEvent[];
}
/** 时间线轮次：一次用户输入 → 推理 → 助手回复（trace 详情合成的单轮可能缺边界消息） */
interface AiObservabilityTimelineRound {
    userMessage?: AiObservabilityTimelineMessage | null;
    assistantMessage?: AiObservabilityTimelineMessage | null;
    traces: AiObservabilityTimelineTrace[];
}
/** 会话审计时间线：会话概要 + 按轮次组织的事件流 */
interface AiObservabilityTimeline {
    conversation: AiObservabilityTimelineConversation;
    rounds: AiObservabilityTimelineRound[];
}
/** 异常总览统计 */
interface AiObservabilitySummary {
    total: number;
    successCount: number;
    failedCount: number;
    interruptedCount: number;
    timeoutCount: number;
    /** 配额拒绝数（按采集链路写入的拒绝类 error_type 统计） */
    quotaRejected: number;
    /** 高风险调用数（推理步数超阈值） */
    highRiskCalls: number;
}
/** 资源消耗聚合查询参数 */
interface AiObservabilityCostsQuery extends PageQuery {
    dimension?: AiObservabilityCostDimension;
    startTime?: string;
    endTime?: string;
}
/** 按维度聚合的资源消耗项 */
interface AiObservabilityCostItem {
    /** 模型标识（model 维度） */
    model?: string;
    /** 智能体编码（agent 维度） */
    agentCode?: string;
    /** 用户 ID（user 维度） */
    userId?: number;
    traceCount: number;
    totalTokens: number;
    promptTokens: number;
    completionTokens: number;
    cachedTokens: number;
}
/** 按日 Token 消耗趋势 */
interface AiObservabilityCostTrendItem {
    /** 日期（YYYY-MM-DD） */
    date: string;
    traceCount: number;
    totalTokens: number;
    promptTokens: number;
    completionTokens: number;
    cachedTokens: number;
}
/** 资源消耗聚合结果 */
interface AiObservabilityCostsResult {
    items: AiObservabilityCostItem[];
    /** 聚合分组总数（items 为当前分页切片） */
    total: number;
    trend: AiObservabilityCostTrendItem[];
}
/** 性能趋势查询参数 */
interface AiObservabilityTrendsQuery {
    dimension?: AiObservabilityTrendDimension;
    startTime?: string;
    endTime?: string;
}
/** 性能趋势项 */
interface AiObservabilityTrendItem {
    model?: string;
    agentCode?: string;
    /** 日期（YYYY-MM-DD） */
    date: string;
    callCount: number;
    successCount: number;
    /** 成功率（百分比 0-100） */
    successRate: number;
    /** 平均首 Token 延迟（毫秒，成功调用口径） */
    avgFirstTokenMs?: number;
    avgDurationMs?: number;
}

/**
 * AI 可观测性 API
 *
 * 内部 API（`/api/v1/ai/observability`），覆盖异常总览、过程链检索/详情/导出、
 * 资源消耗聚合与性能趋势，供管理端「AI 可观测中心」消费。
 *
 * 除过程链详情（登录用户可查，普通用户仅能查自己会话的过程链，跨会话返回 404）
 * 外，其余端点均需 `ai:conversation:audit` 权限，由后端拦截。
 */
declare class AiObservabilityAPI {
    /** 异常总览统计（失败/中断/超时/配额拒绝/高风险调用计数） */
    static getSummary(): Promise<AiObservabilitySummary>;
    /** 过程链检索（分页，支持会话/用户/状态/智能体/模型/时间筛选） */
    static getTraces(query?: AiObservabilityTraceQuery): Promise<PageResult<AiObservabilityTraceItem[]>>;
    /** 过程链详情（trace 汇总 + 上下文快照 + LLM 调用回放） */
    static getTraceDetail(traceId: string): Promise<AiObservabilityTraceDetail>;
    /** 会话审计时间线（按轮次组织的事件流；管理员全量，普通用户仅自己会话） */
    static getConversationTimeline(conversationId: number, query?: AiObservabilityTimelineQuery): Promise<AiObservabilityTimeline>;
    /** 会话时间线整体导出（JSON 全量含 raw 原始报文），返回 Blob 下载 */
    static exportConversationTimeline(conversationId: number): Promise<Blob>;
    /** 过程链导出（按检索条件全量导出 CSV，UTF-8 BOM），返回 Blob 下载 */
    static exportTraces(query?: AiObservabilityTraceQuery): Promise<Blob>;
    /** 资源消耗聚合（按 model/agent/user 维度分页 + 按日 Token 趋势） */
    static getCosts(query?: AiObservabilityCostsQuery): Promise<AiObservabilityCostsResult>;
    /** 性能趋势（按 model/agent 维度 + 日期聚合调用量/成功率/平均延迟） */
    static getTrends(query?: AiObservabilityTrendsQuery): Promise<AiObservabilityTrendItem[]>;
}

/** 供应商健康状态：healthy-健康，suspicious-可疑，open-熔断 */
type ProviderHealth = "healthy" | "suspicious" | "open";
/**
 * 用户身份透传配置（user_identity_forward）。
 * 抽象覆盖不同厂商的用户标识差异：DeepSeek user_id / OpenAI user / Anthropic metadata.user_id。
 */
interface UserIdentityForwardConfig {
    /** 是否启用透传 */
    enabled: boolean;
    /** 透传字段名（user_id / user / metadata.user_id 等） */
    field: string;
    /** 前缀 */
    prefix?: string;
    /** 最大长度 */
    maxLen?: number;
}
/** 创建供应商表单 */
interface ProviderCreateForm {
    /** 供应商编码 */
    providerCode: string;
    /** 显示名称 */
    displayName: string;
    /** API 基础地址 */
    apiBaseUrl: string;
    /** 协议类型（默认 openai_compat） */
    protocolType?: string;
    /** 认证方式（默认 bearer） */
    authType?: string;
    /** 默认请求头（JSON） */
    defaultHeaders?: Record<string, unknown> | null;
    /** 排序序号 */
    sortOrder?: number;
    /** 健康检查开关：1-开启（参与熔断判定），0-关闭 */
    healthCheckEnabled?: EnabledStatus;
    /** 用户身份透传配置 */
    userIdentityForward?: UserIdentityForwardConfig | null;
    /** 运维备注 */
    remark?: string | null;
    /** 状态：1-启用，0-禁用 */
    status?: EnabledStatus;
}
/** 更新供应商表单 */
interface ProviderUpdateForm {
    displayName?: string;
    apiBaseUrl?: string;
    protocolType?: string;
    authType?: string;
    defaultHeaders?: Record<string, unknown> | null;
    sortOrder?: number;
    healthCheckEnabled?: EnabledStatus;
    /** 用户身份透传配置 */
    userIdentityForward?: UserIdentityForwardConfig | null;
    remark?: string | null;
    status?: EnabledStatus;
}
/** 供应商视图对象 */
interface ProviderVO {
    id: number;
    /** 供应商编码 */
    providerCode: string;
    displayName: string;
    apiBaseUrl: string;
    protocolType: string;
    authType: string;
    defaultHeaders?: Record<string, unknown> | null;
    sortOrder: number;
    healthCheckEnabled: EnabledStatus;
    /** 用户身份透传配置 */
    userIdentityForward?: UserIdentityForwardConfig | null;
    remark?: string | null;
    /** 健康状态：healthy/suspicious/open */
    health?: ProviderHealth | null;
    status: EnabledStatus;
    createTime?: string | null;
    updateTime?: string | null;
}
/** 供应商分页查询参数 */
interface ProviderPageQuery extends PageQuery {
    /** 关键字（按显示名称/供应商编码模糊搜索） */
    keyword?: string;
}
/**
 * 启用供应商视图对象（/providers/enabled 精简视图）。
 * 不含 apiBaseUrl/defaultHeaders/userIdentityForward/remark 等供应商内部配置。
 */
interface ProviderEnabledVO {
    id: number;
    providerCode: string;
    displayName: string;
    protocolType: string;
    /** 健康状态：healthy/suspicious/open */
    health?: ProviderHealth | null;
    status: EnabledStatus;
}
/** 创建 API Key 表单 */
interface ProviderKeyCreateForm {
    /** Key 名称 */
    name: string;
    /** Key 明文（服务端加密后存储，响应不含明文） */
    key: string;
    /** 优先级（数字越小越优先） */
    priority?: number;
    /** 权重 */
    weight?: number;
    /** 日调用上限 */
    dailyQuota?: number | null;
    /** Key 级 RPM 限流 */
    rpmLimit?: number | null;
    /** 过期时间 */
    expiresAt?: string | null;
    /** 状态：1-启用，0-禁用 */
    status?: EnabledStatus;
}
/** 更新 API Key 表单 */
interface ProviderKeyUpdateForm {
    name?: string;
    priority?: number;
    weight?: number;
    status?: EnabledStatus;
    dailyQuota?: number | null;
    /** Key 级 RPM 限流 */
    rpmLimit?: number | null;
    expiresAt?: string | null;
}
/**
 * API Key 视图对象。
 * 注意：创建/查询响应均不含明文，仅返回密钥前缀等展示字段。
 */
interface ProviderKeyVO {
    id: number;
    /** 关联供应商 ID */
    providerId: number;
    name: string;
    /** 密钥前缀（展示用，非明文） */
    keyPrefix?: string | null;
    status: EnabledStatus;
    priority: number;
    weight: number;
    dailyQuota?: number | null;
    /** Key 级 RPM 限流 */
    rpmLimit?: number | null;
    expiresAt?: string | null;
    /** 最后使用时间 */
    lastUsedAt?: string | null;
    /** 最后使用的用户 ID */
    lastUsedBy?: number | null;
    createTime?: string | null;
    updateTime?: string | null;
}
/** 供应商连通性测试结果（后台执行，结构因供应商而异） */
type ConnectionTestResult = Record<string, unknown>;
/** 运营统计查询参数（需 ai:model:manage） */
interface UsageStatQuery {
    startTime?: string;
    endTime?: string;
}
/** 供应商健康看板项（成功率/429/P95/熔断） */
interface ProviderHealthStatVO {
    providerId: number;
    providerName: string;
    /** 健康状态：healthy/suspicious/open */
    health: ProviderHealth;
    /** 近 24h 调用次数 */
    callCount: number;
    /** 成功率（0-1）；近 24h 无调用时无样本（python 信封省略 null 字段，java/go 返回 null），页面显示 - */
    successRate?: number | null;
    /** 429 限流率（0-1）；近 24h 无调用时同上 */
    rate429?: number | null;
    /** 延迟 P95（毫秒）；近 24h 无调用时同上 */
    p95LatencyMs?: number | null;
    /** 是否熔断 */
    circuitOpen: boolean;
}
/** 模型用量分布项（Token/调用数/积分开销） */
interface ModelUsageStatVO {
    modelId: string;
    displayName: string;
    callCount: number;
    inputTokens: number;
    outputTokens: number;
    /** 积分开销 */
    credits: number;
}
/** 降级频率项 */
interface DowngradeStatVO {
    modelId: string;
    /** 降级次数 */
    count: number;
}
/** 降级与故障统计 */
interface DegradeFaultStatVO {
    /** 各模型降级频率 */
    downgradeFrequency: DowngradeStatVO[];
    /** Key 失败切换次数 */
    keyFailoverCount: number;
    /** 故障次数 */
    faultCount: number;
}
/** 运营统计视图对象（GET /api/v1/ai/usage/stats） */
interface UsageStatsVO {
    providerHealth: ProviderHealthStatVO[];
    modelUsage: ModelUsageStatVO[];
    degradeFault: DegradeFaultStatVO;
}

/**
 * AI 模型供应商与 API Key 管理 API
 *
 * 内部 API（`/api/v1/ai/providers`），供应商与 Key 相关为管理员接口，
 * 需 `ai:model:manage` 权限（由后端拦截，403 由后端返回）；`enabled` 列表无需特殊权限。
 *
 * 注意：Key 创建/查询响应均不含明文，仅返回 keyPrefix 等展示字段。
 */
declare class AiProviderAPI {
    /** 供应商分页列表（管理员，权限 ai:model:manage） */
    static listProviders(query?: ProviderPageQuery): Promise<PageResult<ProviderVO[]>>;
    /** 启用供应商列表（精简视图，不含供应商内部配置，无特殊权限） */
    static listEnabledProviders(): Promise<ProviderEnabledVO[]>;
    /** 新增供应商（管理员，保存后后端异步触发连通性测试，结果仅提示不阻断） */
    static createProvider(data: ProviderCreateForm): Promise<ProviderVO>;
    /** 更新供应商（管理员） */
    static updateProvider(id: number, data: ProviderUpdateForm): Promise<ProviderVO>;
    /** 删除供应商（管理员，软删除） */
    static deleteProvider(id: number): Promise<any>;
    /** 供应商 API Key 列表（管理员） */
    static listKeys(providerId: number): Promise<ProviderKeyVO[]>;
    /** 新增 API Key（管理员，响应不含明文） */
    static createKey(providerId: number, data: ProviderKeyCreateForm): Promise<ProviderKeyVO>;
    /** 更新 API Key（管理员） */
    static updateKey(providerId: number, keyId: number, data: ProviderKeyUpdateForm): Promise<ProviderKeyVO>;
    /** 删除 API Key（管理员，软删除） */
    static deleteKey(providerId: number, keyId: number): Promise<any>;
    /** 供应商连通性测试（管理员，同步返回测试结果） */
    static testConnection(providerId: number): Promise<ConnectionTestResult>;
    /** 手动解除供应商熔断（管理员） */
    static closeCircuit(providerId: number): Promise<any>;
    /** 运营统计（供应商健康看板/模型用量分布/降级与故障统计，管理员，需 ai:model:manage） */
    static getUsageStats(query?: UsageStatQuery): Promise<UsageStatsVO>;
}

/** 输入来源类型：fixed-固定输入，dynamic-动态输入 */
type ScheduleInputType = "fixed" | "dynamic";
/** 输出目标类型：message-站内消息，callback-回调 */
type ScheduleOutputType = "message" | "callback";
/** 任务状态：1-正常，2-熔断停用 */
type ScheduleStatus = 1 | 2;
/** 用户启停：1-启用，0-停用 */
type ScheduleEnabled = 0 | 1;
/** 执行结果：0-执行中，1-成功，2-失败，3-跳过 */
type RunResultStatus = 0 | 1 | 2 | 3;
/** 输入来源 JSON（type 为 fixed/dynamic，其余字段按类型不同） */
interface ScheduleInputConfig {
    type: ScheduleInputType;
    [key: string]: unknown;
}
/** 输出目标 JSON（type 为 message/callback，其余字段按类型不同） */
interface ScheduleOutputConfig {
    type: ScheduleOutputType;
    [key: string]: unknown;
}
/** 创建定时任务表单 */
interface ScheduleCreateForm {
    /** 任务名称 */
    name: string;
    /** Cron 触发规则（5 位表达式，如 "0 9 * * *"） */
    cron: string;
    /** 任务时区（默认 Asia/Shanghai） */
    timezone?: string;
    /** 输入来源 JSON */
    input?: ScheduleInputConfig | null;
    /** 输出目标 JSON */
    output?: ScheduleOutputConfig | null;
}
/** 更新定时任务表单 */
interface ScheduleUpdateForm {
    name?: string;
    cron?: string;
    timezone?: string;
    input?: ScheduleInputConfig | null;
    output?: ScheduleOutputConfig | null;
    /** 用户启停：1-启用，0-停用 */
    enabled?: ScheduleEnabled;
}
/** 启停定时任务表单 */
interface ScheduleStatusForm {
    /** 目标启停状态：1-启用，0-停用 */
    enabled: ScheduleEnabled;
}
/** 定时任务详情 */
interface ScheduledTaskDetail {
    id: number;
    /** 归属用户 ID */
    userId: number;
    name: string;
    cron: string;
    timezone: string;
    input?: ScheduleInputConfig | null;
    output?: ScheduleOutputConfig | null;
    /** 用户启停：1-启用，0-停用 */
    enabled: ScheduleEnabled;
    /** 任务状态：1-正常，2-熔断停用 */
    status: ScheduleStatus;
    /** 连续失败计数 */
    circuitStreak: number;
    /** 下次触发时间 */
    nextTriggerTime?: string | null;
    createTime?: string | null;
}
/** 最近一次执行摘要（列表聚合展示） */
interface RunSummary {
    /** 执行结果：0-执行中，1-成功，2-失败，3-跳过 */
    status: RunResultStatus;
    /** 跳过原因 */
    skipReason?: string | null;
    /** 消耗积分 */
    credits?: number | null;
    /** 耗时（毫秒） */
    durationMs?: number | null;
    /** 失败原因 */
    errorMsg?: string | null;
    /** 关联会话 ID */
    conversationId?: number | null;
    /** 执行时间 */
    createTime?: string | null;
}
/** 定时任务列表项（含最近执行摘要） */
interface ScheduledTaskListItem extends ScheduledTaskDetail {
    /** 最近一次执行摘要 */
    lastRun?: RunSummary | null;
}
/** 定时任务分页查询参数 */
interface SchedulePageQuery extends PageQuery {
    /** 关键字（按名称模糊搜索） */
    keyword?: string;
}
/** 执行历史项 */
interface RunHistoryItem {
    id: number;
    /** 关联定时任务 ID */
    scheduleId: number;
    /** 执行结果：0-执行中，1-成功，2-失败，3-跳过 */
    status: RunResultStatus;
    /** 跳过原因 */
    skipReason?: string | null;
    /** 消耗积分 */
    credits?: number | null;
    /** 耗时（毫秒） */
    durationMs?: number | null;
    /** 失败原因 */
    errorMsg?: string | null;
    /** 关联会话 ID */
    conversationId?: number | null;
    /** 调用链路 ID */
    requestId?: string | null;
    /** 触发窗口 */
    windowStart?: string | null;
    /** 执行时间 */
    createTime?: string | null;
}
/** Cron 解释与下次执行时间预览 */
interface NextTimesPreview {
    /** Cron 的人类可读描述 */
    description: string;
    /** 接下来 N 次触发时间（ISO） */
    nextTimes: string[];
}
/** 手动触发受理结果 */
interface RunAcceptedResult {
    accepted: boolean;
}

/**
 * AI 定时调度 API（F-M08-009）
 *
 * 内部 API（`/api/v1/ai/scheduled-tasks`），用户级操作，无独立权限标识，
 * 归属校验由后端基于登录用户完成。含任务 CRUD、Cron 下次触发预览、
 * 启停、手动触发与执行历史。
 */
declare class AiScheduleAPI {
    /** 创建定时任务（保存后返回下次触发时间预览） */
    static create(data: ScheduleCreateForm): Promise<ScheduledTaskDetail>;
    /** 定时任务列表（分页，按下次触发时间排序，含最近执行结果摘要） */
    static list(query?: SchedulePageQuery): Promise<PageResult<ScheduledTaskListItem[]>>;
    /**
     * Cron 解释与下次执行时间预览。
     * 集合级路径，不归属任何任务。
     */
    static previewNextTimes(cron: string, count?: number): Promise<NextTimesPreview>;
    /** 定时任务详情 */
    static detail(id: number): Promise<ScheduledTaskDetail>;
    /** 更新定时任务（触发规则/输入来源/输出目标，变更后重算下次触发时间） */
    static update(id: number, data: ScheduleUpdateForm): Promise<ScheduledTaskDetail>;
    /** 删除定时任务（软删除） */
    static delete(id: number): Promise<any>;
    /** 启停定时任务（熔断停用后可重新启用，后端会重置连续失败计数） */
    static setStatus(id: number, data: ScheduleStatusForm): Promise<any>;
    /**
     * 手动触发一次执行（验证配置/补跑），不改变原定时规则。
     * 无人值守执行可耗时分钟级，受理即返回 `{accepted: true}`，
     * 实际结果由后台写入执行历史并通知用户。
     */
    static run(id: number): Promise<RunAcceptedResult>;
    /** 执行历史分页（结果/消耗积分/耗时/失败原因/跳过原因） */
    static history(id: number, query?: {
        pageNum?: number;
        pageSize?: number;
    }): Promise<PageResult<RunHistoryItem[]>>;
}

/** SKILL 目录内资源文件清单项（内容存对象存储，按需加载） */
interface SkillFileVO {
    /** 相对 SKILL 根目录的文件路径（如 reference/REFERENCE.md） */
    path: string;
    /** 文件大小（字节） */
    fileSize: number;
    /** 文件类型（MIME/扩展名） */
    fileType?: string;
}
/** SKILL 上传时被跳过的资源文件（部分失败可见：文件名 + 原因） */
interface SkillSkippedFile {
    /** 相对 SKILL 根目录的文件路径 */
    path: string;
    /** 跳过原因（越单文件上限 / 不在 SKILL 目录内等） */
    reason: string;
}
/** Skill 视图对象 */
interface SkillVO {
    id: number;
    /** Skill 名称（唯一，遵循 Agent Skills 规范命名） */
    name: string;
    description?: string;
    /** 适用场景 */
    scene?: string;
    /** SKILL.md 指令正文（frontmatter 之外的内容；列表项不含，仅详情返回） */
    instruction?: string;
    /** SKILL.md frontmatter license（许可证） */
    license?: string;
    /** SKILL.md frontmatter compatibility（环境要求） */
    compatibility?: string;
    /** SKILL.md frontmatter metadata（任意键值，如版本/作者） */
    metadata?: Record<string, string>;
    /** SKILL.md frontmatter allowed-tools（预批准工具列表） */
    allowedTools?: string;
    /** SKILL 目录内资源文件清单（reference/script/assets，内容存对象存储） */
    files?: SkillFileVO[];
    /** 上传时被跳过的资源文件清单（仅上传/详情返回，文件名 + 原因） */
    skippedFiles?: SkillSkippedFile[];
    /** 状态：1-启用，0-禁用 */
    status: 0 | 1;
    /** 被 Agent 关联数 */
    agentCount?: number;
    /** 来源：builtin-内置播种，admin-管理员创建 */
    source?: "builtin" | "admin";
    /** 是否共享至市场（1-是，0-否） */
    marketShared?: number;
    createTime?: string;
    updateTime?: string;
}
/** 创建/更新 Skill 表单 */
interface SkillForm {
    name: string;
    description?: string;
    scene?: string;
    /** Markdown 指令（内容校验：长度限制、危险操作拦截） */
    instruction: string;
}
/** Skill 分页查询参数 */
interface SkillQuery extends PageQuery {
    keyword?: string;
    /** 状态筛选（1-启用，0-禁用；仅管理员全量列表生效） */
    status?: 0 | 1;
}
/** SKILL 市场目录项 */
interface SkillMarketVO {
    /** Skill ID（市场内唯一） */
    skillId: number;
    name: string;
    description?: string;
    /** 适用场景 */
    scene?: string;
    /** 是否已启用 */
    enabled?: boolean;
    /** 已关联 Agent 数 */
    agentCount?: number;
}
/** Skill 试运行表单（独立调试会话，不入库不推送） */
interface SkillTestForm {
    /** 测试输入数据（必填；字符串原样作为用户消息，其余序列化为 JSON） */
    inputData: unknown;
}
/** Skill 试运行结果：以 Skill 指令为系统提示词真实推理一次 */
interface SkillTestResult {
    skillId: number;
    skillName: string;
    /** 本次试运行使用的指令全文 */
    instruction: string;
    /** 回显的测试输入 */
    input: unknown;
    /** 模型输出（final_response） */
    output: string;
    /** 本次推理用量 */
    usage: Record<string, unknown>;
}

/**
 * SKILL 管理 API。
 *
 * 列表接口普通用户仅返回启用项；管理操作需 ai:skill:manage。
 * Skill 执行链路（渐进式加载/按步骤执行）由 Agent 服务承载，本 API 负责管理侧。
 */
declare class AiSkillAPI {
    /** Skill 列表（管理员全量含停用；普通用户仅启用项） */
    static listSkills(query?: SkillQuery): Promise<PageResult<SkillVO[]>>;
    /** 创建 Skill（遵循 Agent Skills 规范的最小目录：SKILL.md） */
    static createSkill(data: SkillForm): Promise<SkillVO>;
    /**
     * 上传 SKILL 压缩包（zip，遵循 Agent Skills 规范：SKILL.md + reference/script/assets）。
     * 后端自动解析 SKILL.md frontmatter 并校验（name 命名/目录一致/description），
     * 文件内容存对象存储，元数据与文件清单入库。
     */
    static uploadSkill(file: File | Blob, filename?: string): Promise<SkillVO>;
    /** Skill 详情 */
    static getSkill(id: number): Promise<SkillVO>;
    /** 读取 SKILL 资源文件内容（须命中该 Skill 的文件清单，返回 Blob） */
    static getSkillFile(id: number, path: string): Promise<Blob>;
    /** 更新 Skill（新会话生效，进行中会话沿用旧版本） */
    static updateSkill(id: number, data: Partial<SkillForm>): Promise<SkillVO>;
    /** 删除 Skill（软删除；校验是否被 Agent 关联，有则提示先解绑） */
    static deleteSkill(id: number): Promise<any>;
    /** 启停 Skill（status: 1 启用 / 0 禁用） */
    static switchSkillStatus(id: number, status: 0 | 1): Promise<SkillVO>;
    /** 试运行 Skill（以指令为系统提示词真实推理一次；独立调试会话，不入库不推送） */
    static testSkill(id: number, data: SkillTestForm): Promise<SkillTestResult>;
    /** SKILL 市场目录（预设/共享 Skill） */
    static getMarket(): Promise<SkillMarketVO[]>;
    /** 将自建 Skill 共享至市场（需先启用） */
    static shareToMarket(id: number): Promise<SkillVO>;
}

interface ApiKeyCreateForm {
    name: string;
    expiresAt?: string;
    dailyQuota?: number;
    monthlyQuota?: number;
    rpmLimit?: number;
    modelWhitelist?: string[];
}
interface ApiKeyVO {
    id: number;
    name: string;
    apiKey?: string;
    keyPrefix: string;
    status: number;
    expiresAt?: string;
    lastUsedAt?: string;
    createTime?: string;
    dailyQuota?: number;
    monthlyQuota?: number;
    rpmLimit?: number;
    modelWhitelist?: string[];
}

declare class ApiKeyAPI {
    static create(data: ApiKeyCreateForm): Promise<ApiKeyVO>;
    static list(): Promise<ApiKeyVO[]>;
    static delete(id: number): Promise<any>;
}

interface LoginData {
    username: string;
    password: string;
    captchaKey: string;
    captchaCode: string;
    rememberMe?: boolean;
    deviceType?: string;
}
interface RegisterData {
    username: string;
    password: string;
    nickname: string;
    captchaKey: string;
    captchaCode: string;
}
interface LoginUser {
    id: number;
    username: string;
    nickname: string;
}
interface LoginResult {
    sessionId: string;
    user: LoginUser;
}
interface AuthUserInfo {
    userId: number;
    username: string;
    nickname: string;
    avatar?: string;
    roles: string[];
    perms: string[];
}
interface CaptchaResult {
    captchaKey: string;
    captchaBase64: string;
}
interface LoginLogQuery extends PageQuery {
    username?: string;
    ip?: string;
    status?: number;
    deviceType?: string;
    startTime?: string;
    endTime?: string;
}
interface LoginLogVO {
    id: string;
    userId?: number;
    username: string;
    ip: string;
    location?: string;
    browser?: string;
    os?: string;
    status: number;
    message?: string;
    deviceType?: string;
    loginTime: string;
}
interface SessionInfo {
    sessionId: string;
    username?: string;
    deviceType?: string;
    loginTime?: string;
    ip?: string;
    lastAccessTime?: string;
}

declare class AuthAPI {
    static login(data: LoginData): Promise<LoginResult>;
    static register(data: RegisterData): Promise<LoginResult>;
    static logout(): Promise<any>;
    static getCaptcha(): Promise<CaptchaResult>;
    static getLoginLogs(query: LoginLogQuery): Promise<PageResult<LoginLogVO[]>>;
    static exportLoginLogs(query: LoginLogQuery): Promise<Blob>;
    static getSessions(username: string): Promise<SessionInfo[]>;
    static kickSession(sessionId: string): Promise<any>;
}

/**
 * 数据集查询参数
 */
interface DatasetQuery extends PageQuery {
    keyword?: string;
    type?: string;
    /** 状态筛选：1-启用，0-禁用 */
    status?: number;
}
/**
 * 数据集创建表单
 */
interface DatasetAddForm {
    /** 父数据集ID，0表示根数据集 */
    parentId: number;
    /** 数据集类型 */
    type: string;
    /** 数据集名称 */
    name: string;
    /** 数据集描述信息 */
    description?: string;
    /** 数据集状态：1-启用，0-禁用 */
    status?: number;
}
/**
 * 数据集更新表单
 */
interface DatasetUpdateForm {
    /** 数据集类型 */
    type?: string;
    /** 数据集名称 */
    name?: string;
    /** 数据集描述信息 */
    description?: string;
    /** 数据集状态：1-启用，0-禁用 */
    status?: number;
}
/** 数据集统计信息 */
interface DatasetStatistics {
    /** 数据项总数 */
    itemCount: number;
    /** 文件总数 */
    fileCount: number;
    /** 总大小（字节） */
    totalSize: number;
    /** 使用次数（被用于图像处理的次数，支撑使用次数排序） */
    usageCount: number;
    /** 已标注图片数量（haze_level 非空） */
    annotatedCount: number;
    /** 未标注图片数量（haze_level 为空） */
    unannotatedCount: number;
    /** 场景类型分布 */
    sceneDistribution: Record<string, number>;
    /** 雾霾程度分布 */
    hazeDistribution: Record<string, number>;
    /** 文件格式分布 */
    formatDistribution: Record<string, number>;
}
/**
 * 数据集视图对象
 */
interface DatasetVO {
    /** 数据集ID */
    id: number;
    /** 父数据集ID，null表示根数据集 */
    parentId?: number;
    /** 数据集类型：training, test, user, result */
    type: string;
    /** 数据集名称 */
    name: string;
    /** 数据集描述信息 */
    description?: string;
    /** 数据集存储路径 */
    path: string;
    /** 是否有子数据集 */
    hasChildren?: boolean;
    /** 子数据集列表 */
    children?: DatasetVO[];
    /** 数据集状态：1-启用，0-禁用 */
    status?: number;
    /** 统计信息 */
    statistics?: DatasetStatistics;
    /** 图片总数（用于列表展示） */
    total?: number;
    /** 数据集创建时间 */
    createTime?: Date | string;
    /** 数据集最后修改时间 */
    updateTime?: Date | string;
}
/**
 * 数据项查询参数
 */
interface DatasetItemQuery extends PageQuery {
    /** 数据集ID */
    datasetId?: number;
    /** 搜索关键词 */
    keyword?: string;
    /** 场景类型 */
    sceneType?: string;
    /** 雾霾程度，支持多种规范：light/medium/heavy、beta=0.5、A=0.8,beta=0.2 等，不硬性枚举校验 */
    hazeLevel?: string;
    /** 最小图片宽度 */
    minWidth?: number;
    /** 最大图片宽度 */
    maxWidth?: number;
    /** 最小图片高度 */
    minHeight?: number;
    /** 最大图片高度 */
    maxHeight?: number;
    /** 最小文件大小 */
    minSize?: number;
    /** 最大文件大小 */
    maxSize?: number;
    /** 排序字段：relevance, createTime, usageCount */
    sortBy?: "relevance" | "createTime" | "usageCount";
    /** 排序方向：asc, desc */
    sortOrder?: "asc" | "desc";
}
/**
 * 数据项创建表单
 */
interface DatasetItemCreateForm {
    /** 所属数据集ID */
    datasetId: number;
    /** 数据项名称 */
    name?: string;
    /** 场景类型 */
    sceneType?: string;
    /** 数据项描述信息 */
    description?: string;
}
/**
 * 数据项更新表单
 */
interface DatasetItemUpdateForm {
    /** 数据项名称 */
    name?: string;
    /** 场景类型 */
    sceneType?: string;
}
/**
 * 数据项上传表单
 */
interface DatasetItemUploadForm {
    /** 数据集ID */
    datasetId: number;
    /** 数据项名称 */
    name?: string;
    /** 清晰图文件（base64或二进制），可选（适配不同数据集规范） */
    clearImage?: string | Blob;
    /** 有雾图文件列表，可选（适配不同数据集规范） */
    hazyImages?: (string | Blob)[];
    /** 对应的雾霾程度列表，支持多种规范：light/medium/heavy、beta=0.5、空字符串等 */
    hazeLevels?: string[];
    /** 场景类型 */
    sceneType?: string;
}
/**
 * 批量数据项上传表单
 */
interface BatchDatasetItemUploadForm {
    /** 数据集ID */
    datasetId: number;
    /** 文件列表 */
    files: (string | Blob)[];
    /** 场景类型（可选，应用于所有配对） */
    sceneType?: string;
}
/**
 * 数据项简要视图对象
 */
interface DatasetItemSimpleVO {
    /** 数据项ID */
    id: number;
    /** 所属数据集ID */
    datasetId: number;
    /** 数据项名称 */
    name: string;
    /** 场景类型 */
    sceneType?: string;
    /** 数据项描述信息 */
    description?: string;
}
/**
 * 数据项详情视图对象
 */
interface DatasetItemVO {
    /** 数据项ID */
    id: number;
    /** 所属数据集ID */
    datasetId: number;
    /** 数据项名称 */
    name: string;
    /** 场景类型 */
    sceneType?: string;
    /** 数据项描述信息 */
    description?: string;
    /** 使用次数 */
    usageCount?: number;
    /** 图片总数 */
    imageCount?: number;
    /** 清晰图信息 */
    clearImage?: ImageUrlVO;
    /** 有雾图列表 */
    hazyImages?: ImageUrlVO[];
    /** 数据项创建时间 */
    createTime?: Date | string;
    /** 数据项最后更新时间 */
    updateTime?: Date | string;
}
/**
 * 图片上传表单
 */
interface ItemFileUploadForm {
    /** 图片文件（base64或二进制） */
    file: string | Blob;
    /** 所属数据项ID */
    itemId: number;
    /** 图片类型：clear-清晰图，hazy-有雾图，trans-透射图，depth-深度图，segment-分割图 */
    type: "clear" | "hazy" | "trans" | "depth" | "segment";
    /** 图片描述信息 */
    description?: string;
    /** 场景类型 */
    sceneType?: string;
    /** 雾霾程度，支持多种规范：light/medium/heavy、beta=0.5、A=0.8,beta=0.2 等，可为空 */
    hazeLevel?: string;
}
/**
 * 图片更新表单
 */
interface ItemFileUpdateForm {
    /** 图片类型：clear-清晰图，hazy-有雾图，trans-透射图，depth-深度图，segment-分割图 */
    type?: "clear" | "hazy" | "trans" | "depth" | "segment";
    /** 场景类型 */
    sceneType?: string;
    /** 雾霾程度，支持多种规范：light/medium/heavy、beta=0.5、A=0.8,beta=0.2 等，可为空 */
    hazeLevel?: string;
    /** 图片描述信息 */
    description?: string;
}
/**
 * 图片简要视图对象
 */
interface SimpleImageUrlVO {
    /** 数据项文件ID */
    id: number;
    /** 所属数据项ID */
    itemId: number;
    /** 所属数据集ID */
    datasetId: number;
    /** 图片类型：clear-清晰图，hazy-有雾图，trans-透射图，depth-深度图，segment-分割图 */
    type: string;
    /** 图片访问URL */
    url: string;
    /** 缩略图URL */
    thumbnailUrl?: string;
    /** 图片描述信息 */
    description?: string;
    /** 图片宽度 */
    width?: number;
    /** 图片高度 */
    height?: number;
    /** 雾霾程度，支持多种规范：light/medium/heavy、beta=0.5、A=0.8,beta=0.2 等，可为空 */
    hazeLevel?: string;
    /** 文件名 */
    fileName?: string;
    /** 文件大小（字节） */
    sizeBytes?: number;
    /** 文件大小，格式化显示 */
    formattedSize?: string;
    /** 文件格式 */
    format?: string;
    /** 图片创建时间 */
    createTime?: Date | string;
}
/**
 * 图片详情视图对象
 */
interface ImageUrlVO {
    /** 数据项文件ID */
    id: number;
    /** 所属数据项ID */
    itemId: number;
    /** 所属数据集ID */
    datasetId: number;
    /** 所属数据集名称 */
    datasetName?: string;
    /** 数据项简要信息 */
    datasetItem?: DatasetItemSimpleVO;
    /** 图片类型：clear-清晰图，hazy-有雾图，trans-透射图，depth-深度图，segment-分割图 */
    type: string;
    /** 图片访问URL */
    url: string;
    /** 缩略图URL */
    thumbnailUrl?: string;
    /** 图片描述信息 */
    description?: string;
    /** 图片宽度 */
    width?: number;
    /** 图片高度 */
    height?: number;
    /** 场景类型 */
    sceneType?: string;
    /** 雾霾程度，支持多种规范：light/medium/heavy、beta=0.5、A=0.8,beta=0.2 等，可为空 */
    hazeLevel?: string;
    /** 文件名 */
    fileName?: string;
    /** 文件大小（字节） */
    sizeBytes?: number;
    /** 文件大小，格式化显示 */
    formattedSize?: string;
    /** 文件格式 */
    format?: string;
    /** 文件MD5值 */
    md5?: string;
    /** 使用次数 */
    usageCount?: number;
    /** 图片上传时间 */
    createTime?: Date | string;
    /** 是否有配对图片 */
    hasPairedImages?: boolean;
    /** 配对图片列表 */
    pairedFiles?: SimpleImageUrlVO[];
    /** 配对图片总数 */
    pairedCount?: number;
}
/**
 * 批量删除表单
 */
interface BatchDeleteForm {
    /** ID列表 */
    ids: number[];
}
/**
 * 失败项详情
 */
interface FailedItem {
    /** ID */
    id?: number;
    /** 失败原因 */
    reason: string;
}
/**
 * 批量删除结果（图片文件批量删除）
 */
interface BatchDeleteResultVO {
    /** 删除成功的ID列表 */
    successIds: number[];
    /** 删除失败的详细信息 */
    failedItems: FailedItem[];
    /** 成功删除数量 */
    successCount: number;
    /** 失败删除数量 */
    failedCount: number;
}
/**
 * 数据集批量删除结果项
 */
interface DeleteResultItem {
    /** 数据集ID */
    id: number;
    /** 处理状态：success, failed */
    status: string;
    /** 失败原因 */
    message?: string;
    /** 错误码 */
    errorCode?: string;
}
/** 数据集批量删除结果 */
interface BatchDeleteResult {
    /** 总数量 */
    total: number;
    /** 成功数量 */
    succeeded: number;
    /** 失败数量 */
    failed: number;
    /** 每个ID的处理结果 */
    results: DeleteResultItem[];
}
/**
 * 批量上传成功项
 */
interface BatchUploadSuccessItemVO {
    /** 数据项ID */
    id: number;
    /** 数据项名称 */
    name: string;
    /** 文件数量（清晰图+有雾图） */
    fileCount: number;
}
/**
 * 批量上传失败项
 */
interface BatchUploadFailedItemVO {
    /** 文件名 */
    fileName: string;
    /** 失败原因 */
    reason: string;
}
/**
 * 批量上传结果
 */
interface BatchUploadResultVO {
    /** 总文件数 */
    total: number;
    /** 成功数量 */
    succeeded: number;
    /** 失败数量 */
    failed: number;
    /** 成功项详情列表 */
    successItems: BatchUploadSuccessItemVO[];
    /** 失败项详情列表 */
    failedItems: BatchUploadFailedItemVO[];
}
/**
 * 批量操作失败详情
 */
interface BatchActionFailureDetailVO {
    /** 失败记录的唯一标识 */
    identifier?: string;
    /** 失败原因 */
    reason: string;
}
/**
 * 批量操作结果
 */
interface BatchOperationResultVO {
    /** 成功数量 */
    successCount: number;
    /** 失败数量 */
    failedCount: number;
    /** 操作消息 */
    message: string;
    /** 成功的ID列表 */
    successIds?: number[];
    /** 失败详情列表 */
    failureDetails?: BatchActionFailureDetailVO[];
}

/**
 * 数据集 API
 */
declare class DatasetAPI {
    /**
     * 分页查询数据集列表
     * @param queryParams 查询参数
     */
    static getList(queryParams?: DatasetQuery): Promise<PageResult<DatasetVO[]>>;
    /**
     * 获取子数据集列表（懒加载）
     * @param parentId 父数据集ID
     */
    static getChildren(parentId: number): Promise<DatasetVO[]>;
    /**
     * 获取数据集下拉选项列表
     */
    static getOptions(): Promise<OptionType[]>;
    /**
     * 获取测试集选项（按 taskType 过滤，仅返回含清晰图 GT 的数据集）
     * @param taskType 任务类型
     */
    static getEvaluationOptions(taskType: string): Promise<OptionType[]>;
    /**
     * 根据ID获取数据集详细信息
     * @param id 数据集ID
     */
    static getDatasetInfoById(id: number): Promise<DatasetVO>;
    /**
     * 新增数据集
     * @param data 数据集创建表单
     */
    static add(data: DatasetAddForm): Promise<number>;
    /**
     * 修改数据集信息
     * @param id 数据集ID
     * @param data 数据集更新表单
     */
    static update(id: number, data: DatasetUpdateForm): Promise<DatasetVO>;
    /**
     * 删除单个数据集
     * @param id 数据集ID
     */
    static deleteById(id: number): Promise<any>;
    /**
     * 批量删除数据集
     * @param data 批量删除表单
     */
    static batchDelete(data: BatchDeleteForm): Promise<BatchDeleteResult>;
}
/**
 * 数据项 API
 */
declare class DatasetItemAPI {
    /**
     * 分页查询数据项列表
     * @param queryParams 查询参数
     */
    static getList(queryParams?: DatasetItemQuery): Promise<PageResult<DatasetItemVO[]>>;
    /**
     * 创建空数据项
     * @param data 数据项创建表单
     */
    static add(data: DatasetItemCreateForm): Promise<DatasetItemVO>;
    /**
     * 获取数据项详情
     * @param id 数据项ID
     */
    static getById(id: number): Promise<DatasetItemVO>;
    /**
     * 修改数据项信息
     * @param id 数据项ID
     * @param data 数据项更新表单
     */
    static update(id: number, data: DatasetItemUpdateForm): Promise<DatasetItemVO>;
    /**
     * 删除数据项
     * @param id 数据项ID
     */
    static deleteById(id: number): Promise<any>;
    /**
     * 创建数据项并上传配对图片
     * @param data 上传表单（使用FormData）
     */
    static uploadImagePair(data: FormData): Promise<DatasetItemVO>;
    /**
     * 批量创建数据项并上传图片
     * @param data 批量上传表单（使用FormData）
     */
    static batchUpload(data: FormData): Promise<BatchUploadResultVO>;
    /**
     * 批量删除数据项
     * @param data 批量删除表单
     */
    static batchDelete(data: BatchDeleteForm): Promise<BatchOperationResultVO>;
}
/**
 * 图片文件 API
 */
declare class ItemFileAPI {
    /**
     * 上传数据项图片
     * @param data 上传表单（使用FormData）
     */
    static upload(data: FormData): Promise<ImageUrlVO>;
    /**
     * 获取图片详细信息
     * @param id 图片ID
     */
    static getById(id: number): Promise<ImageUrlVO>;
    /**
     * 修改图片信息
     * @param id 图片ID
     * @param data 图片更新表单
     */
    static update(id: number, data: ItemFileUpdateForm): Promise<any>;
    /**
     * 删除图片
     * @param id 图片ID
     */
    static deleteById(id: number): Promise<any>;
    /**
     * 批量删除图片
     * @param data 批量删除表单
     */
    static batchDelete(data: BatchDeleteForm): Promise<BatchDeleteResultVO>;
}

/**
 * 部门查询参数
 */
interface DeptQuery {
    keywords?: string;
    status?: number;
}
/**
 * 部门类型
 */
interface DeptVO {
    /**
     * 子部门
     */
    children?: DeptVO[];
    /**
     * 创建时间
     */
    createTime?: Date;
    /**
     * 部门ID
     */
    id?: number;
    /**
     * 部门名称
     */
    name?: string;
    /**
     * 父部门ID
     */
    parentId?: number;
    /**
     * 排序
     */
    sort?: number;
    /**
     * 状态(1:启用；0:禁用)
     */
    status?: number;
    /**
     * 修改时间
     */
    updateTime?: Date;
}
/**
 * 部门表单类型
 */
interface DeptForm {
    /**
     * 部门ID(新增不填)
     */
    id?: number;
    /**
     * 部门名称
     */
    name: string;
    /**
     * 父部门ID
     */
    parentId: number;
    /**
     * 排序
     */
    sort: number;
    /**
     * 状态(1:启用；0：禁用)
     */
    status: number;
}

declare class DeptAPI {
    /**
     * 部门树形表格
     *
     * @param queryParams
     */
    static getList(queryParams?: DeptQuery): Promise<DeptVO[]>;
    /**
     * 部门下拉列表
     */
    static getOptions(): Promise<OptionType[]>;
    /**
     * 获取部门详情
     *
     * @param id 部门ID
     */
    static getFormData(id: number): Promise<DeptForm>;
    /**
     * 新增部门
     *
     * @param data
     */
    static add(data: DeptForm): Promise<any>;
    /**
     * 修改部门
     *
     * @param id 部门ID
     * @param data
     */
    static update(id: number, data: DeptForm): Promise<any>;
    /**
     * 删除部门（支持批量，路径参数逗号分隔）
     *
     * @param ids 部门ID字符串，多个以英文逗号(,)分割
     */
    static deleteByIds(ids: string): Promise<any>;
}

/**
 * 字典类型查询参数
 */
interface DictTypeQuery extends PageQuery {
    /**
     * 关键字(字典类型名称/编码)
     */
    keywords?: string;
    /**
     * 状态(1:启用;0:禁用)
     */
    status?: number;
}
/**
 * 字典类型分页对象
 */
interface DictTypePageVO {
    /**
     * 字典类型ID
     */
    id: number;
    /**
     * 类型编码
     */
    code: string;
    /**
     * 类型名称
     */
    name: string;
    /**
     * 状态(1:启用;0:禁用)
     */
    status: number;
    /**
     * 是否系统预置类型(预置类型不可删除)
     */
    isPreset: boolean;
    /**
     * 备注
     */
    remark?: string;
    /**
     * 创建时间
     */
    createTime?: string;
}
/**
 * 字典分页项类型声明
 */
type DictTypePageResult = PageResult<DictTypePageVO[]>;
/**
 * 字典表单类型声明
 */
interface DictTypeForm {
    /**
     * 字典类型ID
     */
    id?: number;
    /**
     * 类型名称
     */
    name?: string;
    /**
     * 类型编码
     */
    code?: string;
    /**
     * 类型状态：1:启用;0:禁用
     */
    status: number;
    /**
     * 备注
     */
    remark?: string;
    /**
     * 是否系统预置类型（预置类型不可删除，仅表单查询返回）
     */
    isPreset?: boolean;
}
/**
 * 字典查询参数
 */
interface DictQuery extends PageQuery {
    /**
     * 字典项名称（关键字）
     */
    keywords?: string;
    /**
     * 字典类型编码
     */
    typeCode?: string;
    /**
     * 状态(1:启用;0:禁用)
     */
    status?: number;
}
/**
 * 字典分页对象
 */
interface DictPageVO {
    /**
     * 字典ID
     */
    id: number;
    /**
     * 字典名称
     */
    name: string;
    /**
     * 字典值
     */
    value: string;
    /**
     * 类型编码
     */
    typeCode: string;
    /**
     * 是否默认(1:是;0:否)
     */
    defaulted: number;
    /**
     * 排序
     */
    sort: number;
    /**
     * 状态(1:启用;0:禁用)
     */
    status: number;
    /**
     * 备注
     */
    remark?: string;
    /**
     * 创建时间
     */
    createTime?: string;
}
/**
 * 字典分页
 */
type DictPageResult = PageResult<DictPageVO[]>;
/**
 * 字典表单
 */
interface DictForm {
    /**
     * 字典ID
     */
    id?: number;
    /**
     * 字典名称
     */
    name?: string;
    /**
     * 排序
     */
    sort?: number;
    /**
     * 状态(1:启用;0:禁用)
     */
    status?: number;
    /**
     * 类型编码
     */
    typeCode?: string;
    /**
     * 值
     */
    value?: string;
    /**
     * 是否默认(1:是;0:否)
     */
    defaulted?: number;
    /**
     * 备注
     */
    remark?: string;
}

declare class DictAPI {
    /**
     * 字典类型分页列表
     *
     * @param queryParams
     */
    static getDictTypePage(queryParams: DictTypeQuery): Promise<DictTypePageResult>;
    /**
     * 字典类型表单数据
     *
     * @param id
     */
    static getDictTypeForm(id: number): Promise<DictTypeForm>;
    /**
     * 新增字典类型
     *
     * @param data
     */
    static addDictType(data: DictTypeForm): Promise<any>;
    /**
     * 修改字典类型
     *
     * @param id
     * @param data
     */
    static updateDictType(id: number, data: DictTypeForm): Promise<any>;
    /**
     * 删除字典类型
     * @param ids 字典类型ID，多个以英文逗号分割
     * @param force 是否强制删除关联的字典数据
     */
    static deleteDictTypes(ids: string, force?: boolean): Promise<any>;
    /**
     * 获取字典类型的数据项
     *
     * @param typeCode 字典类型编码
     */
    static getDictOptions(typeCode: string): Promise<OptionType[]>;
    /**
     * 字典分页列表
     */
    static getDictPage(queryParams: DictQuery): Promise<DictPageResult>;
    /**
     * 获取字典表单数据
     *
     * @param id
     */
    static getDictFormData(id: number): Promise<DictForm>;
    /**
     * 新增字典
     *
     * @param data
     */
    static addDict(data: DictForm): Promise<any>;
    /**
     * 修改字典项
     *
     * @param id
     * @param data
     */
    static updateDict(id: number, data: DictForm): Promise<any>;
    /**
     * 删除字典
     *
     * @param ids 字典项ID，多个以英文逗号(,)分割
     */
    static deleteDictByIds(ids: string): Promise<any>;
}

/** 收藏对象类型 */
type FavoriteTargetType = "model" | "result" | "dataset" | "image" | "preset";
/** 收藏排序字段 */
type FavoriteSortBy = "createTime";
/** 收藏查询参数 */
interface FavoriteQuery extends PageQuery {
    /** 收藏对象类型筛选 */
    targetType?: FavoriteTargetType;
    /** 关键词搜索（按收藏对象名称） */
    keywords?: string;
    /** 排序字段：收藏时间 */
    sortBy?: FavoriteSortBy;
    /** 排序方向 */
    sortOrder?: "asc" | "desc";
}
/** 添加收藏表单 */
interface FavoriteForm {
    /** 收藏对象类型 */
    targetType: FavoriteTargetType;
    /** 收藏对象 ID */
    targetId: number;
}
/** 收藏记录视图对象 */
interface FavoriteVO {
    /** 收藏记录 ID */
    id: number;
    /** 用户 ID */
    userId: number;
    /** 收藏对象类型 */
    targetType: FavoriteTargetType;
    /** 收藏对象 ID */
    targetId: number;
    /** 收藏对象名称（关联查询） */
    targetName?: string;
    /** 对象摘要 */
    targetSummary?: string;
    /** 缩略图 URL */
    targetThumbnail?: string;
    /** 是否已失效（对象被删除） */
    isInvalid?: boolean;
    /** 收藏时间 */
    createTime: string;
}
/** 收藏状态（用于前端图标状态判断） */
interface FavoriteStatus {
    /** 收藏对象类型 */
    targetType: FavoriteTargetType;
    /** 收藏对象 ID */
    targetId: number;
    /** 是否已收藏 */
    favorited: boolean;
}
/** 收藏数量统计（按类型分组） */
interface FavoriteCount {
    /** 收藏对象类型 */
    targetType: FavoriteTargetType;
    /** 该类型收藏数量 */
    count: number;
}

/**
 * 收藏管理 API
 * 为算法、处理结果、数据集等业务实体提供统一的收藏能力。
 */
declare class FavoriteAPI {
    /** 收藏列表分页查询（支持类型筛选、排序、关键词搜索） */
    static getPage(query?: FavoriteQuery): Promise<PageResult<FavoriteVO[]>>;
    /** 添加收藏（同一用户对同一对象只能收藏一次） */
    static add(data: FavoriteForm): Promise<number>;
    /** 批量取消收藏 */
    static deleteByIds(ids: number[]): Promise<any>;
    /** 检查指定对象是否已收藏（用于前端图标状态判断） */
    static getStatus(targetType: FavoriteTargetType, targetId: number): Promise<FavoriteStatus>;
    /** 收藏数量统计（按类型分组） */
    static getCount(targetType?: FavoriteTargetType): Promise<FavoriteCount[]>;
}

/** 反馈状态(pending:待处理;processing:处理中;replied:已回复;closed:已关闭) */
type FeedbackStatus = "pending" | "processing" | "replied" | "closed";
/** 反馈类型 */
type FeedbackType = "suggestion" | "bug" | "experience" | "complaint";
/** 评价回复类型 */
type FeedbackReplyType = "info" | "resolved" | "unsupported" | "dev_transfer";
/** 回复人类型(1:用户;2:管理员) */
type ReplierType = 1 | 2;
/** 评价创建表单 */
interface RatingCreateForm {
    predLogId: number;
    rating: number;
    comment?: string;
    tags?: string[];
    imageUrls?: string[];
    isAnonymous?: number;
}
/** 评价查询参数（后台） */
interface RatingQuery extends PageQuery {
    keywords?: string;
    /** 按图像模型标识筛选 */
    modelId?: string;
    ratingMin?: number;
    ratingMax?: number;
    hasComment?: boolean;
    tags?: string[];
    startTime?: string;
    endTime?: string;
}
/** 评价列表VO（用户端） */
interface MyRatingVO {
    id: number;
    predLogId: number;
    modelName: string;
    rating: number;
    comment?: string;
    tags?: string[];
    imageUrls?: string[];
    isAnonymous: number;
    adminReply?: string;
    replyTime?: string;
    createTime: string;
}
/** 评价列表VO（后台） */
interface RatingPageVO extends MyRatingVO {
    userId: number;
    username?: string;
    userAvatar?: string;
    isHidden: number;
}
/** 评价详情VO */
interface RatingDetailVO extends RatingPageVO {
    /** 图像模型标识（统一模型规范 slug） */
    modelId: string;
}
/** 反馈创建表单 */
interface FeedbackCreateForm {
    feedbackType: FeedbackType;
    title: string;
    content: string;
    contact?: string;
    images?: string[];
    relatedModule?: string;
}
/** 反馈查询参数（后台） */
interface FeedbackQuery extends PageQuery {
    keywords?: string;
    feedbackType?: FeedbackType;
    status?: FeedbackStatus;
    relatedModule?: string;
    priority?: number;
    assigneeId?: number;
    startTime?: string;
    endTime?: string;
}
/** 反馈列表VO */
interface FeedbackPageVO {
    id: number;
    userId: number;
    username: string;
    feedbackType: FeedbackType;
    title: string;
    content: string;
    status: FeedbackStatus;
    priority: number;
    assigneeId?: number;
    assigneeName?: string;
    relatedModule?: string;
    tags?: string[];
    createTime: string;
    updateTime?: string;
}
/** 反馈详情VO */
interface FeedbackDetailVO extends FeedbackPageVO {
    contact?: string;
    images?: string[];
    assignedTime?: string;
    closeReason?: string;
    replies: FeedbackReplyVO[];
}
/** 反馈回复VO */
interface FeedbackReplyVO {
    id: number;
    feedbackId: number;
    replierId: number;
    replierName: string;
    replierType: ReplierType;
    content: string;
    replyType?: FeedbackReplyType;
    attachments?: string[];
    createTime: string;
}
/** 反馈补充说明表单 */
interface FeedbackSupplementForm {
    content: string;
    attachments?: string[];
}
/** 反馈回复表单 */
interface FeedbackReplyForm {
    content: string;
    replyType?: FeedbackReplyType;
    attachments?: string[];
}
/** 反馈分配表单 */
interface FeedbackAssignForm {
    assigneeId: number;
}
/** 反馈关闭表单 */
interface FeedbackCloseForm {
    closeReason: string;
}
/** 评价统计VO */
interface RatingStatsVO {
    totalRatings: number;
    averageRating: number;
    ratingDistribution: Record<number, number>;
    positiveTagRanking: Array<{
        tag: string;
        count: number;
    }>;
    negativeTagRanking: Array<{
        tag: string;
        count: number;
    }>;
    modelStats: Array<{
        /** 图像模型标识（统一模型规范 slug） */
        modelId: string;
        modelName: string;
        averageRating: number;
        totalRatings: number;
        lowRatingRate: number;
    }>;
}
/** 反馈统计VO */
interface FeedbackStatsVO {
    totalFeedback: number;
    typeDistribution: Record<FeedbackType, number>;
    moduleDistribution: Array<{
        module: string;
        count: number;
    }>;
    statusDistribution: Record<FeedbackStatus, number>;
    averageResponseTime: number;
    averageCloseTime: number;
    topKeywords: Array<{
        keyword: string;
        count: number;
    }>;
}

declare class FeedbackAPI {
    /** 用户端：提交评分 */
    static createRating(data: RatingCreateForm): Promise<{
        id: number;
    }>;
    /** 用户端：修改评分 */
    static updateRating(id: number, data: RatingCreateForm): Promise<any>;
    /** 用户端：我的评价列表 */
    static listMyRatings(queryParams: {
        pageNum?: number;
        pageSize?: number;
    }): Promise<PageResult<MyRatingVO[]>>;
    /** 用户端：按处理记录查评价 */
    static getRatingByPrediction(predictionLogId: number): Promise<RatingDetailVO | undefined>;
    /** 后台：评价分页列表 */
    static listRatings(queryParams: RatingQuery): Promise<PageResult<RatingPageVO[]>>;
    /** 后台：隐藏评价 */
    static hideRating(id: number): Promise<any>;
    /** 后台：回复评价 */
    static replyRating(id: number, content: string): Promise<any>;
    /** 后台：评价统计 */
    static getRatingStats(startTime?: string, endTime?: string): Promise<RatingStatsVO>;
    /** 用户端：提交反馈 */
    static createFeedback(data: FeedbackCreateForm): Promise<{
        id: number;
    }>;
    /** 用户端：我的反馈列表 */
    static listMyFeedback(queryParams: {
        pageNum?: number;
        pageSize?: number;
    }): Promise<PageResult<FeedbackPageVO[]>>;
    /** 用户端/后台：反馈详情 */
    static getFeedbackDetail(id: number): Promise<FeedbackDetailVO>;
    /** 用户端：补充说明 */
    static supplementFeedback(id: number, data: FeedbackSupplementForm): Promise<any>;
    /** 后台：反馈分页列表 */
    static listFeedback(queryParams: FeedbackQuery): Promise<PageResult<FeedbackPageVO[]>>;
    /** 后台：分配处理人 */
    static assignFeedback(id: number, data: FeedbackAssignForm): Promise<any>;
    /** 后台：回复反馈 */
    static replyFeedback(id: number, data: FeedbackReplyForm): Promise<any>;
    /** 后台：关闭反馈 */
    static closeFeedback(id: number, data: FeedbackCloseForm): Promise<any>;
    /** 后台：设置反馈标签 */
    static updateFeedbackTags(id: number, tags: string[]): Promise<any>;
    /** 后台：反馈统计 */
    static getFeedbackStats(startTime?: string, endTime?: string): Promise<FeedbackStatsVO>;
}

interface FileQuery extends PageQuery {
    keywords?: string;
}
/**
 * 文件信息
 */
interface FileInfo {
    /** 文件 ID */
    id: number;
    /** 文件原始名称 */
    name: string;
    /** 文件类型（扩展名） */
    type?: string;
    /** 文件大小（格式化显示，如 "2.44MB"） */
    size?: string;
    /** 文件大小（原始字节数） */
    sizeBytes?: number;
    /** 文件访问 URL（运行时动态生成，完整地址） */
    url: string;
    /** 文件存储对象名（与环境无关） */
    objectName?: string;
    /** 存储后端标识（minio / local / nginx-static） */
    storage?: string;
    /** 文件 MD5 值 */
    md5?: string;
    /** 创建时间 */
    createTime?: string;
}

declare class FileAPI {
    /**
     * 文件上传检查（MD5秒传）
     *
     * @param md5 文件md5
     * @returns Promise<FileInfo | null> 文件已存在则返回文件信息，否则返回 null
     */
    static uploadCheck(md5: string): Promise<FileInfo | null>;
    /**
     * 上传文件
     *
     * @param file
     * @param onUploadProgress 上传进度回调
     */
    static upload(file: File, onUploadProgress?: (progressEvent: {
        loaded: number;
        total?: number;
    }) => void): Promise<FileInfo>;
    /**
     * 删除文件（通过文件ID）
     *
     * @param fileId 文件ID
     */
    static deleteById(fileId: number): Promise<void>;
    /**
     * 文件分页查询
     *
     * @param query 查询参数
     */
    static getPage(query?: FileQuery): Promise<PageResult<FileInfo[]>>;
    /**
     * 获取文件详情
     *
     * @param fileId 文件ID
     */
    static getById(fileId: number): Promise<FileInfo>;
    /**
     * 下载文件（返回 Blob，适用于浏览器端下载）
     *
     * @param objectName 文件存储对象名
     */
    static download(objectName: string): Promise<Blob>;
}

/** 历史记录创建表单 */
interface HistoryForm {
    originalImageUrl?: string;
    originalThumbnailUrl?: string;
    resultImageUrl?: string;
    resultThumbnailUrl?: string;
    /** 图像模型标识（统一模型规范 slug） */
    modelId?: string;
    modelName?: string;
    modelParams?: string;
    /** 处理耗时（毫秒）；由图像任务的 time（秒）写入时需 ×1000 */
    processingTime?: number;
    status?: number;
    inputSource?: string;
}
/** 历史记录查询参数（收藏状态由收藏管理模块 /api/v1/favorites 维护，不在此接口） */
interface HistoryQuery extends PageQuery {
    status?: number;
    inputSource?: string;
    /** 关键词（模糊匹配模型名称/原图地址） */
    keywords?: string;
}
/** 历史记录视图对象 */
interface InputHistoryVO {
    id: number;
    originalImageUrl?: string;
    originalThumbnailUrl?: string;
    resultImageUrl?: string;
    resultThumbnailUrl?: string;
    /** 图像模型标识（统一模型规范 slug） */
    modelId?: string;
    modelName?: string;
    modelParams?: string;
    /** 处理耗时（毫秒）；与图像任务/评估的 time（秒）不同单位 */
    processingTime?: number;
    status?: number;
    inputSource?: string;
    createTime?: string;
}

declare class ImageInputHistoryAPI {
    /** 分页查询历史记录 */
    static getPage(query?: HistoryQuery): Promise<PageResult<InputHistoryVO[]>>;
    /** 获取历史记录详情 */
    static getById(id: number): Promise<InputHistoryVO>;
    /** 创建历史记录 */
    static create(data: HistoryForm): Promise<number>;
    /** 删除单条历史记录 */
    static deleteById(id: number): Promise<any>;
    /** 批量删除历史记录 */
    static batchDelete(ids: number[]): Promise<number>;
    /** 清空当前用户所有历史记录 */
    static clearAll(): Promise<number>;
}

/**
 * 导出请求参数（GET 查询参数或 POST 请求体）
 */
interface ExportRequest {
    /** 文件格式：excel(默认) / csv */
    format?: "excel" | "csv";
    /** 是否强制异步：true / false / 不传(自动判断) */
    async?: boolean;
    /** 导出字段列表，不传则导出全部字段 */
    fields?: string[];
    /** 模块特定查询参数（如 keywords/status 等） */
    [key: string]: unknown;
}
/**
 * 异步导出任务创建结果
 */
type ExportResult = {
    taskId: string;
    /** 任务状态（1=PENDING，与后端 TaskStatusEnum 对齐） */
    status: 1;
    estimatedCount: number;
};
/**
 * 导入请求参数（除 file 外的额外参数）
 */
interface ImportRequest {
    /** 导入模式：all(全量,默认) / partial(部分) */
    mode?: "all" | "partial";
    /** 是否异步：true / false / 不传(数据量>1000行自动异步) */
    async?: boolean;
    /** 模块特定参数（如用户导入的 deptId） */
    [key: string]: unknown;
}
/**
 * 同步导入结果
 */
interface ImportResult {
    totalRows: number;
    successCount: number;
    failureCount: number;
    skippedCount: number;
    errors: ImportError[];
    errorReportUrl?: string | null;
}
/**
 * 异步导入任务创建结果
 */
interface ImportTaskResult {
    taskId: string;
    /** 任务状态（1=PENDING，与后端 TaskStatusEnum 对齐） */
    status: 1;
}
/**
 * 导入错误明细
 */
interface ImportError {
    /** 行号（从 1 开始） */
    row: number;
    /** 出错字段名 */
    field?: string;
    /** 错误描述 */
    message: string;
}
/**
 * 支持导出的模块
 */
type ExportModule = "user" | "role" | "dept" | "menu" | "dict" | "dataset";
/**
 * 支持导入的模块（数据集不支持导入）
 */
type ImportModule = "user" | "role" | "dept" | "menu" | "dict";

/**
 * ImportExportAPI —— 通用导入导出端点（/api/v1/{module}/_export、_import、template）
 */
declare class ImportExportAPI {
    /**
     * 简单查询条件导出（GET）
     *
     * - 同步模式：返回 Blob（文件流）
     * - 异步模式：返回 ExportResult（含 taskId）
     *
     * @param module 模块标识
     * @param params 查询参数（含 format/async/fields 及模块特定筛选条件）
     */
    static export(module: ExportModule, params: ExportRequest): Promise<Blob | ExportResult>;
    /**
     * 复杂查询条件导出（POST 请求体）
     *
     * - 同步模式：返回 Blob（文件流）
     * - 异步模式：返回 ExportResult（含 taskId）
     *
     * @param module 模块标识
     * @param data 查询参数（请求体传递）
     */
    static exportByPost(module: ExportModule, data: ExportRequest): Promise<Blob | ExportResult>;
    /**
     * 导入数据
     *
     * - 同步模式：返回 ImportResult（含成功/失败统计）
     * - 异步模式：返回 ImportTaskResult（含 taskId）
     *
     * @param module 模块标识
     * @param params 导入参数（mode/async 及模块特定参数如 deptId）
     * @param file 上传的 Excel/CSV 文件
     */
    static import(module: ImportModule, params: ImportRequest, file: File): Promise<ImportResult | ImportTaskResult>;
    /**
     * 下载导入模板
     *
     * @param module 模块标识
     * @param format 文件格式：excel(默认) / csv
     */
    static downloadTemplate(module: ImportModule, format?: "excel" | "csv"): Promise<Blob>;
}

/** 订单状态(pending:待支付;paid:已支付;completed:已完成;cancelled:已取消;refunding:退款中;refunded:已退款) */
type OrderStatus = "pending" | "paid" | "completed" | "cancelled" | "refunding" | "refunded";
/** 支付方式 */
type PayMethod = "wechat" | "alipay" | "balance" | "combined";
/** 退款状态(refunding:退款中;refunded:退款成功;refund_failed:退款失败) */
type RefundStatus = "refunding" | "refunded" | "refund_failed";
/** 商品类型(vip:会员卡;credit:积分卡) */
type OrderPackageType = "vip" | "credit";
/** 售后原因类型 */
type RefundReasonType = "after_sale" | "force_majeure" | "merchant" | "other";
/** 订单创建表单 */
interface OrderCreateForm {
    packageId: number;
    couponId?: number;
    payMethod: PayMethod;
    balanceAmount?: number;
}
/** 余额账户VO */
interface BalanceAccountVO {
    balance: number;
    frozenBalance: number;
}
/** 余额退款表单 */
interface BalanceRefundForm {
    orderId?: number;
    amount?: number;
}
/** 余额退款审核表单（后台） */
interface BalanceRefundAuditForm {
    remark: string;
    /** 原路退回渠道，无法原路由管理员指定 */
    channel?: "wechat" | "alipay";
}
/** 余额充值表单 */
interface RechargeCreateForm {
    /** 充值金额(分) */
    amount: number;
    payMethod: "wechat" | "alipay";
}
/** 余额充值结果 */
interface RechargeResult {
    rechargeNo: string;
    payMethod: "wechat" | "alipay";
    payUrl?: string;
    qrCode?: string;
}
/** 订单查询参数（用户端） */
interface MyOrderQuery extends PageQuery {
    status?: OrderStatus;
}
/** 订单查询参数（后台） */
interface OrderQuery extends PageQuery {
    orderNo?: string;
    keywords?: string;
    status?: OrderStatus;
    packageType?: OrderPackageType;
    payMethod?: PayMethod;
    amountMin?: number;
    amountMax?: number;
    paidTimeStart?: string;
    paidTimeEnd?: string;
}
/** 支付请求 */
interface PayRequest {
    payMethod: PayMethod;
    /** 组合支付时指定的第三方渠道（组合支付必填） */
    channel?: "wechat" | "alipay";
    /** 组合支付时余额部分金额(分) */
    balanceAmount?: number;
}
/** 支付结果 */
interface PayResult {
    orderNo: string;
    payMethod: PayMethod;
    payUrl?: string;
    qrCode?: string;
    paid: boolean;
}
/** 退款申请表单 */
interface RefundApplyForm {
    /** 售后原因类型：after_sale 售后问题 / force_majeure 不可抗原因 / merchant 商家原因 / other 其他 */
    reasonType: RefundReasonType;
    /** 补充说明，非空时以 reasonType + ":" + customReason 拼接写入 */
    customReason?: string;
}
/** 退款审核表单 */
interface RefundAuditForm {
    approved: boolean;
    remark: string;
}
/** 退款记录查询参数 */
interface RefundQuery extends PageQuery {
    orderNo?: string;
    keywords?: string;
    status?: RefundStatus;
    reasonType?: RefundReasonType;
    applyTimeStart?: string;
    applyTimeEnd?: string;
}
/** 自动续费配置表单 */
interface AutoRenewConfigForm {
    packageId: number;
    payMethod: PayMethod;
    enabled: boolean;
}
/** 自动续费配置VO */
interface AutoRenewConfigVO {
    userId: number;
    packageId: number;
    packageName: string;
    payMethod: PayMethod;
    enabled: boolean;
    nextRenewTime?: string;
    failCount: number;
    closeReason?: string;
}
/** 订单列表VO（用户端） */
interface MyOrderVO {
    id: number;
    orderNo: string;
    packageName: string;
    packageLevel: string;
    packageType: OrderPackageType;
    creditAmount?: number;
    payableAmount: number;
    paidAmount: number;
    payMethod?: PayMethod;
    status: OrderStatus;
    createTime: string;
    paidTime?: string;
    packageExpireTime?: string;
}
/** 订单列表VO（后台） */
interface OrderPageVO extends MyOrderVO {
    userId: number;
    username: string;
    originalPrice: number;
    discountAmount: number;
    couponAmount: number;
}
/** 支付流水VO */
interface PaymentRecordVO {
    id: number;
    paymentNo: string;
    channel: PayMethod;
    amount: number;
    status: number;
    callbackTime?: string;
    createTime: string;
}
/** 退款记录VO */
interface RefundRecordVO {
    id: number;
    refundNo: string;
    orderId: number;
    orderNo: string;
    userId: number;
    username: string;
    refundAmount: number;
    reasonType: RefundReasonType;
    reason: string;
    usedDays?: number;
    usedCredits?: number;
    status: RefundStatus;
    channel?: PayMethod;
    channelRefundNo?: string;
    applyTime: string;
    auditTime?: string;
    auditorId?: number;
    auditRemark?: string;
    refundTime?: string;
    errorMessage?: string;
}
/** 订单详情VO */
interface OrderDetailVO extends OrderPageVO {
    balanceAmount?: number;
    expireTime: string;
    effectiveTime?: string;
    cancelReason?: string;
    isAutoRenew: number;
    paymentRecords?: PaymentRecordVO[];
    refundRecord?: RefundRecordVO;
}
/** 订单统计VO */
interface OrderStatsVO {
    totalOrders: number;
    totalRevenue: number;
    totalRefund: number;
    refundRate: number;
    statusDistribution: Record<OrderStatus, number>;
    payMethodDistribution: Record<PayMethod, number>;
    packageTypeDistribution: Array<{
        packageType: OrderPackageType;
        count: number;
        revenue: number;
    }>;
    refundReasonDistribution: Record<RefundReasonType, number>;
    packageDistribution: Array<{
        packageId: number;
        packageName: string;
        count: number;
        revenue: number;
    }>;
    dailyStats: Array<{
        date: string;
        count: number;
        revenue: number;
    }>;
}

/** 会员等级枚举 */
type MemberLevelCode = "level_0" | "level_1" | "level_2" | "level_3";
/** 等级来源 */
type MemberLevelSource = "growth" | "purchase" | "admin";
/** 成长值变动类型 */
type GrowthChangeType = "process" | "evaluate" | "rating" | "sign_in" | "sign_in_bonus" | "consume" | "refund_deduct" | "admin_adjust" | "ai_consume";
/** 会员状态(1:正常;0:冻结) */
type MemberStatus = 0 | 1;
/** 会员查询参数 */
interface MemberQuery extends PageQuery {
    keywords?: string;
    levelCode?: MemberLevelCode;
    status?: MemberStatus;
    expireTimeStart?: string;
    expireTimeEnd?: string;
    growthMin?: number;
    growthMax?: number;
}
/** 成长值流水查询参数 */
interface GrowthLogQuery extends PageQuery {
    changeType?: GrowthChangeType;
    startTime?: string;
    endTime?: string;
}
/** 等级调整表单 */
interface MemberLevelAdjustForm {
    levelCode: MemberLevelCode;
    expireTime?: string;
    reason: string;
}
/** 成长值调整表单 */
interface MemberGrowthAdjustForm {
    changeValue: number;
    reason: string;
}
/** 会员状态变更表单 */
interface MemberStatusForm {
    status: MemberStatus;
    reason?: string;
}
/** 权益配置表单 */
interface BenefitForm {
    levelName?: string;
    growthMin?: number;
    growthMax?: number;
    monthlyDehazeQuota?: number;
    monthlyDerainQuota?: number;
    monthlyDesnowQuota?: number;
    monthlyLowlightQuota?: number;
    monthlySuperResolutionQuota?: number;
    monthlyDenoiseQuota?: number;
    monthlyInpaintQuota?: number;
    monthlyEvaluateQuota?: number;
    aiCreditsDaily?: number;
    aiCreditsMonthly?: number;
    multimodalLimit?: number;
    /** 同时在线设备数上限（登录超限踢最早会话） */
    maxDevices?: number;
    vipGiftCredits?: number;
    historyRetention?: number;
    batchLimit?: number;
    priority?: number;
    advancedParams?: number;
    hdExport?: number;
    reportExport?: number;
    batchDownload?: number;
    sort?: number;
    status?: number;
}
/** 权益配置VO */
interface BenefitVO {
    levelCode: MemberLevelCode;
    levelName: string;
    growthMin: number;
    growthMax: number;
    monthlyDehazeQuota: number;
    monthlyDerainQuota: number;
    monthlyDesnowQuota: number;
    monthlyLowlightQuota: number;
    monthlySuperResolutionQuota: number;
    monthlyDenoiseQuota: number;
    monthlyInpaintQuota: number;
    monthlyEvaluateQuota: number;
    aiCreditsDaily: number;
    aiCreditsMonthly: number;
    multimodalLimit: number;
    /** 同时在线设备数上限（登录超限踢最早会话） */
    maxDevices: number;
    vipGiftCredits: number;
    historyRetention: number;
    batchLimit: number;
    priority: number;
    advancedParams: number;
    hdExport: number;
    reportExport: number;
    batchDownload: number;
    sort: number;
    status: number;
}
/** 会员信息VO（用户端profile） */
interface MemberProfileVO {
    userId: number;
    username: string;
    nickname: string;
    avatar?: string;
    levelCode: MemberLevelCode;
    levelSource: MemberLevelSource;
    levelName: string;
    growthValue: number;
    nextLevelGrowth?: number;
    progressPercent: number;
    expireTime?: string;
    monthlyUsed: number;
    benefits: BenefitVO;
    status: MemberStatus;
}
/** 会员分页VO */
interface MemberPageVO {
    userId: number;
    username: string;
    nickname: string;
    levelCode: MemberLevelCode;
    levelName: string;
    growthValue: number;
    monthlyUsed: number;
    expireTime?: string;
    status: MemberStatus;
    becomeMemberTime?: string;
}
/** 成长值流水VO */
interface GrowthLogVO {
    id: number;
    changeType: GrowthChangeType;
    changeValue: number;
    balance: number;
    relatedId?: string;
    reason?: string;
    operatorId?: number;
    createTime: string;
}
/** 签到结果VO */
interface SignInResultVO {
    signDate: string;
    continuousDays: number;
    growthValue: number;
    bonusGrowth: number;
}
/** 签到日历VO */
interface SignInCalendarVO {
    signDates: string[];
    continuousDays: number;
    totalDays: number;
}
/** 会员详情VO（后台） */
interface MemberDetailVO extends MemberProfileVO {
    totalConsumption: number;
    becomeMemberTime?: string;
    frozenReason?: string;
    frozenTime?: string;
    quotaResetMonth?: number;
}
/** 权益概览-图像任务类型 */
type BenefitTaskType = "dehaze" | "derain" | "desnow" | "lowlight" | "super_resolution" | "denoise" | "inpaint";
/** 权益概览-图像任务明细 */
interface BenefitTaskDetailVO {
    taskType: BenefitTaskType;
    quota: number;
    used: number;
    remaining: number;
}
/** 权益概览-服务类目聚合 */
interface BenefitCategoryVO {
    remaining: number;
    details?: BenefitTaskDetailVO[];
}
/** 权益概览VO（当前用户会员权益汇总） */
interface BenefitSummaryVO {
    imageCategory: BenefitCategoryVO;
    evaluateCategory: BenefitCategoryVO;
    aiCategory: {
        creditsBalance: number;
        todayUsed: number;
        dailyLimit: number;
        monthlyLimit: number;
    };
}
/** 会员操作审计动作 */
type MemberAuditAction = "level_change" | "growth_change" | "status_change";
/** 操作日志VO（管理端详情页签，Mongo 审计日志） */
interface MemberAuditLogVO {
    id: string;
    operatorId: number;
    action: MemberAuditAction;
    module: string;
    beforeValue?: Record<string, unknown>;
    afterValue?: Record<string, unknown>;
    ip?: string;
    createTime: string;
}
/** 试用开通状态VO */
interface TrialStatusVO {
    showTrialEntry: boolean;
    trialDays: number;
    trialCredits: number;
    voucherActivated: boolean;
    voucherExpireTime?: string;
    aiTrialCreditsBalance: number;
    newUserExclusiveAvailable: boolean;
    paidMembership: boolean;
}

declare class MemberAPI {
    /** 当前用户会员信息 */
    static getProfile(): Promise<MemberProfileVO>;
    /** 成长值变动明细 */
    static getGrowthLogs(queryParams: GrowthLogQuery): Promise<PageResult<GrowthLogVO[]>>;
    /** 每日签到 */
    static signIn(): Promise<SignInResultVO>;
    /** 签到日历 */
    static getSignInCalendar(year: number, month: number): Promise<SignInCalendarVO>;
    /** 后台：会员分页列表 */
    static getPage(queryParams: MemberQuery): Promise<PageResult<MemberPageVO[]>>;
    /** 后台：会员详情 */
    static getDetail(userId: number): Promise<MemberDetailVO>;
    /** 后台：等级调整 */
    static adjustLevel(userId: number, data: MemberLevelAdjustForm): Promise<any>;
    /** 后台：成长值调整 */
    static adjustGrowth(userId: number, data: MemberGrowthAdjustForm): Promise<any>;
    /** 后台：冻结/解冻 */
    static updateStatus(userId: number, data: MemberStatusForm): Promise<any>;
    /** 当前用户会员权益汇总（含 AI 功能限额明细） */
    static getBenefitSummary(): Promise<BenefitSummaryVO>;
    /** 当前用户试用开通状态 */
    static getTrialStatus(): Promise<TrialStatusVO>;
    /** 后台：权益配置列表 */
    static listBenefits(): Promise<BenefitVO[]>;
    /** 后台：修改权益配置 */
    static updateBenefit(levelCode: string, data: BenefitForm): Promise<any>;
    /** 后台：会员成长值流水 */
    static getAdminGrowthLogs(userId: number, queryParams: GrowthLogQuery): Promise<PageResult<GrowthLogVO[]>>;
    /** 后台：会员消费记录（订单列表 VO） */
    static getConsumptionRecords(userId: number, queryParams: MyOrderQuery): Promise<PageResult<MyOrderVO[]>>;
    /** 后台：会员本月权益使用明细 */
    static getBenefitUsage(userId: number): Promise<BenefitSummaryVO>;
    /** 后台：会员操作日志（Mongo 审计日志） */
    static getOperationLogs(userId: number, queryParams: PageQuery): Promise<PageResult<MemberAuditLogVO[]>>;
}

/**
 * 菜单类型枚举
 */
declare enum MenuTypeEnum {
    /**
     * 目录
     */
    CATALOG = "CATALOG",
    /**
     * 菜单
     */
    MENU = "MENU",
    /**
     * 按钮
     */
    BUTTON = "BUTTON",
    /**
     * 外链
     */
    EXTLINK = "EXTLINK"
}

/**
 * 菜单查询参数类型
 */
interface MenuQuery {
    keywords?: string;
    perm?: string;
    path?: string;
    /**
     * 菜单类型查询参数，后端接收整数（1=菜单；2=目录；3=外链；4=按钮）
     */
    type?: number;
    visible?: number;
}
/**
 * 菜单视图对象类型
 */
interface MenuVO {
    /**
     * 子菜单
     */
    children?: MenuVO[];
    /**
     * 组件路径
     */
    component?: string;
    /**
     * ICON
     */
    icon?: string;
    /**
     * 菜单ID
     */
    id?: number;
    /**
     * 菜单名称
     */
    name?: string;
    /**
     * 父菜单ID
     */
    parentId?: number;
    /**
     * 路由路径
     */
    path?: string;
    /**
     * 按钮权限标识
     */
    perm?: string;
    /**
     * 系统预置标识(1:预置;0:普通)
     */
    isPreset?: number;
    /**
     * 跳转路径
     */
    redirect?: string;
    /**
     * 菜单排序(数字越小排名越靠前)
     */
    sort?: number;
    /**
     * 菜单类型
     */
    type?: MenuTypeEnum;
    /**
     * 菜单是否可见(1:显示;0:隐藏)
     */
    visible?: number;
}
/**
 * 菜单表单对象类型
 */
interface MenuForm {
    /**
     * 菜单ID
     */
    id?: number;
    /**
     * 父菜单ID
     */
    parentId?: number;
    /**
     * 菜单名称
     */
    name?: string;
    /**
     * 菜单是否可见(1:是;0:否;)
     */
    visible: number;
    icon?: string;
    /**
     * 排序
     */
    sort: number;
    /**
     * 组件路径
     */
    component?: string;
    /**
     * 路由路径
     */
    path?: string;
    /**
     * 跳转路由路径
     */
    redirect?: string;
    /**
     * 菜单类型
     */
    type: MenuTypeEnum;
    /**
     * 权限标识
     */
    perm?: string;
    /**
     * 【菜单】是否开启页面缓存
     */
    keepAlive?: number;
    /**
     * 【目录】只有一个子路由是否始终显示
     */
    alwaysShow?: number;
    /**
     * 系统预置标识(1:预置;0:普通)，仅表单回显读取，不接受写入
     */
    isPreset?: number;
}
/**
 * RouteVO，路由对象
 */
interface RouteVO {
    /**
     * 子路由列表（叶子节点为 null）
     */
    children?: RouteVO[];
    /**
     * 组件路径（"Layout" 表示布局组件，其余为 src/views 下的页面路径）
     */
    component?: string;
    meta?: Meta;
    /**
     * 路由名称
     */
    name?: string;
    /**
     * 路由路径
     */
    path?: string;
    /**
     * 跳转链接
     */
    redirect?: string;
}
/**
 * Meta，路由属性类型
 */
interface Meta {
    /**
     * 【目录】只有一个子路由是否始终显示
     */
    alwaysShow?: boolean;
    /**
     * 是否隐藏(true-是 false-否)
     */
    hidden?: boolean;
    /**
     * ICON
     */
    icon?: string;
    /**
     * 【菜单】是否开启页面缓存
     */
    keepAlive?: boolean;
    /**
     * 拥有路由权限的角色编码
     */
    roles?: string[];
    /**
     * 路由title
     */
    title?: string;
}

declare class MenuAPI {
    /**
     * 获取路由列表
     */
    static getRoutes(): Promise<RouteVO[]>;
    /**
     * 获取菜单树形列表
     *
     * @param queryParams
     */
    static getList(queryParams: MenuQuery): Promise<MenuVO[]>;
    /**
     * 获取菜单下拉数据源
     */
    static getOptions(): Promise<OptionType[]>;
    /**
     * 获取菜单表单数据
     *
     * @param id
     */
    static getFormData(id: number): Promise<MenuForm>;
    /**
     * 添加菜单
     *
     * @param data
     * @returns void (后端不返回创建的菜单ID)
     */
    static add(data: MenuForm): Promise<void>;
    /**
     * 修改菜单
     *
     * @param id
     * @param data
     */
    static update(id: number, data: MenuForm): Promise<any>;
    /**
     * 修改菜单显示状态
     *
     * @param menuId
     * @param visible
     */
    static updateVisible(menuId: number, visible: number): Promise<any>;
    /**
     * 删除菜单（支持批量，路径参数逗号分隔）
     *
     * @param ids 菜单ID字符串，多个以英文逗号(,)分割
     */
    static deleteByIds(ids: string): Promise<any>;
}

interface MessageQuery extends PageQuery {
    type?: string;
    readStatus?: number;
}
interface MessageSearchQuery extends PageQuery {
    keyword: string;
}
interface MessageVO {
    id: number;
    type: string;
    typeLabel: string;
    title: string;
    summary?: string;
    content?: string;
    priority: number;
    readStatus: number;
    senderType: number;
    readTime?: string;
    jumpUrl?: string;
    extra?: Record<string, any>;
    createTime: string;
}
interface UnreadCountVO {
    count: number;
}
interface ReadAllResult {
    affectedCount: number;
}
interface NotificationSettings {
    pushEnabled: boolean;
    dndEnabled: boolean;
    dndStart: string;
    dndEnd: string;
    preferences: {
        typeChannels: Record<string, {
            push: boolean;
        }>;
        moduleSwitches: Record<string, boolean>;
    };
}
interface NotificationSettingsForm {
    pushEnabled?: boolean;
    dndEnabled?: boolean;
    dndStart?: string;
    dndEnd?: string;
    preferences?: {
        typeChannels?: Record<string, {
            push: boolean;
        }>;
        moduleSwitches?: Record<string, boolean>;
    };
}
interface AnnouncementQuery extends PageQuery {
    title?: string;
    type?: string;
    status?: number;
}
interface AnnouncementVO {
    id: number;
    title: string;
    content?: string;
    type: string;
    typeLabel?: string;
    importance: number;
    importanceLabel?: string;
    targetScope: string;
    targetScopeLabel?: string;
    targetParams?: Record<string, any>;
    status: number;
    statusLabel?: string;
    sendTime?: string;
    expireTime?: string;
    sentCount?: number;
    createTime: string;
    updateTime?: string;
    createBy?: number;
}
interface AnnouncementForm {
    title: string;
    content: string;
    type: string;
    importance: number;
    targetScope: string;
    targetParams?: Record<string, any>;
    sendTime?: string;
    expireTime?: string;
}
interface AnnouncementSendResult {
    sentCount: number;
}
interface MessageTemplateQuery extends PageQuery {
    name?: string;
    type?: string;
    status?: number;
}
interface MessageTemplateVO {
    id: number;
    code: string;
    name: string;
    type: string;
    titleTemplate: string;
    contentTemplate?: string;
    priority: number;
    channels?: Record<string, boolean>;
    variables?: {
        name: string;
        desc: string;
    }[];
    status: number;
    createTime: string;
    updateTime?: string;
}
interface MessageTemplateForm {
    name?: string;
    titleTemplate?: string;
    contentTemplate?: string;
    priority?: number;
    channels?: Record<string, boolean>;
    status?: number;
}
interface MessageSendRequest {
    templateCode?: string;
    type: string;
    title?: string;
    content?: string;
    recipientIds: number[];
    bizModule?: string;
    bizId?: string;
    priority?: number;
    jumpUrl?: string;
    variables?: Record<string, string>;
    extra?: Record<string, any>;
}
interface MessageSendResult {
    messageIds: number[];
}

declare class MessageAPI {
    static getPage(queryParams?: MessageQuery): Promise<PageResult<MessageVO[]>>;
    static getUnreadCount(): Promise<UnreadCountVO>;
    static getDetail(id: number): Promise<MessageVO>;
    static markRead(id: number): Promise<any>;
    static markAllRead(type?: string): Promise<ReadAllResult>;
    static deleteByIds(ids: string): Promise<any>;
    static search(queryParams: MessageSearchQuery): Promise<PageResult<MessageVO[]>>;
    static send(data: MessageSendRequest): Promise<MessageSendResult>;
}
declare class AnnouncementAPI {
    static getPage(queryParams?: AnnouncementQuery): Promise<PageResult<AnnouncementVO[]>>;
    static create(data: AnnouncementForm): Promise<{
        id: number;
    }>;
    static getDetail(id: number): Promise<AnnouncementVO>;
    static update(id: number, data: Partial<AnnouncementForm>): Promise<any>;
    static deleteById(id: number): Promise<any>;
    static send(id: number): Promise<AnnouncementSendResult>;
    static cancel(id: number): Promise<any>;
}
declare class MessageTemplateAPI {
    static getPage(queryParams?: MessageTemplateQuery): Promise<PageResult<MessageTemplateVO[]>>;
    static getDetail(id: number): Promise<MessageTemplateVO>;
    static update(id: number, data: MessageTemplateForm): Promise<any>;
}
declare class NotificationSettingAPI {
    static get(): Promise<NotificationSettings>;
    static update(data: NotificationSettingsForm): Promise<any>;
}

/**
 * 评估任务状态（使用整数）
 * - 1: PROCESSING 处理中
 * - 2: COMPLETED 已完成
 * - 3: FAILED 失败
 */
type EvalTaskStatus = 1 | 2 | 3;
/** 评估请求（Python 事实源仅接受 URL，不支持文件 ID） */
interface EvaluationForm {
    /** 图像模型标识（统一模型规范 slug） */
    modelId: string;
    /** 预测结果图片 URL */
    predUrl: string;
    /** Ground Truth 参考图片 URL */
    gtUrl: string;
    /** 评估参数（JSON）；当前仅 Java 透传，Python 丢弃、Go 不接受该字段 */
    params?: string;
}
/**
 * 评估结果
 * - POST 返回：logId + status=processing
 * - GET 轮询：根据 status 返回不同字段
 *   - processing: 仅 logId + status
 *   - completed: 包含 metrics、time
 *   - failed: 包含 errorMessage、time
 */
interface EvaluationResultVO {
    logId?: number;
    status: EvalTaskStatus;
    metrics?: Record<string, number>;
    /** 预测图内容 MD5（completed 时返回） */
    predMd5?: string;
    /** 参考图内容 MD5（completed 时返回） */
    gtMd5?: string;
    /** 评估耗时（秒） */
    time?: number;
    errorMessage?: string;
}
/** 评估日志 */
interface EvalLogVO {
    id: number;
    /** 图像模型标识（统一模型规范 slug） */
    modelId: string;
    modelName?: string;
    predUrl?: string;
    /** 预测图内容 MD5 */
    predMd5?: string;
    gtUrl?: string;
    /** 参考图内容 MD5 */
    gtMd5?: string;
    status?: EvalTaskStatus;
    errorMessage?: string;
    result?: Record<string, number> | string;
    /** 评估耗时（秒） */
    time?: number;
    createTime?: string;
}
/** 评估指标历史 */
interface EvalMetricsVO {
    /** 日志 ID */
    id: number;
    /** 图像模型标识（统一模型规范 slug） */
    modelId: string;
    modelName?: string;
    /** 预测文件 URL */
    predUrl?: string;
    /** 参考图片 URL */
    gtUrl?: string;
    /** 评估指标结果（PSNR/SSIM 等） */
    metrics?: Record<string, number>;
    /** 评估耗时（秒） */
    time?: number;
    /** 任务状态 */
    status?: EvalTaskStatus;
    /** 失败错误信息 */
    errorMessage?: string;
    createTime?: string;
}
/** 评估日志查询 */
interface EvalLogQuery extends PageQuery {
    /** 按图像模型标识筛选 */
    modelId?: string;
}
/** 参数预设表单 */
interface PresetForm {
    name: string;
    /** 关联图像模型标识（统一模型规范 slug） */
    modelId: string;
    params: string;
    /** 是否默认预设(0:否;1:是)，缺省 0 */
    isDefault?: number;
}
/** 参数预设视图对象 */
interface PresetVO {
    id: number;
    name: string;
    /** 预设类型（system-系统预设 / custom-用户自定义） */
    type: string;
    /** 关联图像模型标识（统一模型规范 slug） */
    modelId: string;
    params: string;
    userId?: number;
    /** 是否默认预设(0:否;1:是) */
    isDefault: number;
    createTime: string;
}
/** 参数预设查询 */
interface PresetQuery extends PageQuery {
    modelId?: string;
    /** 系统预设筛选（true-仅系统预设 / false-仅用户自定义 / 缺省-两者都取） */
    isSystem?: boolean;
}
/** 对比报告生成请求 */
interface CompareReportForm {
    /** 处理日志ID（报告格式固定为 HTML，无其他可选项） */
    logId: number;
}
/** 对比报告结果（异步任务） */
interface CompareReportResultVO {
    /** 异步任务ID */
    taskId: number;
    status: EvalTaskStatus;
    downloadUrl?: string;
    errorMessage?: string;
}

declare class ModelAPI {
    /** 执行效果评估（PSNR/SSIM/LPIPS等），返回 logId + status */
    static evaluate(data: EvaluationForm): Promise<EvaluationResultVO>;
    /** 查询评估任务状态 */
    static getEvalTaskStatus(taskId: number): Promise<EvaluationResultVO>;
    /**
     * 提交评估并等待结果（封装 POST + 轮询 GET）
     *
     * - POST 立即返回，若 status=2（COMPLETED）直接返回
     * - status=1（PROCESSING）时按 intervalMs 轮询 GET，直到 COMPLETED/FAILED 或超时
     *
     * 默认：间隔 2s，超时 120s
     */
    static evaluateAndWait(data: EvaluationForm, options?: PollOptions): Promise<EvaluationResultVO>;
    /** 轮询评估任务直到终态（COMPLETED=2 / FAILED=3）或超时 */
    private static pollEvalTask;
    /** 获取评估日志分页列表 */
    static getEvalLogs(query?: EvalLogQuery): Promise<PageResult<EvalLogVO[]>>;
    /** 获取评估指标历史（当前用户，仅已完成任务） */
    static getEvalMetrics(query?: EvalLogQuery): Promise<PageResult<EvalMetricsVO[]>>;
    /** 参数预设列表（系统预设 + 用户自定义） */
    static getPresets(query?: PresetQuery): Promise<PageResult<PresetVO[]>>;
    /** 创建自定义预设 */
    static createPreset(data: PresetForm): Promise<PresetVO>;
    /** 更新自定义预设 */
    static updatePreset(id: number, data: PresetForm): Promise<PresetVO>;
    /** 删除自定义预设 */
    static deletePreset(id: number): Promise<any>;
    /** 生成对比报告（异步任务） */
    static generateReport(data: CompareReportForm): Promise<CompareReportResultVO>;
    /** 查询对比报告任务状态（报告生成完成后返回下载URL） */
    static getReportStatus(taskId: number): Promise<CompareReportResultVO>;
}

declare class OrderAPI {
    /** 用户端：创建订单 */
    static create(data: OrderCreateForm): Promise<PayResult>;
    /** 用户端：我的订单列表 */
    static listMy(queryParams: MyOrderQuery): Promise<PageResult<MyOrderVO[]>>;
    /** 用户端/后台：订单详情 */
    static getDetail(orderNo: string): Promise<OrderDetailVO>;
    /** 用户端：取消订单 */
    static cancel(orderNo: string, reason: string): Promise<any>;
    /** 用户端：发起支付 */
    static pay(orderNo: string, data: PayRequest): Promise<PayResult>;
    /** 用户端：申请退款 */
    static applyRefund(orderNo: string, data: RefundApplyForm): Promise<any>;
    /** 用户端：查询余额账户（可用/冻结余额） */
    static getBalance(): Promise<BalanceAccountVO>;
    /** 用户端：余额退款 */
    static balanceRefund(data: BalanceRefundForm): Promise<any>;
    /** 后台：余额退款审核（原路退回渠道后扣减可用余额） */
    static approveBalanceRefund(refundId: number, data: BalanceRefundAuditForm): Promise<any>;
    /** 用户端：创建余额充值订单（渠道统一下单，返回支付参数） */
    static createRecharge(data: RechargeCreateForm): Promise<RechargeResult>;
    /** 用户端：修改自动续费设置 */
    static updateAutoRenewConfig(data: AutoRenewConfigForm): Promise<any>;
    /** 用户端：查询自动续费配置 */
    static getAutoRenewConfig(packageId: number): Promise<AutoRenewConfigVO>;
    /** 后台：订单分页列表 */
    static getPage(queryParams: OrderQuery): Promise<PageResult<OrderPageVO[]>>;
    /** 后台：退款审核列表 */
    static listRefunds(queryParams: RefundQuery): Promise<PageResult<RefundRecordVO[]>>;
    /** 后台：退款审核通过 */
    static approveRefund(refundId: number, data: RefundAuditForm): Promise<any>;
    /** 后台：退款审核驳回 */
    static rejectRefund(refundId: number, data: RefundAuditForm): Promise<any>;
    /** 后台：订单统计 */
    static getStats(startTime?: string, endTime?: string): Promise<OrderStatsVO>;
}

/** 会员等级（套餐关联） */
type PackageLevelCode = "level_1" | "level_2" | "level_3";
/** 计费周期 */
type PackagePeriod = "monthly" | "quarterly" | "yearly";
/** 套餐状态(1:在售;0:下架) */
type PackageStatus = 0 | 1;
/** 商品类型(vip:会员卡;credit:积分卡;创建后不可修改) */
type PackageType = "vip" | "credit";
/** 优惠券类型 */
type CouponType = "full_reduction" | "discount" | "no_threshold" | "trial";
/** 优惠券有效期类型 */
type CouponValidType = "fixed" | "relative";
/** 用户优惠券状态(1:未使用;2:已使用;3:已过期;4:已锁定) */
type UserCouponStatus = 1 | 2 | 3 | 4;
/** 套餐查询参数 */
interface PackageQuery extends PageQuery {
    name?: string;
    packageType?: PackageType;
    levelCode?: PackageLevelCode;
    period?: PackagePeriod;
    status?: PackageStatus;
    startTime?: string;
    endTime?: string;
}
/** 权益覆盖项（JSON字段） */
interface BenefitOverrides {
    monthlyDehazeQuota?: number;
    monthlyEvaluateQuota?: number;
    historyRetention?: number;
    batchLimit?: number;
    priority?: number;
    advancedParams?: number;
    hdExport?: number;
    reportExport?: number;
    batchDownload?: number;
}
/** 套餐表单（vip 卡需 levelCode/period/periodDays；credit 卡需 creditAmount） */
interface PackageForm {
    id?: number;
    name: string;
    packageType: PackageType;
    creditAmount?: number;
    levelCode?: PackageLevelCode;
    period?: PackagePeriod;
    periodDays?: number;
    originalPrice: number;
    salePrice: number;
    description?: string;
    benefitOverrides?: BenefitOverrides;
    sort?: number;
    status?: PackageStatus;
}
/** 套餐分页VO（积分卡的等级/周期/有效期字段为 null） */
interface PackagePageVO {
    id: number;
    name: string;
    packageType: PackageType;
    creditAmount?: number;
    levelCode?: PackageLevelCode;
    levelName?: string;
    period?: PackagePeriod;
    periodDays?: number;
    originalPrice: number;
    salePrice: number;
    dailyPrice: number;
    creditUnitPrice?: number;
    salesCount: number;
    status: PackageStatus;
    createTime: string;
}
/** 套餐详情VO（用户端，积分卡的等级/周期/有效期字段为 null） */
interface PackageDetailVO {
    id: number;
    name: string;
    packageType: PackageType;
    creditAmount?: number;
    creditUnitPrice?: number;
    levelCode?: PackageLevelCode;
    levelName?: string;
    period?: PackagePeriod;
    periodDays?: number;
    originalPrice: number;
    salePrice: number;
    dailyPrice: number;
    description?: string;
    benefits: Record<string, number>;
    activePromotions?: PromotionVO[];
    salesCount: number;
}
/** 在售套餐列表项：列表接口不查询促销活动，故无 activePromotions */
type PackageOnSaleVO = Omit<PackageDetailVO, "activePromotions">;
/** 价格计算结果 */
interface PriceResult {
    originalPrice: number;
    discountAmount: number;
    couponAmount: number;
    payableAmount: number;
}
/** 促销活动类型 */
type PromotionType = "discount" | "new_user" | "holiday" | "full_reduction";
/** 促销活动状态(1:启用;0:禁用) */
type PromotionStatus = 0 | 1;
/** 促销活动查询参数 */
interface PromotionQuery extends PageQuery {
    name?: string;
    type?: PromotionType;
    status?: PromotionStatus;
    startTime?: string;
    endTime?: string;
}
/** 促销活动表单 */
interface PromotionForm {
    id?: number;
    name: string;
    type: PromotionType;
    description?: string;
    startTime: string;
    endTime: string;
    activityRules?: Record<string, any>;
    newUserOnly?: number;
    status?: PromotionStatus;
}
/** 促销活动关联套餐表单 */
interface PromotionPackageForm {
    packageIds: number[];
}
/** 促销活动VO */
interface PromotionVO {
    id: number;
    name: string;
    type: PromotionType;
    description?: string;
    startTime: string;
    endTime: string;
    activityRules?: Record<string, any>;
    newUserOnly: number;
    status: number;
}
/** 优惠券表单 */
interface CouponForm {
    id?: number;
    name: string;
    type: CouponType;
    faceValue: number;
    threshold?: number;
    validType: CouponValidType;
    validStart?: string;
    validEnd?: string;
    validDays?: number;
    totalQty: number;
    perUserLimit: number;
    /** 适用商品：商品ID或商品类型（NULL/空表示全部适用） */
    applicableScope?: Array<number | PackageType>;
    status?: number;
}
/** 优惠券查询参数 */
interface CouponQuery extends PageQuery {
    name?: string;
    type?: CouponType;
    status?: number;
}
/** 优惠券模板VO */
interface CouponVO {
    id: number;
    name: string;
    type: CouponType;
    faceValue: number;
    threshold?: number;
    validType: CouponValidType;
    validStart?: string;
    validEnd?: string;
    validDays?: number;
    totalQty: number;
    issuedQty: number;
    usedQty: number;
    perUserLimit: number;
    /** 适用商品：商品ID或商品类型（NULL/空表示全部适用） */
    applicableScope?: Array<number | PackageType>;
    status: number;
    createTime: string;
}
/** 用户优惠券VO */
interface UserCouponVO {
    id: number;
    couponId: number;
    couponName: string;
    type: CouponType;
    faceValue: number;
    threshold?: number;
    status: UserCouponStatus;
    receiveTime: string;
    expireTime?: string;
    usedTime?: string;
    usedOrderId?: number;
    /** 适用商品：商品ID或商品类型（NULL/空表示全部适用） */
    applicableScope?: Array<number | PackageType>;
}
/** 批量发放请求 */
interface CouponBatchDistributeForm {
    couponId: number;
    targetScope: "all" | "level" | "users";
    levelCodes?: string[];
    userIds?: number[];
}
/** 销售统计VO */
interface SalesStatsVO {
    totalSales: number;
    totalRevenue: number;
    typeStats: Array<{
        packageType: PackageType;
        packageTypeName: string;
        salesCount: number;
        revenue: number;
    }>;
    packageStats: Array<{
        packageId: number;
        packageName: string;
        salesCount: number;
        revenue: number;
    }>;
    levelStats: Array<{
        levelCode: string;
        levelName: string;
        salesCount: number;
        revenue: number;
    }>;
    periodStats: Array<{
        period: string;
        periodName: string;
        salesCount: number;
        revenue: number;
    }>;
    couponStats: {
        totalIssued: number;
        totalUsed: number;
        usageRate: number;
    };
}

declare class PackageAPI {
    /** 用户端：在售套餐列表（支持按商品类型过滤，对应商店分类 Tab） */
    static listOnSale(packageType?: PackageType): Promise<PackageOnSaleVO[]>;
    /** 用户端：套餐详情 */
    static getDetail(id: number): Promise<PackageDetailVO>;
    /** 价格计算（下单前预览） */
    static calculatePrice(packageId: number, userCouponId?: number): Promise<PriceResult>;
    /** 后台：套餐分页列表 */
    static getPage(queryParams: PackageQuery): Promise<PageResult<PackagePageVO[]>>;
    /** 后台：获取套餐表单数据 */
    static getForm(id: number): Promise<PackageForm>;
    /** 后台：新增套餐 */
    static add(data: PackageForm): Promise<any>;
    /** 后台：修改套餐 */
    static update(id: number, data: PackageForm): Promise<any>;
    /** 后台：上架/下架 */
    static updateStatus(id: number, status: number): Promise<any>;
    /** 后台：删除套餐（路径参数，逗号分隔） */
    static deleteByIds(ids: string): Promise<any>;
    /** 后台：销售统计 */
    static getSalesStats(): Promise<SalesStatsVO>;
}
declare class CouponAPI {
    /** 用户端：我的优惠券列表 */
    static listMy(status?: number): Promise<UserCouponVO[]>;
    /** 用户端：领取优惠券 */
    static receive(couponId: number): Promise<{
        userCouponId: number;
    }>;
    /** 后台：优惠券分页列表 */
    static getPage(queryParams: CouponQuery): Promise<PageResult<CouponVO[]>>;
    /** 后台：创建优惠券 */
    static add(data: CouponForm): Promise<{
        id: number;
    }>;
    /** 后台：批量发放优惠券 */
    static batchDistribute(data: CouponBatchDistributeForm): Promise<{
        successCount: number;
        failCount: number;
    }>;
    /** 后台：修改优惠券 */
    static update(id: number, data: CouponForm): Promise<any>;
    /** 后台：删除优惠券（路径参数，逗号分隔） */
    static deleteByIds(ids: string): Promise<any>;
}

declare class PromotionAPI {
    /** 后台：促销活动分页列表 */
    static getPage(queryParams: PromotionQuery): Promise<PageResult<PromotionVO[]>>;
    /** 后台：创建促销活动 */
    static add(data: PromotionForm): Promise<{
        id: number;
    }>;
    /** 后台：修改促销活动 */
    static update(id: number, data: PromotionForm): Promise<any>;
    /** 后台：促销活动上架/下架 */
    static updateStatus(id: number, status: PromotionStatus): Promise<any>;
    /** 后台：删除促销活动 */
    static delete(id: number): Promise<any>;
    /** 后台：关联套餐 */
    static bindPackages(id: number, data: PromotionPackageForm): Promise<any>;
}

/**
 * 推荐管理模块类型定义
 * 对应 API 接口文档：03-模块设计/基础模块/推荐管理/API接口.md
 */
/** 雾霾浓度 */
type HazeLevel = "light" | "moderate" | "heavy";
/** 场景类型（推荐匹配当前仅使用该维度） */
type SceneType = "urban" | "landscape" | "building" | "night" | "backlight" | "indoor";
/** 光照条件 */
type Lighting = "bright" | "normal" | "dark" | "veryDark" | "backlight";
/** 分辨率 */
type Resolution = "sd" | "hd" | "uhd";
/** 噪声水平 */
type NoiseLevel = "low" | "medium" | "high";
/** 颜色分布（10% 权重） */
interface ColorDistribution {
    /** 色温 */
    temperature: number;
    /** 饱和度 */
    saturation: number;
}
/**
 * 图像特征分析结果（7 维特征向量）
 * 作为推荐匹配的输入，对应需求规格 F-REC-001
 */
interface ImageFeatureAnalysis {
    /** 图像MD5值（基于imageUrl计算），用于关联推荐查询 */
    imageMd5?: string;
    /** 雾霾浓度 */
    hazeLevel: HazeLevel;
    /** 雾霾浓度置信度 0-1 */
    hazeConfidence: number;
    /** 场景类型 */
    sceneType: SceneType;
    /** 场景置信度 0-1 */
    sceneConfidence: number;
    /** 光照条件 */
    lighting: Lighting;
    /** 图像复杂度 0-1（纹理丰富度、边缘密度） */
    complexity: number;
    /** 颜色分布 */
    colorDistribution: ColorDistribution;
    /** 分辨率 */
    resolution: Resolution;
    /** 噪声水平 */
    noiseLevel: NoiseLevel;
}
/** 图像分析请求（imageId 与 imageUrl 二选一） */
interface AnalyzeRequest {
    /** 已上传图片的 ID */
    imageId?: number;
    /** 图片 URL（与 imageId 二选一） */
    imageUrl?: string;
}
/** 推荐图像模型项 */
interface RecommendedModelVO {
    /** 推荐记录ID（sys_recommendation.id），用于提交反馈 */
    recommendationId?: number;
    /** 图像模型标识（统一模型规范 slug） */
    modelId: string;
    modelName: string;
    /** 匹配度 0-100 */
    matchScore: number;
    /** 推荐理由（一句话说明为什么推荐） */
    reason: string;
    /** 模型评分 0-5；未采集时字段缺失（后端 NonNullJSONResponse 递归剔除 null） */
    rating?: number;
    /** 预估处理耗时(ms)；未采集时字段缺失（同上） */
    estimatedTime?: number;
    /** 预期效果描述 */
    effectDescription?: string;
}
/** 推荐结果（分析结果 + Top N 推荐模型列表） */
interface RecommendationResult {
    /** 图像特征分析结果 */
    analysis: ImageFeatureAnalysis;
    /** Top N 推荐模型列表（默认 Top 3） */
    recommendations: RecommendedModelVO[];
}
/** 推荐反馈 */
interface RecommendationFeedback {
    recommendationId: number;
    /** true=有用，false=无用 */
    useful: boolean;
}
/** 推荐规则 */
interface RecommendationRule {
    id?: number;
    ruleName: string;
    sceneType: string;
    /** 候选图像模型标识列表（统一模型规范 slug） */
    modelIds: string[];
    /** 权重 0-100 */
    weight: number;
    enabled: boolean;
}
/** 推荐效果趋势条目 */
interface RecommendationTrendItem {
    date: string;
    adoptionRate: number;
}
/** 推荐效果报表（管理员可见，对应需求规格 5.1 核心指标） */
interface RecommendationReport {
    /** 推荐总次数 */
    totalRecommendations: number;
    /** 采纳率（目标 ≥ 40%） */
    adoptionRate: number;
    /** 满意度（目标 ≥ 70%） */
    satisfactionRate: number;
    /** 覆盖率（目标 ≥ 60%） */
    coverageRate: number;
    /** 冷启动成功率（目标 ≥ 3 次） */
    coldStartSuccessRate: number;
    /** 推荐效果趋势（按日/周/月聚合） */
    trend: RecommendationTrendItem[];
}

/**
 * 推荐管理 API
 *
 * 根据图像特征分析结果为用户推荐最合适的图像处理模型。
 * 接口契约参见：03-模块设计/基础模块/推荐管理/API接口.md
 *
 * - analyze / models / feedback：仅需登录用户身份，无特殊权限标识
 * - rules / report：管理员接口，需 sys:recommendation:rule:view / edit / report 权限
 */
declare class RecommendationAPI {
    /**
     * 图像特征分析（F-REC-001）
     * POST /api/v1/recommendations/analyze
     *
     * 上传图片或指定 imageId，返回 7 维特征分析结果。
     * 业务错误码：A0401(imageId方式不支持)、A0400(参数缺失)、A0701(格式不支持)
     */
    static analyze(data: AnalyzeRequest): Promise<ImageFeatureAnalysis>;
    /**
     * 获取模型推荐（F-REC-002）
     * GET /api/v1/recommendations/models
     *
     * 基于分析结果返回 Top 3 推荐模型及匹配度和理由。
     */
    static getModelRecommendations(params: {
        analysisId?: number;
        imageMd5?: string;
    }): Promise<RecommendedModelVO[]>;
    /**
     * 提交推荐反馈（F-REC-003）
     * POST /api/v1/recommendations/feedback
     *
     * 仅允许反馈本人产生的推荐记录，他人记录返回 A0401。
     */
    static submitFeedback(data: RecommendationFeedback): Promise<{
        id: number;
    }>;
    /**
     * 获取推荐规则配置（管理员，F-REC-004）
     * GET /api/v1/recommendations/rules
     *
     * 权限标识：sys:recommendation:rule:view
     */
    static getRules(): Promise<RecommendationRule[]>;
    /**
     * 更新推荐规则配置（管理员，F-REC-004）
     * PUT /api/v1/recommendations/rules
     *
     * 权限标识：sys:recommendation:rule:edit
     * 后端契约：id 通过 query 参数传递（id=0 表示新增），请求体为规则表单。
     * 业务错误码：A0400(权重/场景类型/算法列表不合法)、A0401(规则不存在)
     */
    static updateRule(id: number, data: RecommendationRule): Promise<number>;
    /**
     * 推荐效果报表（管理员，F-REC-004）
     * GET /api/v1/recommendations/report
     *
     * 权限标识：sys:recommendation:report
     */
    static getReport(params?: {
        startDate?: string;
        endDate?: string;
    }): Promise<RecommendationReport>;
}

/**
 * 角色查询参数
 */
interface RoleQuery extends PageQuery {
    keywords?: string;
}
/**
 * 角色分页对象
 */
interface RolePageVO {
    /**
     * 角色编码
     */
    code?: string;
    /**
     * 数据权限
     */
    dataScope?: number;
    /**
     * 角色ID
     */
    id?: number;
    /**
     * 角色名称
     */
    name?: string;
    /**
     * 排序
     */
    sort?: number;
    /**
     * 角色状态
     */
    status?: number;
    /**
     * 创建时间(yyyy-MM-dd HH:mm:ss)
     */
    createTime?: string;
    /**
     * 修改时间(yyyy-MM-dd HH:mm:ss)
     */
    updateTime?: string;
}
/**
 * 角色分页
 */
type RolePageResult = PageResult<RolePageVO[]>;
/**
 * 角色表单对象
 */
interface RoleForm {
    /**
     * 角色ID
     */
    id?: number;
    /**
     * 角色编码
     */
    code: string;
    /**
     * 数据权限
     */
    dataScope?: number;
    /**
     * 角色名称
     */
    name: string;
    /**
     * 排序
     */
    sort?: number;
    /**
     * 角色状态(1-正常；0-停用)
     */
    status?: number;
}

declare class RoleAPI {
    /**
     * 获取角色分页数据
     *
     * @param queryParams
     */
    static getPage(queryParams?: RoleQuery): Promise<RolePageResult>;
    /**
     * 获取角色下拉数据源
     */
    static getOptions(): Promise<OptionType[]>;
    /**
     * 获取角色的菜单ID集合
     *
     * @param roleId
     */
    static getRoleMenuIds(roleId: number): Promise<number[]>;
    /**
     * 分配菜单权限给角色
     *
     * @param roleId
     * @param menuIds 菜单ID数组
     */
    static updateRoleMenus(roleId: number, menuIds: number[]): Promise<any>;
    /**
     * 获取角色表单数据
     *
     * @param id 角色ID
     */
    static getFormData(id: number): Promise<RoleForm>;
    /**
     * 添加角色
     *
     * @param data
     */
    static add(data: RoleForm): Promise<any>;
    /**
     * 更新角色
     *
     * @param id 角色ID
     * @param data
     */
    static update(id: number, data: RoleForm): Promise<any>;
    /**
     * 更新角色状态
     *
     * @param roleId 角色ID
     * @param status 状态(1-启用;0-禁用)
     */
    static updateStatus(roleId: number, status: number): Promise<any>;
    /**
     * 批量删除角色（路径参数，逗号分隔）
     *
     * @param ids 角色ID字符串，多个以英文逗号(,)分割
     */
    static deleteByIds(ids: string): Promise<any>;
}

/**
 * 任务类型
 *
 * - dataset_export: 数据集导出（通过 TaskAPI.create 直接创建）
 * - {module}_export: 各模块导出任务（由 ImportExportAPI.export 内部创建）
 * - {module}_import: 各模块导入任务（由 ImportExportAPI.import 内部创建）
 */
type TaskType = "dataset_export" | "user_export" | "role_export" | "dept_export" | "menu_export" | "dict_export" | "user_import" | "role_import" | "dept_import" | "menu_import" | "dict_import";
/**
 * 任务状态（与后端 TaskStatusEnum 对齐，使用整数）
 * - 1: PENDING 待处理
 * - 2: PROCESSING 处理中
 * - 3: COMPLETED 已完成
 * - 4: FAILED 失败
 * - 5: CANCELLED 已取消
 */
type TaskStatus = 1 | 2 | 3 | 4 | 5;
/**
 * 任务类别
 */
type TaskCategory = "import" | "export";
/**
 * 任务创建表单
 */
interface TaskCreateForm {
    /** 任务类型 */
    type: TaskType;
    /** 目标资源ID（导出单个资源时使用） */
    targetId?: number;
    /** 目标资源ID列表（批量导出时使用） */
    targetIds?: number[];
    /** 导出选项配置（文件组织方式、包含类型等） */
    options?: Record<string, unknown>;
}
/**
 * 任务查询参数
 */
interface TaskQuery extends PageQuery {
    /** 任务状态筛选 */
    status?: TaskStatus;
    /** 任务类型筛选（支持逗号分隔多个） */
    taskType?: string;
    /** 任务类别筛选：import / export */
    taskCategory?: TaskCategory;
}
/**
 * 任务信息
 */
interface TaskVO {
    /** 任务ID */
    taskId: string;
    /** 任务状态 */
    status: TaskStatus;
    /** 进度百分比（0-100） */
    progress: number;
    /** 任务类型 */
    taskType?: TaskType;
    /** 任务类别：import / export */
    taskCategory?: TaskCategory;
    /** 总文件数 */
    totalFiles?: number;
    /** 已处理文件数 */
    processedFiles?: number;
    /** 下载链接（任务完成时返回，指向存储后端 URL） */
    downloadUrl?: string;
    /** 过期时间 */
    expiresAt?: string;
    /** 创建时间 */
    createdAt?: string;
    /** 开始执行时间 */
    startedAt?: string;
    /** 完成时间 */
    completedAt?: string;
    /** 错误信息（失败时返回） */
    error?: string;
    /** 客户端幂等键 */
    idempotencyKey?: string | null;
    /** MQ 重试次数 */
    retryCount?: number;
    /** 执行 Worker 标识 */
    workerId?: string | null;
}

declare class TaskAPI {
    /**
     * 创建任务
     *
     * @param data 任务创建表单（type 必填，targetId/targetIds/options 会被打包为 paramsJson 发送）
     * @param idempotencyKey 客户端幂等键（可选），相同键返回已有任务
     */
    static create(data: TaskCreateForm, idempotencyKey?: string): Promise<TaskVO>;
    /**
     * 查询任务状态
     *
     * @param taskId 任务ID
     */
    static getStatus(taskId: string): Promise<TaskVO>;
    /**
     * 下载任务结果（返回 Blob）
     *
     * @param taskId 任务ID
     */
    static download(taskId: string): Promise<Blob>;
    /**
     * 取消任务
     *
     * @param taskId 任务ID
     */
    static cancel(taskId: string): Promise<void>;
    /**
     * 重试失败的任务
     *
     * @param taskId 任务ID
     */
    static retry(taskId: string): Promise<TaskVO>;
    /**
     * 任务列表分页查询
     *
     * @param query 查询参数
     */
    static getPage(query?: TaskQuery): Promise<PageResult<TaskVO[]>>;
}

/**
 * 登录用户信息
 */
interface UserInfo {
    userId?: number;
    username?: string;
    nickname?: string;
    avatar?: string;
    roles: string[];
    perms: string[];
}
/**
 * 用户查询对象类型
 */
interface UserQuery extends PageQuery {
    deptId?: number;
    endTime?: string;
    keywords?: string;
    memberLevel?: string;
    startTime?: string;
    status?: number;
    userType?: string;
}
/**
 * 用户分页对象
 */
interface UserPageVO {
    /**
     * 用户头像地址
     */
    avatar?: string;
    /**
     * 创建时间
     */
    createTime?: Date;
    /**
     * 部门名称
     */
    deptName?: string;
    /**
     * 用户邮箱
     */
    email?: string;
    /**
     * 性别
     */
    genderLabel?: string;
    /**
     * 用户ID
     */
    id?: number;
    /**
     * 会员到期时间（yyyy-MM-dd HH:mm:ss，null 表示成长值维持）
     */
    memberExpireTime?: string | null;
    /**
     * 会员等级（level_0~level_3，null 表示无会员记录）
     */
    memberLevel?: string | null;
    /**
     * 手机号
     */
    mobile?: string;
    /**
     * 用户昵称
     */
    nickname?: string;
    /**
     * 角色名称，多个使用英文逗号(,)分割
     */
    roleNames?: string;
    /**
     * 配额使用情况（已用/总量）
     */
    quotaUsage?: string;
    /**
     * 用户状态(1:启用;0:禁用)
     */
    status?: number;
    /**
     * 用户名
     */
    username?: string;
    /**
     * 用户类型（personal/enterprise）
     */
    userType?: string;
}
/**
 * 用户表单类型
 */
interface UserForm {
    /**
     * 用户头像
     */
    avatar?: string;
    /**
     * 部门ID
     */
    deptId?: number;
    /**
     * 邮箱
     */
    email?: string;
    /**
     * 性别
     */
    gender?: number;
    /**
     * 用户ID
     */
    id?: number;
    mobile?: string;
    /**
     * 昵称
     */
    nickname?: string;
    /**
     * 角色ID集合
     */
    roleIds?: number[];
    /**
     * 用户状态(1:正常;0:禁用)
     */
    status?: number;
    /**
     * 用户名
     */
    username?: string;
    /**
     * 用户类型（personal/enterprise）
     */
    userType?: string;
}

declare class UserAPI {
    /**
     * 登录成功后获取用户信息（昵称、头像、权限集合和角色集合）
     */
    static getInfo(): Promise<UserInfo>;
    /**
     * 获取用户分页列表
     *
     * @param queryParams
     */
    static getPage(queryParams: UserQuery): Promise<PageResult<UserPageVO[]>>;
    /**
     * 获取用户表单详情
     *
     * @param userId
     */
    static getFormData(userId: number): Promise<UserForm>;
    /**
     * 添加用户
     *
     * @param data
     */
    static add(data: UserForm): Promise<any>;
    /**
     * 修改用户
     *
     * @param id
     * @param data
     */
    static update(id: number, data: UserForm): Promise<any>;
    /**
     * 修改用户密码（PATCH，请求体传参）
     *
     * @param id 用户ID
     * @param password 新密码
     */
    static updatePassword(id: number, password: string): Promise<any>;
    /**
     * 修改用户状态（PATCH，query param）
     *
     * @param id 用户ID
     * @param status 状态(1-启用;0-禁用)
     */
    static updateStatus(id: number, status: number): Promise<any>;
    /**
     * 删除用户（路径参数，逗号分隔）
     *
     * @param ids 用户ID字符串，多个以英文逗号(,)分割
     */
    static deleteByIds(ids: string): Promise<any>;
}

/**
 * WebSocket 客户端封装
 *
 * 基于原生 WebSocket API，补充：
 * - 自动重连（可配置最大重试次数与间隔）
 * - 心跳保活（对齐后端 SSE 15s 心跳节奏，WS 场景可选）
 * - 二进制/文本双通道收发（ASR 场景：上行 PCM 二进制 + 下行 JSON 文本）
 * - 优雅关闭（等待 onclose 回调）
 *
 * 不引入第三方依赖（如 reconnecting-websocket），原生 API + 简单封装即可覆盖 ASR 场景。
 * 若后续场景复杂化（多通道、消息队列、背压控制），再评估引入第三方库。
 */
/** WebSocket 事件回调集合 */
interface WSHandlers {
    /** 收到文本消息时触发（JSON 字符串，由调用方解析） */
    onMessage?: (data: string) => void;
    /** 收到二进制消息时触发 */
    onBinaryMessage?: (data: ArrayBuffer | Blob) => void;
    /** 连接建立时触发 */
    onOpen?: () => void;
    /** 连接关闭时触发（code/closeReason 供调用方判断是否需重连） */
    onClose?: (code: number, reason: string) => void;
    /** 连接错误时触发 */
    onError?: (error: Event) => void;
    /** 重连尝试时触发（attempt 为第几次重试） */
    onReconnect?: (attempt: number) => void;
}
/** WebSocket 客户端配置 */
interface WSClientConfig {
    /** WebSocket 连接地址 */
    url: string;
    /** 子协议（可选） */
    protocols?: string | string[];
    /** 事件回调 */
    handlers: WSHandlers;
    /** 是否启用自动重连，默认 true */
    autoReconnect?: boolean;
    /** 最大重连次数，默认 3 */
    maxReconnectAttempts?: number;
    /** 重连间隔（毫秒），默认 3000 */
    reconnectInterval?: number;
}
declare class WSClient {
    private ws;
    private config;
    private reconnectAttempts;
    private manualClosed;
    private reconnectTimer;
    constructor(config: WSClientConfig);
    /** 建立连接 */
    connect(): void;
    /** 发送文本消息 */
    send(data: string): void;
    /** 发送二进制数据（PCM 音频块等） */
    sendBinary(data: ArrayBuffer | ArrayBufferView | Blob): void;
    /** 主动关闭连接（不触发重连） */
    close(code?: number, reason?: string): void;
    /** 当前连接是否已建立 */
    isOpen(): boolean;
    private doConnect;
    private scheduleReconnect;
}
/**
 * 创建 WebSocket 客户端。
 *
 * 用于语音交互模块的流式 ASR（上行 PCM 二进制 + 下行 JSON 文本）等 WebSocket 场景。
 *
 * @example
 * ```ts
 * const ws = createWebSocket({
 *   url: "ws://host/ws/asr",
 *   handlers: {
 *     onMessage: (data) => {
 *       const result = JSON.parse(data); // { text, is_final }
 *     },
 *     onOpen: () => {
 *       ws.sendBinary(pcmAudioChunk);
 *     },
 *   },
 * });
 * ws.connect();
 * // 结束时：ws.send("EOS"); ws.close();
 * ```
 */
declare function createWebSocket(config: WSClientConfig): WSClient;

/** 流式 ASR 会话创建请求 */
interface StreamAsrSessionForm {
    /** ASR 模型（默认流式模型 sensevoice） */
    model?: string;
}
/** 流式 ASR 会话创建结果 */
interface StreamAsrSessionVO {
    /** 会话 ID，用于查询识别结果与绑定 WebSocket */
    sessionId: string;
    /** WebSocket 连接地址（相对路径 `/ws/asr?sessionId=...&sid=...`，客户端按自身 origin 解析） */
    wsUrl: string;
}
/** 离线 ASR 识别请求 */
interface OfflineAsrForm {
    /** 音频文件（multipart 直传，WAV/PCM，16kHz/16bit/mono） */
    file: File | Blob;
    /** ASR 模型（默认离线高精度模型 paraformer） */
    model?: string;
}
/** 热词 */
interface HotwordVO {
    /** 热词 ID */
    id: number;
    /** 热词内容 */
    word: string;
    /** 创建时间 */
    createTime?: string;
}
/** 热词新增请求 */
interface HotwordForm {
    /** 热词内容 */
    word: string;
}
/** 离线 ASR 识别结果 */
interface OfflineAsrResultVO {
    /** 会话 ID */
    sessionId: string;
    /** 完整识别文本（含标点断句） */
    text: string;
}
/** 流式 ASR 会话最终识别结果 */
interface AsrResultVO {
    /** 会话 ID */
    sessionId: string;
    /** 最终识别文本 */
    text: string;
    /** 识别状态 */
    status: "completed" | "processing" | "failed";
}
/** 流式 ASR 识别增量文本（后端 WebSocket 下行 JSON） */
interface AsrStreamMessage {
    /** 识别文本 */
    text: string;
    /** 是否为最终结果 */
    isFinal: boolean;
}
/** 流式 ASR 回调集合 */
interface AsrStreamHandlers {
    /** 收到识别增量文本时触发 */
    onMessage: (message: AsrStreamMessage) => void;
    /** WebSocket 连接建立时触发（可开始发送音频） */
    onOpen?: () => void;
    /** 连接关闭时触发 */
    onClose?: (code: number, reason: string) => void;
    /** 连接错误时触发 */
    onError?: (error: Event) => void;
    /** 重连尝试时触发（attempt 为第几次重试） */
    onReconnect?: (attempt: number) => void;
}
/** TTS 合成请求 */
interface TtsForm {
    /** 待合成文本 */
    text: string;
    /** 音色 */
    voice?: string;
    /** 语速（默认 1.0） */
    speed?: number;
    /** 音频格式（默认 mp3） */
    format?: string;
    /** 采样率（默认 16000） */
    sampleRate?: number;
}
/** TTS 合成结果 */
interface TtsResultVO {
    /** 音频 URL（非流式返回） */
    audioUrl?: string;
    /** 音频格式（默认 mp3） */
    format?: string;
}
/** 可用音色 */
interface VoiceVO {
    /** 音色 ID */
    id: string;
    /** 音色名称 */
    name: string;
    /** 音色描述 */
    description?: string;
    /** 音色语言/风格标签 */
    tags?: string[];
}
/** ASR 引擎运行状态（服务监控） */
interface AsrEngineStatusVO {
    /** 引擎在线状态（online=在线 / offline=离线） */
    engineStatus: "online" | "offline";
    /** 当前并发会话数 */
    concurrentSessions: number;
    /** 最大并发会话数 */
    maxConcurrentSessions: number;
    /** 流式模型加载状态 */
    streamModelLoaded: boolean;
    /** 离线模型加载状态 */
    offlineModelLoaded: boolean;
}
/** TTS 引擎运行状态（服务监控） */
interface TtsEngineStatusVO {
    /** 引擎在线状态（online=在线 / offline=离线） */
    engineStatus: "online" | "offline";
    /** 当前音色模型加载状态 */
    voiceModelLoaded: boolean;
}
/** 语音服务状态（管理端服务监控，GET /api/v1/voice/service/status） */
interface ServiceStatusVO {
    /** ASR 引擎状态 */
    asr: AsrEngineStatusVO;
    /** TTS 引擎状态 */
    tts: TtsEngineStatusVO;
}

/** 流式 ASR 会话句柄，封装 WebSocket 连接与音频发送 */
interface AsrStreamSession {
    /** 会话 ID，用于 `getAsrResult` 兜底查询最终识别结果 */
    sessionId: string;
    /** WebSocket 客户端，用于直接操作（如检查连接状态） */
    ws: WSClient;
    /** 发送 PCM 音频块（16kHz, 16bit, mono） */
    sendAudio: (chunk: ArrayBuffer | ArrayBufferView) => void;
    /**
     * 发送 EOS 结束信号，告知服务端音频已结束。
     *
     * 发送后等待服务端推送最终识别结果并关闭连接，不要立即调用 close()。
     */
    stop: () => void;
    /** 主动关闭连接（通常无需手动调用，服务端会在 EOS 后自动关闭） */
    close: () => void;
}
declare class VoiceAPI {
    /**
     * 将后端返回的 WS 相对路径（`/ws/asr?...`）解析为可连接地址。
     *
     * 后端只返回相对路径（外部可见 origin 由客户端解析）：
     * - baseURL 为空（浏览器同源部署）：保持相对路径，`new WebSocket` 按页面
     *   origin 解析，https 页面自动得到 wss，经反代/vite 代理转发 `/ws` 即可
     * - baseURL 非空（如 Node 集成测试直连后端）：基于 baseURL 拼绝对地址
     *   （http→ws / https→wss）
     */
    private static resolveWsUrl;
    /**
     * 创建并启动流式 ASR 会话。
     *
     * 封装完整流程：
     * 1. 调用 `createStreamAsrSession` 获取 WebSocket 地址（相对路径，见 resolveWsUrl）
     * 2. 建立 WebSocket 连接
     * 3. 返回会话句柄，调用方通过 `sendAudio` 推送 PCM 音频块，
     *    通过 `stop` 发送结束信号
     *
     * @param form 会话创建参数
     * @param handlers 识别结果回调
     * @returns 流式 ASR 会话句柄
     */
    static startStreamAsr(form: StreamAsrSessionForm, handlers: AsrStreamHandlers): Promise<AsrStreamSession>;
    /** 创建流式 ASR 会话（获取 WebSocket 连接信息） */
    static createStreamAsrSession(data: StreamAsrSessionForm): Promise<StreamAsrSessionVO>;
    /** 离线 ASR 识别（multipart 直传音频文件） */
    static offlineAsr(data: OfflineAsrForm): Promise<OfflineAsrResultVO>;
    /** 查询流式 ASR 会话的最终识别结果 */
    static getAsrResult(sessionId: string): Promise<AsrResultVO>;
    /** 文本转语音（返回音频 URL 或 HTTP 流式响应） */
    static tts(data: TtsForm): Promise<TtsResultVO>;
    /** 获取可用音色列表 */
    static getVoices(): Promise<VoiceVO[]>;
    /** 查询 ASR/TTS 引擎服务状态（需 voice:service:monitor 权限，管理员） */
    static getServiceStatus(): Promise<ServiceStatusVO>;
    /** 查询当前用户热词列表 */
    static getHotwords(): Promise<HotwordVO[]>;
    /** 新增用户热词 */
    static addHotword(data: HotwordForm): Promise<HotwordVO>;
    /** 删除用户热词 */
    static deleteHotword(id: number): Promise<any>;
    /** 查询全局热词列表 */
    static getGlobalHotwords(): Promise<HotwordVO[]>;
    /** 新增全局热词（管理员） */
    static addGlobalHotword(data: HotwordForm): Promise<HotwordVO>;
    /** 删除全局热词（管理员） */
    static deleteGlobalHotword(id: number): Promise<any>;
}

declare const SESSION_KEY = "sessionId";

/**
 * 响应码枚举
 */
declare enum ResultEnum {
    /**
     * 成功
     */
    SUCCESS = "00000",
    /**
     * 用户端错误
     */
    USER_ERROR = "A0001",
    /**
     * 您的请求已提交，请不要重复提交或等待片刻再尝试。
     */
    REPEAT_SUBMIT_ERROR = "A0002",
    /**
     * 用户登录异常
     */
    USER_LOGIN_ERROR = "A0200",
    /**
     * 用户不存在
     */
    USER_NOT_EXIST = "A0201",
    /**
     * 用户账户被冻结
     */
    USER_ACCOUNT_LOCKED = "A0202",
    /**
     * 用户账户已作废
     */
    USER_ACCOUNT_INVALID = "A0203",
    /**
     * 用户名或密码错误
     */
    USERNAME_OR_PASSWORD_ERROR = "A0210",
    /**
     * 用户输入密码次数超限
     */
    PASSWORD_ENTER_EXCEED_LIMIT = "A0211",
    /**
     * 客户端认证失败
     */
    CLIENT_AUTHENTICATION_FAILED = "A0212",
    /**
     * 验证码已过期
     */
    VERIFY_CODE_TIMEOUT = "A0213",
    /**
     * 验证码错误
     */
    VERIFY_CODE_ERROR = "A0214",
    /**
     * token无效或已过期
     */
    TOKEN_INVALID = "A0230",
    /**
     * token已被禁止访问
     */
    TOKEN_ACCESS_FORBIDDEN = "A0231",
    /**
     * 访问权限异常
     */
    AUTHORIZED_ERROR = "A0300",
    /**
     * 访问未授权
     */
    ACCESS_UNAUTHORIZED = "A0301",
    /**
     * 演示环境禁止新增、修改和删除数据，请本地部署后测试
     */
    FORBIDDEN_OPERATION = "A0302",
    /**
     * 用户请求参数错误
     */
    PARAM_ERROR = "A0400",
    /**
     * 请求资源不存在
     */
    RESOURCE_NOT_FOUND = "A0401",
    /**
     * 请求必填参数为空
     */
    PARAM_IS_NULL = "A0410",
    /**
     * 用户上传文件异常
     */
    USER_UPLOAD_FILE_ERROR = "A0700",
    /**
     * 用户上传文件类型不匹配
     */
    USER_UPLOAD_FILE_TYPE_NOT_MATCH = "A0701",
    /**
     * 用户上传文件太大
     */
    USER_UPLOAD_FILE_SIZE_EXCEEDS = "A0702",
    /**
     * 用户上传图片太大
     */
    USER_UPLOAD_IMAGE_SIZE_EXCEEDS = "A0703",
    /**
     * 套餐不存在
     */
    PACKAGE_NOT_FOUND = "A0520",
    /**
     * 套餐已下架
     */
    PACKAGE_OFF_SHELF = "A0521",
    /**
     * 套餐下已有关联订单，无法删除
     */
    PACKAGE_HAS_ORDERS = "A0522",
    /**
     * 优惠券不存在
     */
    COUPON_NOT_FOUND = "A0523",
    /**
     * 优惠券已过期
     */
    COUPON_EXPIRED = "A0524",
    /**
     * 优惠券已使用
     */
    COUPON_ALREADY_USED = "A0525",
    /**
     * 优惠券已领完
     */
    COUPON_STOCK_EMPTY = "A0526",
    /**
     * 优惠券不适用于该套餐
     */
    COUPON_NOT_APPLICABLE = "A0527",
    /**
     * 超过每人限领数量
     */
    COUPON_LIMIT_EXCEEDED = "A0528",
    /**
     * 优惠券状态无效
     */
    COUPON_STATUS_INVALID = "A0529",
    /**
     * 优惠券锁定失败
     */
    COUPON_LOCK_FAILED = "A052A",
    /**
     * 套餐参与进行中促销活动，无法下架
     */
    PACKAGE_IN_PROMOTION = "A052B",
    /**
     * 系统执行出错
     */
    SYSTEM_EXECUTION_ERROR = "B0001",
    /**
     * 系统执行超时
     */
    SYSTEM_EXECUTION_TIMEOUT = "B0100",
    /**
     * 系统订单处理超时
     */
    SYSTEM_ORDER_PROCESSING_TIMEOUT = "B0101",
    /**
     * 系统容灾功能被出发
     */
    SYSTEM_DISASTER_RECOVERY_TRIGGER = "B0200",
    /**
     * 系统限流
     */
    FLOW_LIMIT = "B0210",
    /**
     * 系统限流
     */
    RATE_LIMIT = "B0211",
    /**
     * 系统功能降级
     */
    DEGRADATION = "B0220",
    /**
     * 系统资源异常
     */
    SYSTEM_RESOURCE_ERROR = "B0300",
    /**
     * 系统资源耗尽
     */
    SYSTEM_RESOURCE_EXHAUSTION = "B0310",
    /**
     * 系统资源访问异常
     */
    SYSTEM_RESOURCE_ACCESS_ERROR = "B0320",
    /**
     * 系统读取磁盘文件失败
     */
    SYSTEM_READ_DISK_FILE_ERROR = "B0321",
    /**
     * 调用第三方服务出错
     */
    CALL_THIRD_PARTY_SERVICE_ERROR = "C0001",
    /**
     * 中间件服务出错
     */
    MIDDLEWARE_SERVICE_ERROR = "C0100",
    /**
     * 接口不存在
     */
    INTERFACE_NOT_EXIST = "C0113",
    /**
     * 消息服务出错
     */
    MESSAGE_SERVICE_ERROR = "C0120",
    /**
     * 消息投递出错
     */
    MESSAGE_DELIVERY_ERROR = "C0121",
    /**
     * 消息消费出错
     */
    MESSAGE_CONSUMPTION_ERROR = "C0122",
    /**
     * 消息订阅出错
     */
    MESSAGE_SUBSCRIPTION_ERROR = "C0123",
    /**
     * 消息分组未查到
     */
    MESSAGE_GROUP_NOT_FOUND = "C0124",
    /**
     * 数据库服务出错
     */
    DATABASE_ERROR = "C0300",
    /**
     * 表不存在
     */
    DATABASE_TABLE_NOT_EXIST = "C0311",
    /**
     * 列不存在
     */
    DATABASE_COLUMN_NOT_EXIST = "C0312",
    /**
     * 多表关联中存在多个相同名称的列
     */
    DATABASE_DUPLICATE_COLUMN_NAME = "C0321",
    /**
     * 数据库死锁
     */
    DATABASE_DEADLOCK = "C0331",
    /**
     * 主键冲突
     */
    DATABASE_PRIMARY_KEY_CONFLICT = "C0341"
}

/**
 * 前端日志字段规范（对齐 mall-hsp-doc/docs/05-改造计划/前端日志监控改造计划.md §3.3）
 */
type LogLevel = "ERROR" | "WARN" | "INFO";
interface LogEntry {
    /** ISO8601 UTC 时间戳 */
    timestamp: string;
    /** ERROR / WARN / INFO */
    level: LogLevel;
    /** 人读描述，仅放业务语义 */
    message: string;
    /** 固定 client，filebeat 注入 */
    service: "client";
    /** 前端项目标识：react/vue/taro/uniapp/rn/flutter/android */
    app: string;
    /** 应用版本号（未注入则不上报该字段） */
    app_version?: string;
    /** 当前页面 URL / 路由路径 */
    url: string;
    /** 浏览器/设备 User-Agent */
    user_agent: string;
    /** 与后端日志串联 */
    trace_id: string;
    /** 日志类型：performance 标识性能指标日志（默认普通错误/业务日志无此字段） */
    type?: "performance";
    /** 错误类型：js/promise/api */
    error_type?: "js" | "promise" | "api" | "resource";
    /** 错误来源 */
    error_source?: string;
    /** 完整堆栈字符串 */
    error_stack?: string;
    /** HTTP 方法（API 失败日志） */
    method?: string;
    /** 请求路径（不含 query） */
    path?: string;
    /** HTTP 状态码 */
    status?: number;
    /** 请求耗时（毫秒） */
    duration?: number;
    /** 业务错误码 */
    code?: string;
    /** 性能指标名（type=performance 日志，见改造计划 §3.3.5） */
    metric_name?: string;
    /** 性能指标值（毫秒；cls 无量纲，resource_error 固定 0） */
    metric_value?: number;
    /** 导航类型：navigate/reload/back_forward（仅页面加载类指标） */
    navigation_type?: string;
    /** 资源 URL（仅 resource_error / 资源加载耗时） */
    resource_url?: string;
    /** ERROR 去重汇总标记：10s 窗口内相同 fingerprint 的总命中次数（仅汇总条目携带，>1） */
    dedup_count?: number;
}
interface LoggerStorage {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}
interface LogTransport {
    /** 逐条立即输出（如 Console），不受采样/限流影响 */
    log?(entry: LogEntry): void;
    /** 批量上报（如 Remote），由 Logger 统一采样/限流后调用 */
    send?(logs: LogEntry[]): Promise<void>;
}
interface InstallConfig {
    /** 前端项目标识：react/vue/taro/uniapp/rn */
    app: string;
    /** 应用版本号（构建时注入；不传则日志不含该字段） */
    appVersion?: string;
    /** transport 列表（应用端按需组装，缺省仅 ConsoleTransport） */
    transports?: LogTransport[];
    /** 自定义存储（缺省用 localStorage，离线缓存 key=mall-hsp_logs） */
    storage?: LoggerStorage;
    /** React 引用（ErrorBoundary 依赖，React 宿主项目注入） */
    react?: unknown;
    /** 单设备限流：窗口内最大上报条数（默认 20） */
    rateLimitMax?: number;
    /** 单设备限流窗口（毫秒，默认 60000） */
    rateLimitWindowMs?: number;
}

/**
 * 前端日志 SDK 核心：多 transport 架构、全局错误捕获、批量上报、localStorage 离线缓存、采样限流。
 * SDK 不感知环境：应用端按需传 transports（开发只 Console，生产 Console+Remote）。
 */
declare class Logger {
    private static instance;
    private readonly app;
    private readonly appVersion;
    private readonly transports;
    private readonly storage;
    private readonly rateLimitMax;
    private readonly rateLimitWindowMs;
    private queue;
    private backoffMs;
    private flushTimer;
    private backoffTimer;
    private flushing;
    private readonly sentTimestamps;
    private readonly registeredHandlers;
    private disposePerformance;
    private lastErrorFingerprint;
    private lastErrorTime;
    private errorDedupCount;
    private lastDedupEntry;
    private dedupSummaryTimer;
    private constructor();
    static install(config: InstallConfig): Logger;
    static getInstance(): Logger | undefined;
    /**
     * 销毁当前实例：清除定时器与全局监听，释放单例。
     * 用于测试隔离、HMR 热更新或应用退出。
     */
    static reset(): void;
    /**
     * 二次 install 时更新配置：若传入 transports，先 dispose 旧的全局处理器与定时器
     * （避免日志输出到已失效的 transport），更新 transports 后重新注册，保证全局错误捕获
     * 走新 transport。保留 queue 与限流计数，不丢失未上报日志。
     */
    private configure;
    /** 清理全局错误处理器、性能监控、定时器（保留 queue 与限流计数） */
    private disposeGlobalHandlers;
    /** 注册全局错误处理器、性能监控、flush 定时器 */
    private startGlobalHandlers;
    log(level: LogLevel, message: string, fields?: Partial<LogEntry>): void;
    /** 实际输出日志条目：transport 输出 + 采样 + 限流 + 入队。去重汇总补发也走此路径 */
    private emit;
    error(message: string, fields?: Partial<LogEntry>): void;
    warn(message: string, fields?: Partial<LogEntry>): void;
    info(message: string, fields?: Partial<LogEntry>): void;
    /**
     * 在请求入口复用/生成 trace_id，并写入全局变量供日志串联。
     *
     * ⚠️ 仅供宿主在非 SDK 请求链路（如 WebSocket、fetch 直调）中手动管理 trace_id 使用。
     * SDK 内部 Axios 请求链路不再调用此方法（trace_id 绑定到 config.metadata，避免并发覆盖）。
     * 全局变量在并发请求下会被覆盖，不应依赖其作为请求间共享的 trace_id 载体。
     */
    ensureTraceId(): string;
    /**
     * 响应头 X-Trace-Id 回写对齐到全局变量。
     *
     * ⚠️ 仅供宿主手动管理 trace_id 使用。SDK Axios 链路改为对齐到 config.metadata.traceId。
     */
    alignTraceId(traceId: string | undefined): void;
    /** 暴露当前全局 trace_id，供宿主在非 SDK 链路中读取 */
    getTraceId(): string;
    private allowReport;
    /**
     * ERROR 去重判定：相同 message + error_stack fingerprint 在 10s 窗口内只输出首条。
     * 窗口内重复命中累加计数并跳过输出；新 fingerprint 或窗口过期时补发上一轮汇总。
     * 返回 true 表示该条应被去重跳过，false 表示正常输出。
     */
    private shouldDedupError;
    /** 窗口结束时补发汇总条目：携带 dedup_count 标记本轮总次数，message 标注重复次数 */
    private flushDedupSummary;
    private scheduleDedupSummary;
    private enqueue;
    private loadQueue;
    private persistQueue;
    flush(): Promise<void>;
    /** 网络恢复（online 事件）触发补报离线缓存 */
    flushOnOnline(): void;
    private scheduleBackoff;
    private startFlushTimer;
    private registerGlobalHandlers;
    private addHandler;
    /** 启动性能采集。按运行时环境适配：Web Vitals / 小程序 wx.getPerformance / RN process_time。不支持时降级跳过。 */
    private startPerformanceMonitoring;
}

/** 开发环境 transport：逐条输出到 console（DevTools 接管，不落盘） */
declare class ConsoleTransport implements LogTransport {
    log(entry: LogEntry): void;
    send(): Promise<void>;
}
/** 生产环境 transport：批量 POST 上报后端接收 API */
declare class RemoteTransport implements LogTransport {
    private readonly endpoint;
    constructor(endpoint?: string);
    log(): void;
    send(logs: LogEntry[]): Promise<void>;
}

/**
 * React 错误边界组件（对外契约）。依赖宿主通过 `Logger.install({ react })` 注入的 React 实例。
 * 未注入 React 时直接渲染 children（不拦截），避免破坏宿主渲染。
 */
declare function ErrorBoundary(props: {
    children: unknown;
    fallbackRender?: (error: Error) => unknown;
}): any;

interface InterceptorCallbacks {
    onRequest?: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig;
    onRequestError?: (error: AxiosError) => AxiosError;
    onResponse?: (response: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>;
    onResponseError?: (error: AxiosError) => any;
    onBizError?: (code: string, msg: string) => void;
}
declare const configAxios: (callback: InterceptorCallbacks) => void;

declare const service: axios.AxiosInstance;

export { type A2AAuthType, type AIChatStreamEvent, type AgentConfig, type AgentConfigDefaults, type AgentCopyForm, type AgentCreateForm, type AgentDetail, type AgentListItem, type AgentMcpForm, type AgentPageQuery, type AgentPublishForm, type AgentSkillsForm, type AgentStatusForm, type AgentSubAgentItem, type AgentSubAgentsForm, type AgentTestForm, type AgentTestResult, type AgentUpdateForm, type AgentVersionDetail, type AgentVersionResult, AiAgentAPI, AiBillingAPI, AiConversationAPI, AiEvalAPI, type AiEvalAgentOverviewItem, type AiEvalConsistencyState, type AiEvalGateStatus, type AiEvalJudgeStatus, type AiEvalReviewDetail, type AiEvalReviewItem, type AiEvalReviewQueueResult, type AiEvalReviewStats, type AiEvalReviewStatus, type AiEvalReviewSubmitForm, type AiEvalReviewSubmitResult, type AiEvalReviewsQuery, type AiEvalRunCompareResult, type AiEvalRunScoreSnapshot, type AiEvalRunStatus, type AiEvalSampleDiff, type AiEvalSampleDiffItem, type AiEvalTrendItem, type AiEvalTrendsQuery, type AiEvalTriggerType, AiImageAPI, AiKnowledgeBaseAPI, AiMCPAPI, AiModelAPI, type AiModelForm, type AiModelQuery, type AiModelSpeedTier, type AiModelType, type AiModelUpdateForm, type AiModelVO, AiObservabilityAPI, type AiObservabilityCallStatus, type AiObservabilityContextEvent, type AiObservabilityContextItem, type AiObservabilityContextSnapshot, type AiObservabilityCostDimension, type AiObservabilityCostItem, type AiObservabilityCostTrendItem, type AiObservabilityCostsQuery, type AiObservabilityCostsResult, type AiObservabilityEventKind, type AiObservabilityInputSnapshot, type AiObservabilityLlmCall, type AiObservabilityOutputSnapshot, type AiObservabilityStatus, type AiObservabilitySummary, type AiObservabilityThought, type AiObservabilityTimeline, type AiObservabilityTimelineConversation, type AiObservabilityTimelineEvent, type AiObservabilityTimelineMessage, type AiObservabilityTimelineQuery, type AiObservabilityTimelineRound, type AiObservabilityTimelineTrace, type AiObservabilityToolCall, type AiObservabilityTraceArtifact, type AiObservabilityTraceBilling, type AiObservabilityTraceDetail, type AiObservabilityTraceItem, type AiObservabilityTraceMessage, type AiObservabilityTraceQuery, type AiObservabilityTrendDimension, type AiObservabilityTrendItem, type AiObservabilityTrendsQuery, AiProviderAPI, AiScheduleAPI, AiSkillAPI, type AiUserPreference, AiUserPreferenceAPI, type AiUserPreferenceForm, type Alternative, type AnalyzeRequest, AnnouncementAPI, type AnnouncementForm, type AnnouncementQuery, type AnnouncementSendResult, type AnnouncementVO, type AnomalyRecordQuery, type AnomalyRecordVO, ApiKeyAPI, type ApiKeyCreateForm, type ApiKeyVO, type Artifact, type AsrEngineStatusVO, type AsrResultVO, type AsrStreamHandlers, type AsrStreamMessage, type AsrStreamSession, AuthAPI, type AuthUserInfo, type AutoRenewConfigForm, type AutoRenewConfigVO, type BalanceAccountVO, type BalanceRefundAuditForm, type BalanceRefundForm, type BalanceVO, type BatchActionFailureDetailVO, type BatchDatasetItemUploadForm, type BatchDeleteForm, type BatchDeleteResult, type BatchDeleteResultVO, type BatchOperationResultVO, type BatchUploadFailedItemVO, type BatchUploadResultVO, type BatchUploadSuccessItemVO, type BenefitCategoryVO, type BenefitForm, type BenefitOverrides, type BenefitSummaryVO, type BenefitTaskDetailVO, type BenefitTaskType, type BenefitVO, type BillVO, type BillingModelDistVO, type BillingRecordQuery, type BillingRecordVO, type BillingRefundApplyForm, type BillingRefundAuditForm, type BillingRefundQuery, type BillingRefundStatus, type BillingRefundVO, type BillingSavingsVO, type BillingStatGroupBy, type BillingStatQuery, type BillingStatVO, type BillingSummaryVO, type BillingTrendPointVO, type BillingType, type Block, type BlockDeltaEvent, type BlockKind, type BlockStartEvent, type BlockStopEvent, type CaptchaResult, type ChunkVO, type ChunkingStrategy, type ClaudeContentBlock, type ClaudeMessage, type ClaudeMessageForm, type ColorDistribution, type CompareReportForm, type CompareReportResultVO, type CompatCallQuery, type ConfirmKind, type ConnectionTestResult, ConsoleTransport, type ConversationCreateForm, type ConversationQuery, type ConversationStatus, type ConversationUpdateForm, type ConversationVO, type CostGroupVO, type CostStatQuery, type CostStatVO, CouponAPI, type CouponBatchDistributeForm, type CouponForm, type CouponQuery, type CouponType, type CouponVO, type CouponValidType, type CreditAdjustForm, type CreditLogQuery, type CreditLogSource, type CreditLogVO, type CursorResult, DatasetAPI, type DatasetAddForm, DatasetItemAPI, type DatasetItemCreateForm, type DatasetItemQuery, type DatasetItemSimpleVO, type DatasetItemUpdateForm, type DatasetItemUploadForm, type DatasetItemVO, type DatasetQuery, type DatasetStatistics, type DatasetUpdateForm, type DatasetVO, type DegradeFaultStatVO, type DeleteResultItem, DeptAPI, type DeptForm, type DeptQuery, type DeptVO, DictAPI, type DictForm, type DictPageResult, type DictPageVO, type DictQuery, type DictTypeForm, type DictTypePageResult, type DictTypePageVO, type DictTypeQuery, type DocumentBatchUploadForm, type DocumentImportUrlForm, type DocumentProcessingStatus, type DocumentQuery, type DocumentSource, type DocumentTextForm, type DocumentUploadForm, type DocumentVO, type DowngradeStatVO, type EditMessageForm, type EnabledStatus, type EndpointCreateForm, type EndpointPageQuery, type EndpointResult, type EndpointUpdateForm, ErrorBoundary, type ErrorEvent, type EvalDatasetCreateForm, type EvalDatasetResult, type EvalDatasetType, type EvalDatasetUpdateForm, type EvalFailedSampleItem, type EvalLogQuery, type EvalLogVO, type EvalMetricsVO, type EvalRiskLevel, type EvalRunGateResult, type EvalRunQuery, type EvalRunResult, type EvalRunTaskAck, type EvalRunTaskProgress, type EvalRunTaskResult, type EvalRunTaskStatus, type EvalSampleCreateForm, type EvalSampleResult, type EvalSampleUpdateForm, type EvalTaskStatus, type EvalToolCall, type EvaluationForm, type EvaluationResultVO, type ExportModule, type ExportRequest, type ExportResult, type FailedItem, FavoriteAPI, type FavoriteCount, type FavoriteForm, type FavoriteQuery, type FavoriteSortBy, type FavoriteStatus, type FavoriteTargetType, type FavoriteVO, type Feedback, FeedbackAPI, type FeedbackAssignForm, type FeedbackCloseForm, type FeedbackCreateForm, type FeedbackDetailVO, type FeedbackForm, type FeedbackPageVO, type FeedbackQuery, type FeedbackRating, type FeedbackReplyForm, type FeedbackReplyType, type FeedbackReplyVO, type FeedbackStatsVO, type FeedbackStatus, type FeedbackSupplementForm, type FeedbackType, FileAPI, type FileInfo, type FileQuery, type GrowthChangeType, type GrowthLogQuery, type GrowthLogVO, type GuardrailConfig, type GuardrailRule, type HazeLevel, type HistoryForm, type HistoryQuery, type HotwordForm, type HotwordVO, type ImageEditForm, type ImageFeatureAnalysis, ImageInputHistoryAPI, type ImageTaskQuery, type ImageTaskResponse, type ImageTaskStatus, type ImageTaskVO, type ImageUrlVO, type ImportError, ImportExportAPI, type ImportModule, type ImportReconcileForm, type ImportRequest, type ImportResult, type ImportTaskResult, type IndexStatsVO, type InputHistoryVO, type InstallConfig, type Interrupt, type InterruptEvent, type InterruptType, ItemFileAPI, type ItemFileUpdateForm, type ItemFileUploadForm, type KnowledgeBaseCreateForm, type KnowledgeBaseQuery, type KnowledgeBaseSearchForm, type KnowledgeBaseStatus, type KnowledgeBaseUpdateForm, type KnowledgeBaseVO, type KnowledgeBaseVisibility, type Lighting, type LogEntry, type LogLevel, type LogTransport, Logger, type LoggerStorage, type LoginData, type LoginLogQuery, type LoginLogVO, type LoginResult, type LoginUser, type LowQualityChunkQuery, type LowQualityChunkVO, type McpCallQuery, type McpCallVO, type McpCredentialForm, type McpHealthStatus, type McpHealthVO, type McpMarketPresetVO, type McpNamespaceVO, type McpProtocolType, type McpServerForm, type McpServerQuery, type McpServerVO, type McpToolTestForm, type McpToolTestResult, type McpToolVO, MemberAPI, type MemberAuditAction, type MemberAuditLogVO, type MemberDetailVO, type MemberGrowthAdjustForm, type MemberLevelAdjustForm, type MemberLevelCode, type MemberLevelSource, type MemberPageVO, type MemberProfileVO, type MemberQuery, type MemberStatus, type MemberStatusForm, type MemoryCreateForm, type MemoryQuery, type MemorySource, type MemoryType, type MemoryUpdateForm, type MemoryVO, MenuAPI, type MenuForm, type MenuQuery, MenuTypeEnum, type MenuVO, type Message, MessageAPI, type MessageEndEvent, type MessageList, type MessageListQuery, type MessageQuery, type MessageResume, type MessageSearchQuery, type MessageSend, type MessageSendRequest, type MessageSendResult, type MessageStartEvent, type MessageStatus, type MessageStreamHandlers, MessageTemplateAPI, type MessageTemplateForm, type MessageTemplateQuery, type MessageTemplateVO, type MessageVO, type Meta, ModelAPI, type ModelConfig, type ModelCostDetailForm, type ModelCostDetailVO, type ModelCostForm, type ModelCostQuery, type ModelCostUpdateForm, type ModelCostVO, type ModelPriceBillingUnit, type ModelPriceDetailForm, type ModelPriceDetailVO, type ModelPriceForm, type ModelPriceQuery, type ModelPriceTimeSlot, type ModelPriceTokenType, type ModelPriceUpdateForm, type ModelPriceUsageKind, type ModelPriceVO, type ModelUsageStatVO, type MyOrderQuery, type MyOrderVO, type MyRatingVO, type NextTimesPreview, type NoiseLevel, NotificationSettingAPI, type NotificationSettings, type NotificationSettingsForm, type OfflineAsrForm, type OfflineAsrResultVO, type OpenAIChatMessage, type OpenAICompletionForm, type OpenAIContentPart, type OpenAITool, type OptionType, OrderAPI, type OrderCreateForm, type OrderDetailVO, type OrderPackageType, type OrderPageVO, type OrderQuery, type OrderStatsVO, type OrderStatus, PackageAPI, type PackageDetailVO, type PackageForm, type PackageLevelCode, type PackageOnSaleVO, type PackagePageVO, type PackagePeriod, type PackageQuery, type PackageStatus, type PackageType, type PageQuery, type PageResult, type PayMethod, type PayRequest, type PayResult, type PaymentRecordVO, type Plan, type PlanRevision, type PlanStatus, type PlanTask, type PlanUpdateEvent, type PollOptions, type PresetForm, type PresetQuery, type PresetVO, type PriceResult, PromotionAPI, type PromotionForm, type PromotionPackageForm, type PromotionQuery, type PromotionStatus, type PromotionType, type PromotionVO, type ProviderCreateForm, type ProviderEnabledVO, type ProviderHealth, type ProviderHealthStatVO, type ProviderKeyCreateForm, type ProviderKeyUpdateForm, type ProviderKeyVO, type ProviderPageQuery, type ProviderUpdateForm, type ProviderVO, type RatingCreateForm, type RatingDetailVO, type RatingPageVO, type RatingQuery, type RatingStatsVO, type ReadAllResult, type ReasoningMode, type RecallTestResultVO, type RechargeCreateForm, type RechargeResult, type Recommendation, RecommendationAPI, type RecommendationFeedback, type RecommendationReport, type RecommendationResult, type RecommendationRule, type RecommendationTrendItem, type RecommendedModelVO, type RefundApplyForm, type RefundAuditForm, type RefundQuery, type RefundReasonType, type RefundRecordVO, type RefundStatus, type RegisterData, RemoteTransport, type ReplierType, type RequestData, type Resolution, type ResponseData, ResultEnum, type RetrieveTestForm, type Role, RoleAPI, type RoleForm, type RolePageResult, type RolePageVO, type RoleQuery, type RouteVO, type RunAcceptedResult, type RunHistoryItem, type RunResultStatus, type RunSummary, SESSION_KEY, type SSEEvent, type SSEHandlers, SSEHttpError, type SSERequestConfig, type SSEStreamOptions, type SalesStatsVO, type SceneType, type ScheduleCreateForm, type ScheduleEnabled, type ScheduleInputConfig, type ScheduleInputType, type ScheduleOutputConfig, type ScheduleOutputType, type SchedulePageQuery, type ScheduleStatus, type ScheduleStatusForm, type ScheduleUpdateForm, type ScheduledTaskDetail, type ScheduledTaskListItem, type SearchFilters, type SearchResultItem, type SearchResultVO, type SearchStrategy, type ServiceStatusVO, type SessionInfo, type SignInCalendarVO, type SignInResultVO, type SimpleImageUrlVO, type SkillFileVO, type SkillForm, type SkillMarketVO, type SkillQuery, type SkillSkippedFile, type SkillTestForm, type SkillTestResult, type SkillVO, type StreamAsrSessionForm, type StreamAsrSessionVO, type SubAgentItem, type SubAgentUsage, type SuggestionsEvent, TaskAPI, type TaskCategory, type TaskCreateForm, type TaskQuery, type TaskStatus, type TaskType, type TaskVO, type TestSetCreateForm, type TestSetVO, type ToolCall, type ToolStatus, type TrialStatusVO, type TtsEngineStatusVO, type TtsForm, type TtsResultVO, type UnreadCountVO, type Usage, type UsageEvent, type UsageStatQuery, type UsageStatsVO, UserAPI, type UserCouponStatus, type UserCouponVO, type UserForm, type UserIdentityForwardConfig, type UserInfo, type UserPageVO, type UserQuery, type VersionResult, VoiceAPI, type VoiceVO, WSClient, type WSClientConfig, type WSHandlers, configAxios, createWebSocket, fetchSSE, service };
