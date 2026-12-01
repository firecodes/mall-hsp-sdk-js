"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// index.ts
var index_exports = {};
__export(index_exports, {
  AiAgentAPI: () => ai_agent_default,
  AiBillingAPI: () => ai_billing_default,
  AiConversationAPI: () => ai_conversation_default,
  AiEvalAPI: () => ai_eval_default,
  AiImageAPI: () => ai_image_default,
  AiKnowledgeBaseAPI: () => ai_knowledge_base_default,
  AiMCPAPI: () => ai_mcp_default,
  AiModelAPI: () => ai_model_default,
  AiObservabilityAPI: () => ai_observability_default,
  AiProviderAPI: () => ai_provider_default,
  AiScheduleAPI: () => ai_schedule_default,
  AiSkillAPI: () => ai_skill_default,
  AiUserPreferenceAPI: () => AiUserPreferenceAPI,
  AnnouncementAPI: () => AnnouncementAPI,
  ApiKeyAPI: () => api_key_default,
  AuthAPI: () => auth_default,
  ConsoleTransport: () => ConsoleTransport,
  CouponAPI: () => CouponAPI,
  DatasetAPI: () => dataset_default,
  DatasetItemAPI: () => DatasetItemAPI,
  DeptAPI: () => dept_default,
  DictAPI: () => dict_default,
  ErrorBoundary: () => ErrorBoundary,
  FavoriteAPI: () => favorite_default,
  FeedbackAPI: () => feedback_default,
  FileAPI: () => file_default,
  ImageInputHistoryAPI: () => image_input_default,
  ImportExportAPI: () => import_export_default,
  ItemFileAPI: () => ItemFileAPI,
  Logger: () => Logger,
  MemberAPI: () => member_default,
  MenuAPI: () => menu_default,
  MenuTypeEnum: () => MenuTypeEnum,
  MessageAPI: () => message_default,
  MessageTemplateAPI: () => MessageTemplateAPI,
  ModelAPI: () => model_default,
  NotificationSettingAPI: () => NotificationSettingAPI,
  OrderAPI: () => order_default,
  PackageAPI: () => package_default,
  PromotionAPI: () => PromotionAPI,
  RecommendationAPI: () => recommendation_default,
  RemoteTransport: () => RemoteTransport,
  ResultEnum: () => ResultEnum,
  RoleAPI: () => role_default,
  SESSION_KEY: () => SESSION_KEY,
  SSEHttpError: () => SSEHttpError,
  TaskAPI: () => task_default,
  UserAPI: () => user_default,
  VoiceAPI: () => voice_default,
  configAxios: () => configAxios,
  createWebSocket: () => createWebSocket,
  fetchSSE: () => fetchSSE,
  service: () => service
});
module.exports = __toCommonJS(index_exports);

// src/config/index.ts
var ConfigManager = class {
  constructor() {
    __publicField(this, "callbacks", {});
  }
  setInterceptors(callbacks) {
    this.callbacks = callbacks;
  }
  getInterceptors() {
    return this.callbacks;
  }
};
var configManager = new ConfigManager();
var configAxios = (callback) => {
  configManager.setInterceptors(callback);
};

// src/enums/ResultEnum.ts
var ResultEnum = /* @__PURE__ */ ((ResultEnum2) => {
  ResultEnum2["SUCCESS"] = "00000";
  ResultEnum2["USER_ERROR"] = "A0001";
  ResultEnum2["REPEAT_SUBMIT_ERROR"] = "A0002";
  ResultEnum2["USER_LOGIN_ERROR"] = "A0200";
  ResultEnum2["USER_NOT_EXIST"] = "A0201";
  ResultEnum2["USER_ACCOUNT_LOCKED"] = "A0202";
  ResultEnum2["USER_ACCOUNT_INVALID"] = "A0203";
  ResultEnum2["USERNAME_OR_PASSWORD_ERROR"] = "A0210";
  ResultEnum2["PASSWORD_ENTER_EXCEED_LIMIT"] = "A0211";
  ResultEnum2["CLIENT_AUTHENTICATION_FAILED"] = "A0212";
  ResultEnum2["VERIFY_CODE_TIMEOUT"] = "A0213";
  ResultEnum2["VERIFY_CODE_ERROR"] = "A0214";
  ResultEnum2["TOKEN_INVALID"] = "A0230";
  ResultEnum2["TOKEN_ACCESS_FORBIDDEN"] = "A0231";
  ResultEnum2["AUTHORIZED_ERROR"] = "A0300";
  ResultEnum2["ACCESS_UNAUTHORIZED"] = "A0301";
  ResultEnum2["FORBIDDEN_OPERATION"] = "A0302";
  ResultEnum2["PARAM_ERROR"] = "A0400";
  ResultEnum2["RESOURCE_NOT_FOUND"] = "A0401";
  ResultEnum2["PARAM_IS_NULL"] = "A0410";
  ResultEnum2["USER_UPLOAD_FILE_ERROR"] = "A0700";
  ResultEnum2["USER_UPLOAD_FILE_TYPE_NOT_MATCH"] = "A0701";
  ResultEnum2["USER_UPLOAD_FILE_SIZE_EXCEEDS"] = "A0702";
  ResultEnum2["USER_UPLOAD_IMAGE_SIZE_EXCEEDS"] = "A0703";
  ResultEnum2["PACKAGE_NOT_FOUND"] = "A0520";
  ResultEnum2["PACKAGE_OFF_SHELF"] = "A0521";
  ResultEnum2["PACKAGE_HAS_ORDERS"] = "A0522";
  ResultEnum2["COUPON_NOT_FOUND"] = "A0523";
  ResultEnum2["COUPON_EXPIRED"] = "A0524";
  ResultEnum2["COUPON_ALREADY_USED"] = "A0525";
  ResultEnum2["COUPON_STOCK_EMPTY"] = "A0526";
  ResultEnum2["COUPON_NOT_APPLICABLE"] = "A0527";
  ResultEnum2["COUPON_LIMIT_EXCEEDED"] = "A0528";
  ResultEnum2["COUPON_STATUS_INVALID"] = "A0529";
  ResultEnum2["COUPON_LOCK_FAILED"] = "A052A";
  ResultEnum2["PACKAGE_IN_PROMOTION"] = "A052B";
  ResultEnum2["SYSTEM_EXECUTION_ERROR"] = "B0001";
  ResultEnum2["SYSTEM_EXECUTION_TIMEOUT"] = "B0100";
  ResultEnum2["SYSTEM_ORDER_PROCESSING_TIMEOUT"] = "B0101";
  ResultEnum2["SYSTEM_DISASTER_RECOVERY_TRIGGER"] = "B0200";
  ResultEnum2["FLOW_LIMIT"] = "B0210";
  ResultEnum2["RATE_LIMIT"] = "B0211";
  ResultEnum2["DEGRADATION"] = "B0220";
  ResultEnum2["SYSTEM_RESOURCE_ERROR"] = "B0300";
  ResultEnum2["SYSTEM_RESOURCE_EXHAUSTION"] = "B0310";
  ResultEnum2["SYSTEM_RESOURCE_ACCESS_ERROR"] = "B0320";
  ResultEnum2["SYSTEM_READ_DISK_FILE_ERROR"] = "B0321";
  ResultEnum2["CALL_THIRD_PARTY_SERVICE_ERROR"] = "C0001";
  ResultEnum2["MIDDLEWARE_SERVICE_ERROR"] = "C0100";
  ResultEnum2["INTERFACE_NOT_EXIST"] = "C0113";
  ResultEnum2["MESSAGE_SERVICE_ERROR"] = "C0120";
  ResultEnum2["MESSAGE_DELIVERY_ERROR"] = "C0121";
  ResultEnum2["MESSAGE_CONSUMPTION_ERROR"] = "C0122";
  ResultEnum2["MESSAGE_SUBSCRIPTION_ERROR"] = "C0123";
  ResultEnum2["MESSAGE_GROUP_NOT_FOUND"] = "C0124";
  ResultEnum2["DATABASE_ERROR"] = "C0300";
  ResultEnum2["DATABASE_TABLE_NOT_EXIST"] = "C0311";
  ResultEnum2["DATABASE_COLUMN_NOT_EXIST"] = "C0312";
  ResultEnum2["DATABASE_DUPLICATE_COLUMN_NAME"] = "C0321";
  ResultEnum2["DATABASE_DEADLOCK"] = "C0331";
  ResultEnum2["DATABASE_PRIMARY_KEY_CONFLICT"] = "C0341";
  return ResultEnum2;
})(ResultEnum || {});

// src/logger/env.ts
function isBrowser() {
  return typeof window !== "undefined" && typeof window.addEventListener === "function";
}
function isRN() {
  return typeof navigator !== "undefined" && navigator.product === "ReactNative";
}

// src/logger/performance.ts
var LONG_TASK_WARN_THRESHOLD_MS = 200;
function navigationEntry() {
  if (typeof performance === "undefined") return void 0;
  const entries = performance.getEntriesByType?.("navigation");
  if (entries && entries.length > 0) return entries[0];
  const timing = performance.timing;
  if (!timing) return void 0;
  return timing;
}
function reportMetric(logger, level, message, fields) {
  const entry = {
    type: "performance",
    metric_name: fields.metric_name,
    metric_value: fields.metric_value
  };
  if (fields.navigation_type !== void 0) entry.navigation_type = fields.navigation_type;
  if (fields.resource_url !== void 0) entry.resource_url = fields.resource_url;
  logger.log(level, message, entry);
}
function initWebPerformanceMonitoring(logger) {
  const cleanups = [];
  const obs = globalThis.PerformanceObserver;
  const supportsObserver = typeof obs === "function";
  function observe(entryType, callback, buffered = true) {
    if (!supportsObserver) return;
    try {
      const observer = new obs((list, o) => {
        const entries = Array.isArray(list) ? list : [];
        callback(entries, o);
      });
      observer.observe({ type: entryType, buffered });
      cleanups.push(() => observer.disconnect());
    } catch {
    }
  }
  observe("largest-contentful-paint", (entries) => {
    const last = entries[entries.length - 1];
    if (last && last.startTime > 0) {
      reportMetric(logger, "INFO", "PERFORMANCE_LCP", {
        metric_name: "lcp",
        metric_value: last.startTime,
        navigation_type: navigationEntry()?.navigationType
      });
    }
  });
  let inpValue = 0;
  observe(
    "event",
    (entries) => {
      for (const entry of entries) {
        if (entry.hadRecentInput) continue;
        const duration = entry.duration ?? 0;
        if (duration > inpValue) inpValue = duration;
      }
    },
    false
  );
  const onInpHide = () => {
    if (inpValue > 0) {
      reportMetric(logger, "INFO", "PERFORMANCE_INP", {
        metric_name: "inp",
        metric_value: inpValue
      });
    }
  };
  window.addEventListener("pagehide", onInpHide, { once: true });
  cleanups.push(() => window.removeEventListener("pagehide", onInpHide));
  let clsValue = 0;
  observe("layout-shift", (entries) => {
    for (const entry of entries) {
      if (!entry.hadRecentInput) clsValue += entry.value ?? 0;
    }
  });
  const onClsHide = () => {
    if (clsValue > 0) {
      reportMetric(logger, "INFO", "PERFORMANCE_CLS", {
        metric_name: "cls",
        metric_value: clsValue
      });
    }
  };
  window.addEventListener("pagehide", onClsHide, { once: true });
  cleanups.push(() => window.removeEventListener("pagehide", onClsHide));
  observe("paint", (entries) => {
    for (const entry of entries) {
      if (entry.name === "first-paint") {
        reportMetric(logger, "INFO", "PERFORMANCE_FP", {
          metric_name: "fp",
          metric_value: entry.startTime,
          navigation_type: navigationEntry()?.navigationType
        });
      } else if (entry.name === "first-contentful-paint") {
        reportMetric(logger, "INFO", "PERFORMANCE_FCP", {
          metric_name: "fcp",
          metric_value: entry.startTime,
          navigation_type: navigationEntry()?.navigationType
        });
      }
    }
  });
  const nav = navigationEntry();
  if (nav && nav.responseStart !== void 0 && nav.requestStart !== void 0) {
    reportMetric(logger, "INFO", "PERFORMANCE_TTFB", {
      metric_name: "ttfb",
      metric_value: nav.responseStart - nav.requestStart,
      navigation_type: nav.navigationType
    });
  }
  if (typeof performance !== "undefined") {
    const navStart = performance.timeOrigin ?? nav?.startTime ?? 0;
    if (nav?.domContentLoadedEventEnd !== void 0) {
      reportMetric(logger, "INFO", "PERFORMANCE_DOM_READY", {
        metric_name: "dom_ready",
        metric_value: nav.domContentLoadedEventEnd - navStart,
        navigation_type: nav.navigationType
      });
    }
    if (nav?.loadEventEnd !== void 0) {
      reportMetric(logger, "INFO", "PERFORMANCE_LOAD", {
        metric_name: "load",
        metric_value: nav.loadEventEnd - navStart,
        navigation_type: nav.navigationType
      });
    }
  }
  observe("longtask", (entries) => {
    for (const entry of entries) {
      const duration = entry.duration ?? 0;
      const level = duration > LONG_TASK_WARN_THRESHOLD_MS ? "WARN" : "INFO";
      reportMetric(logger, level, "PERFORMANCE_LONG_TASK", {
        metric_name: "long_task",
        metric_value: duration
      });
    }
  });
  const history = window.history;
  let routeStart = performance?.now?.() ?? 0;
  function startRouteTiming() {
    routeStart = performance?.now?.() ?? Date.now();
  }
  function reportRouteSwitch() {
    const duration = performance?.now ? performance.now() - routeStart : Date.now() - routeStart;
    reportMetric(logger, "INFO", "PERFORMANCE_ROUTE_SWITCH", {
      metric_name: "route_switch",
      metric_value: duration
    });
  }
  if (history && typeof history.pushState === "function") {
    const patch = (type) => {
      const original = history[type].bind(history);
      history[type] = (...args) => {
        startRouteTiming();
        original(...args);
        setTimeout(reportRouteSwitch, 0);
        return void 0;
      };
      cleanups.push(() => {
        history[type] = original;
      });
    };
    patch("pushState");
    patch("replaceState");
  }
  const onPopState = () => {
    startRouteTiming();
    setTimeout(reportRouteSwitch, 0);
  };
  window.addEventListener("popstate", onPopState);
  cleanups.push(() => window.removeEventListener("popstate", onPopState));
  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}

// src/logger/transports.ts
var MAX_BATCH = 50;
var BASE_KEYS = /* @__PURE__ */ new Set([
  "timestamp",
  "level",
  "message",
  "service",
  "app",
  "app_version",
  "url",
  "user_agent",
  "trace_id",
  "error_stack"
]);
var ConsoleTransport = class {
  log(entry) {
    const tag = `[dehaze][${entry.level}]`;
    const extras = Object.entries(entry).filter(([k, v]) => !BASE_KEYS.has(k) && v !== void 0 && v !== "").map(([k, v]) => `${k}=${typeof v === "string" ? v : JSON.stringify(v)}`).join(" ");
    const message = `${entry.message}${extras ? ` ${extras}` : ""} trace_id=${entry.trace_id}`;
    if (entry.level === "ERROR") {
      console.error(tag, message, entry.error_stack ?? "");
    } else if (entry.level === "WARN") {
      console.warn(tag, message);
    } else {
      console.info(tag, message);
    }
  }
  async send() {
  }
};
var RemoteTransport = class {
  constructor(endpoint = "/api/v1/logs/client") {
    __publicField(this, "endpoint", endpoint);
  }
  log() {
  }
  async send(logs) {
    const body = { logs: logs.slice(0, MAX_BATCH) };
    const response = await fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify(body),
      keepalive: true
    });
    if (!response.ok) {
      throw new Error(`remote log upload failed: ${response.status}`);
    }
  }
};

// src/logger/Logger.ts
var QUEUE_KEY = "mall-hsp_logs";
var MAX_QUEUE = 100;
var INITIAL_BACKOFF_MS = 1e3;
var RATE_LIMIT_WINDOW_MS = 6e4;
var RATE_LIMIT_MAX = 20;
var MAX_MESSAGE_LENGTH = 2e3;
var MAX_STACK_LENGTH = 8e3;
var DEDUP_WINDOW_MS = 1e4;
var REPORT_SAMPLE_RATE = {
  ERROR: 100,
  WARN: 50,
  INFO: 0
};
function currentUrl() {
  const wx = globalThis.wx;
  if (wx?.getCurrentPages) {
    try {
      const pages = wx.getCurrentPages();
      const route = pages?.[pages.length - 1]?.route ?? "";
      return route ? `/${route}` : "";
    } catch {
    }
  }
  const uni = globalThis.uni;
  if (uni?.getCurrentPages) {
    try {
      const pages = uni.getCurrentPages();
      const route = pages?.[pages.length - 1]?.route ?? "";
      return route ? `/${route}` : "";
    } catch {
    }
  }
  return isBrowser() && window.location ? window.location.pathname + window.location.search : "";
}
function currentUserAgent() {
  const wx = globalThis.wx;
  if (wx?.getSystemInfoSync) {
    try {
      return `wx ${wx.getSystemInfoSync().model ?? ""}`;
    } catch {
    }
  }
  const uni = globalThis.uni;
  if (uni?.getSystemInfoSync) {
    try {
      return `uni ${uni.getSystemInfoSync().model ?? ""}`;
    } catch {
    }
  }
  if (isRN()) return "ReactNative";
  return typeof navigator !== "undefined" ? navigator.userAgent : "";
}
var _Logger = class _Logger {
  constructor(config) {
    __publicField(this, "app");
    __publicField(this, "appVersion");
    __publicField(this, "transports");
    __publicField(this, "storage");
    __publicField(this, "rateLimitMax");
    __publicField(this, "rateLimitWindowMs");
    __publicField(this, "queue", []);
    __publicField(this, "backoffMs", INITIAL_BACKOFF_MS);
    __publicField(this, "flushTimer");
    __publicField(this, "backoffTimer");
    __publicField(this, "flushing", false);
    __publicField(this, "sentTimestamps", []);
    __publicField(this, "registeredHandlers", []);
    __publicField(this, "disposePerformance");
    // ERROR 去重：相同 message + error_stack fingerprint 在 10s 窗口内只输出首条，
    // 窗口结束时若存在重复则补发一条汇总（dedup_count 标记总次数），避免日志风暴同时保留次数信息
    __publicField(this, "lastErrorFingerprint", 0);
    __publicField(this, "lastErrorTime", 0);
    __publicField(this, "errorDedupCount", 0);
    __publicField(this, "lastDedupEntry");
    __publicField(this, "dedupSummaryTimer");
    this.app = config.app;
    this.appVersion = config.appVersion;
    this.transports = config.transports ?? [new ConsoleTransport()];
    this.storage = config.storage ?? defaultStorage();
    this.rateLimitMax = config.rateLimitMax ?? RATE_LIMIT_MAX;
    this.rateLimitWindowMs = config.rateLimitWindowMs ?? RATE_LIMIT_WINDOW_MS;
    this.loadQueue();
  }
  static install(config) {
    if (config.react !== void 0) {
      bindReact(config.react);
    }
    if (_Logger.instance) {
      _Logger.instance.configure(config);
      return _Logger.instance;
    }
    const logger = new _Logger(config);
    _Logger.instance = logger;
    logger.startGlobalHandlers();
    return logger;
  }
  static getInstance() {
    return _Logger.instance;
  }
  /**
   * 销毁当前实例：清除定时器与全局监听，释放单例。
   * 用于测试隔离、HMR 热更新或应用退出。
   */
  static reset() {
    const logger = _Logger.instance;
    if (!logger) return;
    logger.disposeGlobalHandlers();
    _Logger.instance = void 0;
  }
  /**
   * 二次 install 时更新配置：若传入 transports，先 dispose 旧的全局处理器与定时器
   * （避免日志输出到已失效的 transport），更新 transports 后重新注册，保证全局错误捕获
   * 走新 transport。保留 queue 与限流计数，不丢失未上报日志。
   */
  configure(config) {
    if (config.transports) {
      this.disposeGlobalHandlers();
      this.transports.splice(0, this.transports.length, ...config.transports);
      this.startGlobalHandlers();
    }
  }
  /** 清理全局错误处理器、性能监控、定时器（保留 queue 与限流计数） */
  disposeGlobalHandlers() {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = void 0;
    }
    if (this.backoffTimer) {
      clearTimeout(this.backoffTimer);
      this.backoffTimer = void 0;
    }
    if (this.dedupSummaryTimer) {
      clearTimeout(this.dedupSummaryTimer);
      this.dedupSummaryTimer = void 0;
    }
    this.disposePerformance?.();
    this.disposePerformance = void 0;
    for (const [target, type, handler] of this.registeredHandlers) {
      target.removeEventListener(type, handler);
    }
    this.registeredHandlers.length = 0;
  }
  /** 注册全局错误处理器、性能监控、flush 定时器 */
  startGlobalHandlers() {
    this.registerGlobalHandlers();
    this.startPerformanceMonitoring();
    this.startFlushTimer();
  }
  log(level, message, fields = {}) {
    const entry = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level,
      message: truncate(message, MAX_MESSAGE_LENGTH),
      service: "client",
      app: this.app,
      url: fields.url ?? currentUrl(),
      user_agent: fields.user_agent ?? currentUserAgent(),
      trace_id: fields.trace_id ?? "",
      ...fields
    };
    if (this.appVersion) {
      entry.app_version = this.appVersion;
    }
    if (entry.error_stack) {
      entry.error_stack = truncate(entry.error_stack, MAX_STACK_LENGTH);
    }
    if (level === "ERROR" && this.shouldDedupError(entry)) {
      return;
    }
    this.emit(entry);
  }
  /** 实际输出日志条目：transport 输出 + 采样 + 限流 + 入队。去重汇总补发也走此路径 */
  emit(entry) {
    for (const transport of this.transports) {
      transport.log?.(entry);
    }
    if (Math.random() * 100 > REPORT_SAMPLE_RATE[entry.level]) {
      return;
    }
    if (!this.allowReport()) {
      return;
    }
    this.enqueue(entry);
  }
  error(message, fields = {}) {
    this.log("ERROR", message, fields);
  }
  warn(message, fields = {}) {
    this.log("WARN", message, fields);
  }
  info(message, fields = {}) {
    this.log("INFO", message, fields);
  }
  /**
   * 在请求入口复用/生成 trace_id，并写入全局变量供日志串联。
   *
   * ⚠️ 仅供宿主在非 SDK 请求链路（如 WebSocket、fetch 直调）中手动管理 trace_id 使用。
   * SDK 内部 Axios 请求链路不再调用此方法（trace_id 绑定到 config.metadata，避免并发覆盖）。
   * 全局变量在并发请求下会被覆盖，不应依赖其作为请求间共享的 trace_id 载体。
   */
  ensureTraceId() {
    const traceId = getCurrentTraceId() || generateTraceId();
    setCurrentTraceId(traceId);
    return traceId;
  }
  /**
   * 响应头 X-Trace-Id 回写对齐到全局变量。
   *
   * ⚠️ 仅供宿主手动管理 trace_id 使用。SDK Axios 链路改为对齐到 config.metadata.traceId。
   */
  alignTraceId(traceId) {
    if (traceId) {
      setCurrentTraceId(traceId);
    }
  }
  /** 暴露当前全局 trace_id，供宿主在非 SDK 链路中读取 */
  getTraceId() {
    return getCurrentTraceId();
  }
  allowReport() {
    const now = Date.now();
    while (this.sentTimestamps.length > 0 && this.sentTimestamps[0] <= now - this.rateLimitWindowMs) {
      this.sentTimestamps.shift();
    }
    if (this.sentTimestamps.length >= this.rateLimitMax) {
      return false;
    }
    this.sentTimestamps.push(now);
    return true;
  }
  /**
   * ERROR 去重判定：相同 message + error_stack fingerprint 在 10s 窗口内只输出首条。
   * 窗口内重复命中累加计数并跳过输出；新 fingerprint 或窗口过期时补发上一轮汇总。
   * 返回 true 表示该条应被去重跳过，false 表示正常输出。
   */
  shouldDedupError(entry) {
    const fingerprint = fingerprintHash(entry.message, entry.error_stack);
    const now = Date.now();
    const inWindow = this.lastErrorTime > 0 && now - this.lastErrorTime < DEDUP_WINDOW_MS;
    if (fingerprint === this.lastErrorFingerprint && inWindow) {
      this.errorDedupCount++;
      return true;
    }
    this.flushDedupSummary();
    this.lastErrorFingerprint = fingerprint;
    this.lastErrorTime = now;
    this.errorDedupCount = 1;
    this.lastDedupEntry = entry;
    this.scheduleDedupSummary();
    return false;
  }
  /** 窗口结束时补发汇总条目：携带 dedup_count 标记本轮总次数，message 标注重复次数 */
  flushDedupSummary() {
    if (this.dedupSummaryTimer) {
      clearTimeout(this.dedupSummaryTimer);
      this.dedupSummaryTimer = void 0;
    }
    const count = this.errorDedupCount;
    const original = this.lastDedupEntry;
    this.errorDedupCount = 0;
    this.lastErrorFingerprint = 0;
    this.lastErrorTime = 0;
    this.lastDedupEntry = void 0;
    if (count <= 1 || !original) {
      return;
    }
    this.emit({
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "ERROR",
      message: truncate(`${original.message} (10s \u5185\u91CD\u590D ${count - 1} \u6B21)`, MAX_MESSAGE_LENGTH),
      service: "client",
      app: this.app,
      url: currentUrl(),
      user_agent: currentUserAgent(),
      // 汇总条目沿用首条的 trace_id（首条已由请求链路显式传入），不读全局变量
      trace_id: original.trace_id,
      ...original.error_type ? { error_type: original.error_type } : {},
      ...original.error_source ? { error_source: original.error_source } : {},
      ...original.error_stack ? { error_stack: original.error_stack } : {},
      dedup_count: count,
      ...this.appVersion ? { app_version: this.appVersion } : {}
    });
  }
  scheduleDedupSummary() {
    if (this.dedupSummaryTimer) {
      clearTimeout(this.dedupSummaryTimer);
    }
    this.dedupSummaryTimer = setTimeout(() => {
      this.dedupSummaryTimer = void 0;
      this.flushDedupSummary();
    }, DEDUP_WINDOW_MS);
  }
  enqueue(entry) {
    if (this.queue.length >= MAX_QUEUE) {
      this.queue.shift();
    }
    this.queue.push(entry);
    this.persistQueue();
    if (this.queue.length >= 10) {
      this.flush();
    }
  }
  loadQueue() {
    try {
      const raw = this.storage.getItem(QUEUE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.queue = parsed.slice(-MAX_QUEUE);
      }
    } catch {
    }
  }
  persistQueue() {
    try {
      this.storage.setItem(QUEUE_KEY, JSON.stringify(this.queue));
    } catch {
    }
  }
  async flush() {
    if (this.flushing || this.queue.length === 0) return;
    const transport = this.transports.find(
      (item) => typeof item.send === "function"
    );
    if (!transport) return;
    this.flushing = true;
    try {
      const batch = this.queue.splice(0);
      try {
        await transport.send(batch);
        this.persistQueue();
        this.backoffMs = INITIAL_BACKOFF_MS;
      } catch {
        this.queue.unshift(...batch);
        this.persistQueue();
        this.scheduleBackoff();
      }
    } finally {
      this.flushing = false;
    }
  }
  /** 网络恢复（online 事件）触发补报离线缓存 */
  flushOnOnline() {
    this.flush();
  }
  scheduleBackoff() {
    if (this.backoffTimer) return;
    const delay = this.backoffMs;
    this.backoffMs = Math.min(this.backoffMs * 2, 6e4);
    this.backoffTimer = setTimeout(() => {
      this.backoffTimer = void 0;
      this.flush();
    }, delay);
  }
  startFlushTimer() {
    this.flushTimer = setInterval(() => {
      this.flush();
    }, 3e4);
  }
  registerGlobalHandlers() {
    const wx = globalThis.wx;
    const uni = globalThis.uni;
    const onError = wx?.onError ?? uni?.onError;
    if (typeof onError === "function") {
      onError((error) => {
        this.error(`\u5C0F\u7A0B\u5E8F\u811A\u672C\u5F02\u5E38: ${error}`, {
          error_type: "js",
          error_source: "wx_on_error",
          error_stack: error
        });
      });
    }
    const ErrorUtils = globalThis.ErrorUtils;
    if (ErrorUtils?.setGlobalHandler) {
      const originalHandler = ErrorUtils.getGlobalHandler?.();
      ErrorUtils.setGlobalHandler((error, isFatal) => {
        this.error(
          `RN \u672A\u6355\u83B7\u5F02\u5E38${isFatal ? "\uFF08\u81F4\u547D\uFF09" : ""}: ${error?.message ?? String(error)}`,
          {
            error_type: "js",
            error_source: "error_util_global_handler",
            error_stack: error?.stack ?? String(error)
          }
        );
        originalHandler?.(error, isFatal);
      });
    }
    if (!isBrowser()) return;
    const onWindowError = (event) => {
      if (event.target && event.target !== window) {
        const target = event.target;
        const resourceUrl = target.src || target.src || target.href || target.tagName.toLowerCase();
        this.warn(`\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25: ${resourceUrl}`, {
          error_type: "resource",
          error_source: "resource_error",
          resource_url: resourceUrl
        });
        return;
      }
      const message = event.message || "";
      if (message.includes("ResizeObserver loop") || message.includes("ResizeObserver loop completed with undelivered notifications")) {
        return;
      }
      this.error(event.message || "Uncaught error", {
        error_type: "js",
        error_source: "window.onerror",
        error_stack: event.error?.stack ?? `${event.message} at ${event.filename}:${event.lineno}`
      });
    };
    const onRejection = (event) => {
      const reason = event.reason;
      this.error(`\u672A\u5904\u7406\u7684 Promise \u62D2\u7EDD: ${reason?.message ?? String(reason)}`, {
        error_type: "promise",
        error_source: "unhandledrejection",
        error_stack: reason?.stack ?? String(reason)
      });
    };
    const onOnline = () => {
      this.flushOnOnline();
    };
    this.addHandler(window, "error", onWindowError);
    this.addHandler(window, "unhandledrejection", onRejection);
    this.addHandler(window, "online", onOnline);
  }
  addHandler(target, type, handler) {
    target.addEventListener(type, handler);
    this.registeredHandlers.push([target, type, handler]);
  }
  /** 启动性能采集。按运行时环境适配：Web Vitals / 小程序 wx.getPerformance / RN process_time。不支持时降级跳过。 */
  startPerformanceMonitoring() {
    const wx = globalThis.wx;
    const uni = globalThis.uni;
    const perf = wx?.getPerformance?.() ?? uni?.getPerformance?.();
    if (perf) {
      try {
        const entries = perf.getEntries?.() ?? [];
        for (const e of entries) {
          if (e.entryType === "navigation" && e.duration > 0) {
            this.info("\u5C0F\u7A0B\u5E8F\u9875\u9762\u52A0\u8F7D", {
              metric_name: "load",
              metric_value: e.duration,
              type: "performance"
            });
          }
        }
      } catch {
      }
      return;
    }
    if (isRN()) {
      if (globalThis.performance?.now) {
        try {
          this.info("PERFORMANCE_PROCESS_TIME", {
            metric_name: "process_time",
            metric_value: globalThis.performance.now(),
            type: "performance"
          });
        } catch {
        }
      }
      return;
    }
    if (!isBrowser()) return;
    this.disposePerformance = initWebPerformanceMonitoring(this);
  }
};
__publicField(_Logger, "instance");
var Logger = _Logger;
function truncate(value, max) {
  return value.length > max ? value.slice(0, max) : value;
}
function fingerprintHash(message, errorStack) {
  const str = `${message}|${errorStack ?? ""}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(hash, 31) + str.charCodeAt(i) | 0;
  }
  return hash;
}
var currentTraceId = "";
function randomBytes(count) {
  const bytes = new Uint8Array(count);
  const cryptoObj = globalThis.crypto;
  if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
    cryptoObj.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytes;
}
function generateTraceId() {
  return Array.from(randomBytes(16), (b) => b.toString(16).padStart(2, "0")).join("");
}
function getCurrentTraceId() {
  return currentTraceId;
}
function setCurrentTraceId(traceId) {
  currentTraceId = traceId;
}
var MemoryStorage = class {
  constructor() {
    __publicField(this, "store", /* @__PURE__ */ new Map());
  }
  getItem(key) {
    return this.store.get(key) ?? null;
  }
  setItem(key, value) {
    this.store.set(key, value);
  }
  removeItem(key) {
    this.store.delete(key);
  }
};
function defaultStorage() {
  const wx = globalThis.wx;
  if (wx?.getStorageSync) {
    return {
      getItem: (k) => {
        try {
          return wx.getStorageSync(k) || null;
        } catch {
          return null;
        }
      },
      setItem: (k, v) => {
        try {
          wx.setStorageSync(k, v);
        } catch {
        }
      },
      removeItem: (k) => {
        try {
          wx.removeStorageSync(k);
        } catch {
        }
      }
    };
  }
  const uni = globalThis.uni;
  if (uni?.getStorageSync) {
    return {
      getItem: (k) => {
        try {
          return uni.getStorageSync(k) || null;
        } catch {
          return null;
        }
      },
      setItem: (k, v) => {
        try {
          uni.setStorageSync(k, v);
        } catch {
        }
      },
      removeItem: (k) => {
        try {
          uni.removeStorageSync(k);
        } catch {
        }
      }
    };
  }
  try {
    const AsyncStorage = require("@react-native-async-storage/async-storage");
    if (AsyncStorage?.getItem) {
      const cache = /* @__PURE__ */ new Map();
      AsyncStorage.getItem("mall-hsp_logs").then((raw) => {
        if (raw) cache.set("mall-hsp_logs", raw);
      }).catch(() => {
      });
      return {
        getItem: (k) => cache.get(k) ?? null,
        setItem: (k, v) => {
          cache.set(k, v);
          AsyncStorage.setItem(k, v).catch(() => {
          });
        },
        removeItem: (k) => {
          cache.delete(k);
          AsyncStorage.removeItem(k).catch(() => {
          });
        }
      };
    }
  } catch {
  }
  try {
    const ls = globalThis.localStorage;
    if (ls && typeof ls.getItem === "function") {
      return ls;
    }
  } catch {
  }
  return new MemoryStorage();
}
var reactInstance;
function bindReact(react) {
  reactInstance = react;
}
function getReact() {
  return reactInstance;
}

// src/logger/ErrorBoundary.ts
function createErrorBoundary(react, logger) {
  const { Component } = react;
  return class ErrorBoundary extends Component {
    constructor() {
      super(...arguments);
      __publicField(this, "state", {});
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    componentDidCatch(error, info) {
      logger.error(`React \u7EC4\u4EF6\u6E32\u67D3\u5F02\u5E38: ${error.message}`, {
        error_type: "js",
        error_source: "react_error_boundary",
        error_stack: `${error.stack ?? ""}
Component Stack:
${info.componentStack ?? ""}`
      });
    }
    render() {
      if (this.state.error) {
        return this.props.fallbackRender ? this.props.fallbackRender(this.state.error) : null;
      }
      return this.props.children;
    }
  };
}

// src/logger/index.ts
function ErrorBoundary(props) {
  const logger = Logger.getInstance();
  const react = getReact();
  if (!logger || !react) {
    return props.children;
  }
  const Bound = createErrorBoundary(react, logger);
  return react.createElement(Bound, props);
}

// src/utils/request.ts
var import_axios = __toESM(require("axios"), 1);
var TRACE_HEADER = "X-Trace-Id";
var SLOW_REQUEST_THRESHOLD_MS = 3e3;
function setMetadata(config, patch) {
  config.metadata = { ...config.metadata, ...patch };
}
function buildBizError(message, response) {
  const error = new Error(message || "Business error");
  error.response = response;
  error.config = response.config;
  error.name = "AxiosError";
  error.isAxiosError = true;
  return error;
}
function alignResponseTraceId(response) {
  const header = response.headers?.["x-trace-id"];
  let traceId;
  if (typeof header === "string") {
    traceId = header;
  } else if (Array.isArray(header)) {
    traceId = header[0] ?? "";
  } else {
    traceId = "";
  }
  if (traceId) {
    setMetadata(response.config, { traceId });
  }
}
function reportApiError(error) {
  const logger = Logger.getInstance();
  if (!logger) return;
  const config = error.config;
  const response = error.response;
  if (response) {
    alignResponseTraceId(response);
  }
  const method = (config?.method ?? "GET").toUpperCase();
  const path = config?.url ? config.url.split("?")[0] : "";
  const status = response?.status;
  const code = response?.data?.code;
  const duration = requestDuration(config);
  const traceId = config?.metadata?.traceId ?? "";
  const fields = { method, path, trace_id: traceId };
  if (status !== void 0) fields.status = status;
  if (code !== void 0) fields.code = code;
  if (duration !== void 0) fields.duration = duration;
  if (status === 401) {
    logger.info(`API_UNAUTHORIZED: ${error.message}`, fields);
    return;
  }
  logger.error(`API_ERROR: ${error.message}`, fields);
}
function requestDuration(config) {
  const startTime = config?.metadata?.startTime;
  return startTime !== void 0 ? Date.now() - startTime : void 0;
}
function reportSlowRequest(config) {
  const logger = Logger.getInstance();
  if (!logger) return;
  const duration = requestDuration(config);
  if (duration === void 0 || duration <= SLOW_REQUEST_THRESHOLD_MS) return;
  const method = (config.method ?? "GET").toUpperCase();
  const path = config.url ? config.url.split("?")[0] : "";
  const traceId = config?.metadata?.traceId ?? "";
  logger.warn("SLOW_REQUEST", { method, path, duration, trace_id: traceId });
}
var service = import_axios.default.create({
  baseURL: "",
  timeout: 12e4,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json;charset=utf-8"
  }
});
service.interceptors.request.use(
  (config) => {
    const traceId = generateTraceId();
    config.headers.set(TRACE_HEADER, traceId);
    setMetadata(config, { traceId, startTime: Date.now() });
    const interceptors = configManager.getInterceptors();
    const modifiedConfig = interceptors.onRequest?.(config);
    return modifiedConfig || config;
  },
  (error) => {
    const interceptors = configManager.getInterceptors();
    return Promise.reject(interceptors.onRequestError?.(error) || error);
  }
);
service.interceptors.response.use(
  async (response) => {
    const interceptors = configManager.getInterceptors();
    alignResponseTraceId(response);
    reportSlowRequest(response.config);
    if (response.config.responseType === "arraybuffer" || response.config.responseType === "blob") {
      const contentTypeRaw = response.headers["content-type"];
      let contentType;
      if (typeof contentTypeRaw === "string") {
        contentType = contentTypeRaw;
      } else if (Array.isArray(contentTypeRaw)) {
        contentType = contentTypeRaw[0] ?? "";
      } else {
        contentType = "";
      }
      if (contentType.includes("application/json")) {
        let text;
        if (response.data instanceof Blob) {
          text = await response.data.text();
        } else if (typeof response.data === "string") {
          text = response.data;
        } else if (Buffer.isBuffer(response.data)) {
          text = response.data.toString("utf-8");
        } else {
          text = JSON.stringify(response.data);
        }
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === "object" && "code" in parsed) {
          if (parsed.code !== "00000" /* SUCCESS */) {
            const error = buildBizError(parsed?.msg, response);
            reportApiError(error);
            interceptors.onBizError?.(parsed.code, parsed?.msg ?? "");
            return Promise.reject(error);
          }
          const result4 = await interceptors.onResponse?.({ ...response, data: parsed }) || parsed.data;
          return result4 === null ? void 0 : result4;
        }
        const data3 = new Blob([text], { type: contentType });
        const result3 = await interceptors.onResponse?.({ ...response, data: data3 }) || data3;
        return result3;
      }
      const data2 = response.data instanceof Blob ? response.data : new Blob([response.data], { type: contentType });
      const result2 = await interceptors.onResponse?.({ ...response, data: data2 }) || data2;
      return result2;
    }
    const { code, data } = response.data;
    if (code !== "00000" /* SUCCESS */) {
      const error = buildBizError(response.data?.msg, response);
      reportApiError(error);
      interceptors.onBizError?.(code, response.data?.msg ?? "");
      return Promise.reject(error);
    }
    const result = await interceptors.onResponse?.(response) || data;
    return result === null ? void 0 : result;
  },
  (error) => {
    const interceptors = configManager.getInterceptors();
    const result = interceptors.onResponseError?.(error);
    reportApiError(error);
    return result !== void 0 ? result : Promise.reject(error);
  }
);
function request_default(config) {
  return service.request(config);
}

// src/api/ai-agent/index.ts
var AiAgentAPI = class {
  // ==================== Agent CRUD ====================
  /**
   * Agent 列表（分页）。
   * 管理端返回全量分页；普通用户仅返回启用列表（不分页，直接作为 list）。
   */
  static list(query) {
    return request_default({
      url: "/api/v1/ai/agents",
      method: "get",
      params: query
    });
  }
  /** 可选 Agent 列表（仅启用，供调用方选择，无特殊权限） */
  static listEnabled() {
    return request_default({
      url: "/api/v1/ai/agents/enabled",
      method: "get"
    });
  }
  /** 推理参数系统默认值（登录即可读，供 Agent 配置表单提示"空值继承的系统默认"） */
  static getConfigDefaults() {
    return request_default({
      url: "/api/v1/ai/agents/config-defaults",
      method: "get"
    });
  }
  /** 创建 Agent（管理端） */
  static create(data) {
    return request_default({
      url: "/api/v1/ai/agents",
      method: "post",
      data
    });
  }
  /** Agent 详情 */
  static detail(id) {
    return request_default({
      url: `/api/v1/ai/agents/${id}`,
      method: "get"
    });
  }
  /** 更新 Agent（管理端） */
  static update(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}`,
      method: "put",
      data
    });
  }
  /** 删除 Agent（管理端，软删除） */
  static delete(id) {
    return request_default({
      url: `/api/v1/ai/agents/${id}`,
      method: "delete"
    });
  }
  /** 启停 Agent（管理端） */
  static setStatus(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/status`,
      method: "patch",
      data
    });
  }
  /** Agent 测试预览（管理端，同步返回预览结果） */
  static test(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/test`,
      method: "post",
      // 后端 AgentTestForm 为纯 BaseModel，wire 字段为 conversation_config
      data: {
        message: data.message,
        conversation_config: data.conversationConfig ?? null
      }
    });
  }
  /** 复制 Agent（管理端，生成新 agent_code） */
  static copy(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/copy`,
      method: "post",
      // 后端 AgentCopyForm 为纯 BaseModel（无 camelCase 别名），wire 字段为 agent_code
      data: { agent_code: data.agentCode }
    });
  }
  // ==================== 关联配置（覆盖式） ====================
  /** 设置 Skills（覆盖式，管理端） */
  static setSkills(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/skills`,
      method: "put",
      data
    });
  }
  /** 设置 MCP 命名空间（覆盖式，管理端） */
  static setMcps(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/mcps`,
      method: "put",
      // 后端 AgentMcpForm 为纯 BaseModel，wire 字段为 mcp_namespaces
      data: { mcp_namespaces: data.mcpNamespaces }
    });
  }
  /** 设置子 Agent（覆盖式，管理端） */
  static setSubAgents(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/subagents`,
      method: "put",
      // 后端 AgentSubAgentsForm / AgentSubAgentItem 为纯 BaseModel，wire 字段为 agent_id/endpoint_id
      data: {
        subagents: (data.subagents ?? []).map((s) => ({
          agent_id: s.agentId,
          endpoint_id: s.endpointId ?? null,
          priority: s.priority ?? 0
        }))
      }
    });
  }
  // ==================== 版本管理 ====================
  /** 发布 Agent（管理端，返回新版本号） */
  static publish(id, data) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/publish`,
      method: "post",
      // 后端 AgentPublishForm 为纯 BaseModel，wire 字段为 change_note/force
      data: { change_note: data.changeNote ?? "", force: data.force ?? false }
    });
  }
  /** 版本历史（分页） */
  static versions(id, query) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/versions`,
      method: "get",
      params: query
    });
  }
  /** 版本差异对比（返回字段级 diff 列表） */
  static versionDiff(id, base, target) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/versions/diff`,
      method: "get",
      params: { base, target }
    });
  }
  /** 版本快照详情 */
  static versionDetail(id, versionNo) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/versions/${versionNo}`,
      method: "get"
    });
  }
  /** 回滚到历史版本（管理端，返回新版本号） */
  static rollback(id, versionNo) {
    return request_default({
      url: `/api/v1/ai/agents/${id}/versions/${versionNo}/rollback`,
      method: "post"
    });
  }
  // ==================== 评测 ====================
  /** 创建评测集（管理端） */
  static createEvalDataset(agentId, data) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/datasets`,
      method: "post",
      // 后端 EvalDatasetCreate 为纯 BaseModel，wire 字段为 dataset_type
      data: {
        name: data.name,
        description: data.description ?? "",
        dataset_type: data.datasetType
      }
    });
  }
  /** 评测集列表（管理端） */
  static listEvalDatasets(agentId) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/datasets`,
      method: "get"
    });
  }
  /** 更新评测集（管理端） */
  static updateEvalDataset(agentId, datasetId, data) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/datasets/${datasetId}`,
      method: "patch",
      data
    });
  }
  /** 删除评测集（管理端） */
  static deleteEvalDataset(agentId, datasetId) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/datasets/${datasetId}`,
      method: "delete"
    });
  }
  /** 创建评测样本（管理端） */
  static createEvalSample(agentId, datasetId, data) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/datasets/${datasetId}/samples`,
      method: "post",
      // 后端 EvalSampleCreate 为纯 BaseModel，wire 字段为 snake_case
      data: {
        dataset_id: data.datasetId,
        task_goal: data.taskGoal,
        allowed_input: data.allowedInput ?? null,
        tools: data.tools ?? null,
        expected_process: data.expectedProcess ?? null,
        expected_result: data.expectedResult ?? null,
        forbidden_behavior: data.forbiddenBehavior ?? null,
        risk_level: data.riskLevel ?? "low"
      }
    });
  }
  /** 评测样本列表（管理端） */
  static listEvalSamples(agentId, datasetId) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/datasets/${datasetId}/samples`,
      method: "get"
    });
  }
  /** 更新评测样本（管理端） */
  static updateEvalSample(agentId, sampleId, data) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/samples/${sampleId}`,
      method: "patch",
      // 后端 EvalSampleUpdate 为纯 BaseModel，wire 字段为 snake_case
      data: {
        task_goal: data.taskGoal,
        allowed_input: data.allowedInput,
        tools: data.tools,
        expected_process: data.expectedProcess,
        expected_result: data.expectedResult,
        forbidden_behavior: data.forbiddenBehavior,
        risk_level: data.riskLevel
      }
    });
  }
  /** 删除评测样本（管理端） */
  static deleteEvalSample(agentId, sampleId) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/samples/${sampleId}`,
      method: "delete"
    });
  }
  /** 手动触发评测（回归集，管理端，异步执行，立即返回任务 ID，进度查 getEvalTask） */
  static runEvalAsync(agentId) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/runs`,
      method: "post"
    });
  }
  /** 查询评测任务进度（管理端，完成后返回门禁判定结果） */
  static getEvalTask(agentId, taskId) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/tasks/${taskId}`,
      method: "get"
    });
  }
  /** 评测执行记录（分页，管理端，支持按评测集过滤） */
  static listEvalRuns(agentId, query) {
    return request_default({
      url: `/api/v1/ai/agents/${agentId}/eval/runs`,
      method: "get",
      params: query
    });
  }
  // ==================== A2A 端点管理 ====================
  /** 注册外部 A2A 端点（管理端） */
  static createEndpoint(data) {
    return request_default({
      url: "/api/v1/ai/a2a/endpoints",
      method: "post",
      data
    });
  }
  /** 更新 A2A 端点（管理端） */
  static updateEndpoint(id, data) {
    return request_default({
      url: `/api/v1/ai/a2a/endpoints/${id}`,
      method: "patch",
      data
    });
  }
  /** 删除 A2A 端点（管理端） */
  static deleteEndpoint(id) {
    return request_default({
      url: `/api/v1/ai/a2a/endpoints/${id}`,
      method: "delete"
    });
  }
  /** A2A 端点分页列表（管理端） */
  static listEndpoints(query) {
    return request_default({
      url: "/api/v1/ai/a2a/endpoints",
      method: "get",
      params: query
    });
  }
  /** 刷新端点 Agent Card（管理端，返回刷新后的 Card） */
  static refreshEndpointCard(id) {
    return request_default({
      url: `/api/v1/ai/a2a/endpoints/${id}/refresh-card`,
      method: "post"
    });
  }
};
var ai_agent_default = AiAgentAPI;

// src/api/ai-billing/index.ts
var AiBillingAPI = class {
  // ==================== 用户端接口 ====================
  /**
   * 查询余额与配额使用情况
   *
   * 传 userId 为管理端下钻查询指定用户，不传为当前登录用户。
   */
  static getBalance(userId) {
    return request_default({
      url: "/api/v1/ai-billing/balance",
      method: "get",
      params: userId == null ? void 0 : { userId }
    });
  }
  /** 当前时段消耗汇总（Token 使用量/积分费用），dimension：day-当日 / month-当月 */
  static getSummary(dimension) {
    return request_default({
      url: "/api/v1/ai-billing/summary",
      method: "get",
      params: dimension ? { dimension } : void 0
    });
  }
  /** 分页查询计费明细，query.userId 不传为当前登录用户 */
  static getRecords(query) {
    return request_default({
      url: "/api/v1/ai-billing/records",
      method: "get",
      params: query
    });
  }
  /** 分页查询余额变动流水，query.userId 不传为当前登录用户 */
  static getCreditLogs(query) {
    return request_default({
      url: "/api/v1/ai-billing/credit-logs",
      method: "get",
      params: query
    });
  }
  /** 查询指定月份的月结账单 */
  static getBill(month) {
    return request_default({
      url: `/api/v1/ai-billing/bills/${month}`,
      method: "get"
    });
  }
  /**
   * 下载指定月份的月结账单
   *
   * 与账单查询一致返回 {code,msg,data} JSON 信封，data 为账单内容，前端可另存为文件。
   */
  static downloadBill(month) {
    return request_default({
      url: `/api/v1/ai-billing/bills/${month}/download`,
      method: "get"
    });
  }
  /** 用户申请误扣退款 */
  static applyRefund(data) {
    return request_default({
      url: "/api/v1/ai-billing/refunds",
      method: "post",
      data
    });
  }
  // ==================== 管理员接口 ====================
  /** 管理员多维度统计查询 */
  static getStats(query) {
    return request_default({
      url: "/api/v1/ai-billing/stats",
      method: "get",
      params: query
    });
  }
  /** 管理员手动调整用户积分 */
  static adjustCredits(data) {
    return request_default({
      url: "/api/v1/ai-billing/adjust",
      method: "post",
      data
    });
  }
  /** 管理员审核退款申请 */
  static auditRefund(refundId, data) {
    return request_default({
      url: `/api/v1/ai-billing/refunds/${refundId}/audit`,
      method: "post",
      data
    });
  }
  /** 退款申请列表（管理端审核中心，需 ai:billing:refund） */
  static getRefunds(query) {
    return request_default({
      url: "/api/v1/ai-billing/refunds",
      method: "get",
      params: query
    });
  }
  // ==================== 异常监控（管理端） ====================
  /** 异常计费监控列表（需 ai:billing:stat） */
  static getAnomalies(query) {
    return request_default({
      url: "/api/v1/ai-billing/anomalies",
      method: "get",
      params: query
    });
  }
  // ==================== 成本管理（管理端） ====================
  /** 模型成本配置列表 */
  static getCosts(query) {
    return request_default({
      url: "/api/v1/ai-billing/costs",
      method: "get",
      params: query
    });
  }
  /** 新增模型成本配置 */
  static createCost(data) {
    return request_default({
      url: "/api/v1/ai-billing/costs",
      method: "post",
      data
    });
  }
  /** 更新模型成本配置（仅版本主表字段） */
  static updateCost(id, data) {
    return request_default({
      url: `/api/v1/ai-billing/costs/${id}`,
      method: "put",
      data
    });
  }
  /** 删除模型成本配置 */
  static deleteCost(id) {
    return request_default({
      url: `/api/v1/ai-billing/costs/${id}`,
      method: "delete"
    });
  }
  static getCostStats(query) {
    return request_default({
      url: "/api/v1/ai-billing/cost-stats",
      method: "get",
      params: query
    });
  }
  // ==================== 对账 ====================
  /** 对账数据导入（POST /ai-billing/reconcile/import） */
  static importReconcile(data) {
    return request_default({
      url: "/api/v1/ai-billing/reconcile/import",
      method: "post",
      data
    });
  }
};
var ai_billing_default = AiBillingAPI;

// src/utils/sse.ts
var AI_CHAT_STREAM_EVENT_NAMES = /* @__PURE__ */ new Set([
  "message.start",
  "block.start",
  "block.delta",
  "block.stop",
  "plan.update",
  "interrupt",
  "usage",
  "suggestions",
  "message.end",
  "error",
  "ping"
]);
function isAIChatStreamEvent(name) {
  return name !== void 0 && AI_CHAT_STREAM_EVENT_NAMES.has(name);
}
async function* parseSSEStream(reader) {
  const decoder = new TextDecoder();
  let buffer = "";
  let currentId;
  let currentEvent;
  let dataLines = [];
  const flush = function* () {
    if (dataLines.length > 0) {
      const event = { data: dataLines.join("\n") };
      if (currentId !== void 0) event.id = currentId;
      if (currentEvent !== void 0) event.event = currentEvent;
      yield event;
    }
    dataLines = [];
    currentEvent = void 0;
  };
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    for (const line of lines) {
      const trimmed = line.replace(/\r$/, "");
      if (trimmed === "") {
        yield* flush();
      } else if (trimmed.startsWith("id:")) {
        currentId = trimmed.slice(3).trim();
      } else if (trimmed.startsWith("event:")) {
        currentEvent = trimmed.slice(6).trim();
      } else if (trimmed.startsWith("data:")) {
        dataLines.push(trimmed.slice(5).trim());
      }
    }
  }
  yield* flush();
}
var SSEHttpError = class extends Error {
  constructor(status, statusText, code, msg) {
    super(msg || `SSE request failed: ${status} ${statusText}`);
    /** HTTP 状态码 */
    __publicField(this, "status");
    /** 业务错误码（响应体非业务信封时缺省） */
    __publicField(this, "code");
    /** 业务错误文案（响应体非业务信封时缺省） */
    __publicField(this, "msg");
    this.name = "SSEHttpError";
    this.status = status;
    if (code !== void 0) this.code = code;
    if (msg !== void 0) this.msg = msg;
  }
};
async function readErrorEnvelope(response) {
  try {
    const parsed = JSON.parse(await response.text());
    if (parsed && typeof parsed === "object") {
      const { code, msg } = parsed;
      return {
        ...typeof code === "string" ? { code } : {},
        ...typeof msg === "string" ? { msg } : {}
      };
    }
  } catch {
  }
  return {};
}
async function fetchSSE(config, handlers) {
  const traceId = generateTraceId();
  const headers = {
    Accept: "text/event-stream",
    "X-Trace-Id": traceId,
    ...config.headers || {}
  };
  if ((config.method === "POST" || config.method === "PUT") && config.body !== void 0) {
    headers["Content-Type"] = "application/json;charset=utf-8";
  }
  if (config.lastEventId) {
    headers["Last-Event-ID"] = config.lastEventId;
  }
  const init = {
    method: config.method,
    headers,
    credentials: "include"
  };
  if (config.signal) {
    init.signal = config.signal;
  }
  if ((config.method === "POST" || config.method === "PUT") && config.body !== void 0) {
    init.body = JSON.stringify(config.body);
  }
  try {
    const response = await (config.fetchImpl ?? fetch)(config.url, init);
    if (!response.ok) {
      const envelope = await readErrorEnvelope(response);
      throw new SSEHttpError(response.status, response.statusText, envelope.code, envelope.msg);
    }
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/event-stream")) {
      const text = await response.text();
      handlers.onEvent({ event: "message", data: text });
      handlers.onClose?.();
      return;
    }
    const reader = response.body.getReader();
    for await (const event of parseSSEStream(reader)) {
      if (config.signal?.aborted) break;
      handlers.onEvent(event);
    }
    handlers.onClose?.();
  } catch (error) {
    if (config.signal?.aborted) {
      handlers.onClose?.();
    } else {
      handlers.onError?.(error);
    }
  }
}

// src/api/ai-conversation/index.ts
var import_axios2 = __toESM(require("axios"), 1);
function createStreamDispatcher(handlers) {
  let ended = false;
  return (event) => {
    if (event.id !== void 0) handlers.onEventId?.(event.id);
    const name = event.event;
    if (ended && name !== "suggestions") return;
    if (!event.data) return;
    if (!isAIChatStreamEvent(name)) return;
    let payload;
    try {
      payload = JSON.parse(event.data);
    } catch {
      return;
    }
    switch (name) {
      case "message.start":
        handlers.onStart?.(payload);
        break;
      case "block.start":
        handlers.onBlockStart?.(payload);
        break;
      case "block.delta":
        handlers.onBlockDelta?.(payload);
        break;
      case "block.stop":
        handlers.onBlockStop?.(payload);
        break;
      case "plan.update":
        handlers.onPlanUpdate?.(payload);
        break;
      case "interrupt":
        handlers.onInterrupt?.(payload);
        break;
      case "usage":
        handlers.onUsage?.(payload);
        break;
      case "suggestions":
        handlers.onSuggestions?.(payload);
        break;
      case "message.end":
        ended = true;
        handlers.onEnd?.(payload);
        break;
      case "error":
        handlers.onError?.(payload);
        break;
      case "ping":
        handlers.onPing?.();
        break;
    }
  };
}
function toSSEHandlers(handlers) {
  return {
    onEvent: createStreamDispatcher(handlers),
    onError: (error) => handlers.onNetworkError?.(error),
    onClose: () => handlers.onClose?.()
  };
}
var compatStreamDefaults = {};
if (service.defaults.baseURL !== void 0) compatStreamDefaults.baseURL = service.defaults.baseURL;
if (service.defaults.timeout !== void 0) compatStreamDefaults.timeout = service.defaults.timeout;
if (service.defaults.withCredentials !== void 0) {
  compatStreamDefaults.withCredentials = service.defaults.withCredentials;
}
var compatStreamClient = import_axios2.default.create({ ...compatStreamDefaults });
compatStreamClient.interceptors.request.use((config) => {
  config.headers.set("X-Trace-Id", generateTraceId());
  return configManager.getInterceptors().onRequest?.(config) || config;
});
function resolveApiUrl(path) {
  const base = service.defaults.baseURL || "";
  if (/^https?:\/\//.test(path)) return path;
  return `${base.replace(/\/$/, "")}${path}`;
}
function buildSSEHeaders(extra = {}) {
  const config = {
    headers: { "Content-Type": "application/json;charset=utf-8" }
  };
  const modified = configManager.getInterceptors().onRequest?.(config) || config;
  const headers = { ...extra };
  const cfgHeaders = modified.headers;
  if (cfgHeaders && typeof cfgHeaders === "object") {
    for (const [k, v] of Object.entries(cfgHeaders)) {
      if (typeof v === "string") headers[k] = v;
    }
  }
  return headers;
}
var AiConversationAPI = class {
  // ==================== 会话管理 ====================
  /** 创建对话会话 */
  static createConversation(data = {}) {
    return request_default({
      url: "/api/v1/ai/conversations",
      method: "post",
      data
    });
  }
  /** 会话列表（分页，支持搜索/状态筛选） */
  static getConversations(query) {
    return request_default({
      url: "/api/v1/ai/conversations",
      method: "get",
      params: query
    });
  }
  /**
   * 会话详情（含模型配置、消息数等）
   *
   * query.view=admin 为管理端审计视角，读取任意用户会话并带审计字段（需
   * `ai:conversation:audit`），省略为当前用户。
   */
  static getConversation(id, query) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}`,
      method: "get",
      params: query
    });
  }
  /** 部分更新会话（标题/置顶/状态/模型配置/Agent） */
  static updateConversation(id, data) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}`,
      method: "patch",
      data
    });
  }
  /** 删除会话（软删除，进回收站） */
  static deleteConversation(id) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}`,
      method: "delete"
    });
  }
  /** 恢复软删会话 */
  static restoreConversation(id) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}/restore`,
      method: "post"
    });
  }
  /**
   * 批量操作会话（归档/恢复/删除）。
   *
   * action=delete 时需 `confirm=true` 二次确认，删除后进回收站。
   */
  static batchConversations(data) {
    return request_default({
      url: "/api/v1/ai/conversations/batch",
      method: "post",
      data
    });
  }
  /** 回收站会话列表（分页，含已删除会话） */
  static getTrashConversations(query) {
    return request_default({
      url: "/api/v1/ai/conversations/trash",
      method: "get",
      params: query
    });
  }
  /** 导出会话记录（format=markdown|json，默认 markdown；推理过程默认不导出），返回 Blob 下载 */
  static exportConversation(id, format = "markdown") {
    return request_default({
      url: `/api/v1/ai/conversations/${id}/export`,
      method: "get",
      params: { format },
      responseType: "blob"
    });
  }
  /** 置顶会话 */
  static pinConversation(id) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}/pin`,
      method: "put"
    });
  }
  /** 取消置顶 */
  static unpinConversation(id) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}/unpin`,
      method: "put"
    });
  }
  /** 标记会话已读 */
  static markConversationRead(id) {
    return request_default({
      url: `/api/v1/ai/conversations/${id}/read`,
      method: "put"
    });
  }
  // ==================== 消息（SSE 流式） ====================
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
  static sendMessage(conversationId, data, handlers, options) {
    const controller = new AbortController();
    const idempotencyKey = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    void fetchSSE(
      {
        url: resolveApiUrl(`/api/v1/ai/conversations/${conversationId}/messages`),
        method: "POST",
        body: data,
        headers: buildSSEHeaders({ "Idempotency-Key": idempotencyKey }),
        signal: controller.signal,
        ...options?.fetchImpl ? { fetchImpl: options.fetchImpl } : {}
      },
      toSSEHandlers(handlers)
    );
    return controller;
  }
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
  static resumeMessage(messageId, data, handlers, options) {
    const controller = new AbortController();
    void fetchSSE(
      {
        url: resolveApiUrl(`/api/v1/ai/messages/${messageId}/resume`),
        method: "POST",
        body: data,
        headers: buildSSEHeaders(),
        signal: controller.signal,
        ...options?.fetchImpl ? { fetchImpl: options.fetchImpl } : {}
      },
      toSSEHandlers(handlers)
    );
    return controller;
  }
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
  static reconnectStream(conversationId, streamSessionId, lastEventId, handlers, options) {
    const controller = new AbortController();
    void fetchSSE(
      {
        url: resolveApiUrl(
          `/api/v1/ai/conversations/${conversationId}/messages/stream/${streamSessionId}`
        ),
        method: "GET",
        headers: buildSSEHeaders(),
        lastEventId,
        signal: controller.signal,
        ...options?.fetchImpl ? { fetchImpl: options.fetchImpl } : {}
      },
      toSSEHandlers(handlers)
    );
    return controller;
  }
  /**
   * 会话消息列表（游标分页，按 id 倒序返回）。
   *
   * 向上增量加载更早历史：以本页最小 id 作为下一次的 `before`。
   * 返回即契约 `MessageList`，历史消息是完整 `Message`（含 blocks/plan/pendingInterrupt/usage）。
   */
  static getMessages(conversationId, query) {
    return request_default({
      url: `/api/v1/ai/conversations/${conversationId}/messages`,
      method: "get",
      params: query
    });
  }
  /** 消息详情（完整 Message，含块、计划、待处理中断与用量） */
  static getMessageDetail(messageId, query) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}`,
      method: "get",
      params: query
    });
  }
  /**
   * 查询消息当前待处理的中断。
   *
   * 进入会话时补查（SSE 中断事件只在推流当下出现）；无待处理中断返回 null，
   * 超出 `expiresAt` 的中断 `actionable=false`，不可再 resume。
   */
  static getMessageInterrupt(messageId) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}/interrupt`,
      method: "get"
    });
  }
  /** 某消息的分支列表（全部兄弟消息，后端按时间倒序） */
  static getBranches(conversationId, messageId) {
    return request_default({
      url: `/api/v1/ai/conversations/${conversationId}/messages/${messageId}/branches`,
      method: "get"
    });
  }
  /** 切换当前激活分支（更新会话 currentBranchMessageId，返回更新后的会话） */
  static switchBranch(conversationId, messageId) {
    return request_default({
      url: `/api/v1/ai/conversations/${conversationId}/branches/${messageId}`,
      method: "put"
    });
  }
  /**
   * 重新生成回复（创建分支消息，SSE 流式）。
   *
   * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
   * @returns AbortController
   */
  static regenerate(messageId, handlers, options) {
    const controller = new AbortController();
    void fetchSSE(
      {
        url: resolveApiUrl(`/api/v1/ai/messages/${messageId}/regenerate`),
        method: "POST",
        headers: buildSSEHeaders(),
        signal: controller.signal,
        ...options?.fetchImpl ? { fetchImpl: options.fetchImpl } : {}
      },
      toSSEHandlers(handlers)
    );
    return controller;
  }
  /**
   * 编辑用户消息并重新触发回复（SSE 流式）。
   *
   * @param options 可选注入（fetchImpl，供测试注入假 fetch；缺省用全局 fetch）
   * @returns AbortController
   */
  static editMessage(messageId, data, handlers, options) {
    const controller = new AbortController();
    void fetchSSE(
      {
        url: resolveApiUrl(`/api/v1/ai/messages/${messageId}`),
        method: "PUT",
        body: data,
        headers: buildSSEHeaders(),
        signal: controller.signal,
        ...options?.fetchImpl ? { fetchImpl: options.fetchImpl } : {}
      },
      toSSEHandlers(handlers)
    );
    return controller;
  }
  /** 删除助手回复消息（软删除） */
  static deleteMessage(messageId) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}`,
      method: "delete"
    });
  }
  /** 停止流式输出 / 取消当前推理（返回终态 Message） */
  static stopMessage(messageId) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}/stop`,
      method: "post"
    });
  }
  // ==================== 上下文：产物与记忆 ====================
  /** 会话中间产物列表（分页） */
  static getArtifacts(conversationId, query) {
    return request_default({
      url: `/api/v1/ai/conversations/${conversationId}/artifacts`,
      method: "get",
      params: query
    });
  }
  /** 消息关联产物列表 */
  static getMessageArtifacts(messageId) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}/artifacts`,
      method: "get"
    });
  }
  /** 按业务引用反查产物列表 */
  static getArtifactsByRef(refType, refId) {
    return request_default({
      url: "/api/v1/ai/artifacts/by-ref",
      method: "get",
      params: { refType, refId }
    });
  }
  /** 中间产物详情（含运行时图片 URL 等元数据） */
  static getArtifactDetail(id) {
    return request_default({
      url: `/api/v1/ai/artifacts/${id}/detail`,
      method: "get"
    });
  }
  /** 当前用户长期记忆列表（分页） */
  static getMemories(query) {
    return request_default({
      url: "/api/v1/ai/memories",
      method: "get",
      params: query
    });
  }
  /** 归档记忆分页列表 */
  static getArchivedMemories(query) {
    return request_default({
      url: "/api/v1/ai/memories/archived",
      method: "get",
      params: query
    });
  }
  /** 创建记忆 */
  static createMemory(data) {
    return request_default({
      url: "/api/v1/ai/memories",
      method: "post",
      data
    });
  }
  /** 更新记忆 */
  static updateMemory(id, data) {
    return request_default({
      url: `/api/v1/ai/memories/${id}`,
      method: "put",
      data
    });
  }
  /** 删除单条记忆（软删除，不再注入对话） */
  static deleteMemory(id) {
    return request_default({
      url: `/api/v1/ai/memories/${id}`,
      method: "delete"
    });
  }
  /** 取消归档记忆（`archived` 置 0 并重置衰减计时器，恢复对话注入；未归档 A0502） */
  static unarchiveMemory(id) {
    return request_default({
      url: `/api/v1/ai/memories/${id}/unarchive`,
      method: "post"
    });
  }
  /** 关键词搜索记忆 */
  static searchMemories(keyword, limit = 5) {
    return request_default({
      url: "/api/v1/ai/memories/search",
      method: "get",
      params: { keyword, limit }
    });
  }
  /** 批量清空记忆（confirm 二次确认；30 天内可恢复） */
  static clearMemories(data, confirm = false) {
    return request_default({
      url: "/api/v1/ai/memories/clear",
      method: "post",
      params: { ...data, confirm }
    });
  }
  /** 恢复软删记忆 */
  static restoreMemories(data, confirm = false) {
    return request_default({
      url: "/api/v1/ai/memories/restore",
      method: "post",
      params: { ...data, confirm }
    });
  }
  /** 导出全部记忆（JSON/Markdown），返回 Blob 下载 */
  static exportMemories(fmt = "json") {
    return request_default({
      url: "/api/v1/ai/memories/export",
      method: "get",
      params: { fmt },
      responseType: "blob"
    });
  }
  // ==================== 第三方兼容 ====================
  /** 兼容调用审计查询（当前登录用户，create_time 倒序分页） */
  static getCompatCalls(query) {
    return request_default({
      url: "/api/v1/ai/compat/calls",
      method: "get",
      params: query
    });
  }
  // ==================== 消息反馈 ====================
  /**
   * 会话内当前用户的全部反馈（批量）。
   *
   * 返回契约 `Feedback` 数组；会话内无反馈时为空数组（不是 undefined/null），
   * 供进入会话时一次性还原各消息的点赞/点踩状态，避免逐条查询。
   */
  static getConversationFeedback(conversationId) {
    return request_default({
      url: `/api/v1/ai/conversations/${conversationId}/feedback`,
      method: "get"
    });
  }
  /** 提交/更新反馈（点赞/点踩） */
  static submitFeedback(messageId, data) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}/feedback`,
      method: "post",
      data
    });
  }
  /** 查询消息反馈状态 */
  static getFeedback(messageId) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}/feedback`,
      method: "get"
    });
  }
  /** 撤销反馈 */
  static deleteFeedback(messageId) {
    return request_default({
      url: `/api/v1/ai/messages/${messageId}/feedback`,
      method: "delete"
    });
  }
  // ==================== OpenAI 兼容 API（第三方接入） ====================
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
  static async openaiCompletion(data, apiKey) {
    const headers = {};
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }
    if (data.stream) {
      const response = await compatStreamClient.request({
        url: "/api/v1/chat/completions",
        method: "POST",
        data,
        responseType: "stream",
        headers
      });
      return response.data;
    }
    return request_default({
      url: "/api/v1/chat/completions",
      method: "post",
      data,
      headers
    });
  }
  /** OpenAI 格式模型列表 */
  static openaiModels(apiKey) {
    const headers = {};
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }
    return request_default({
      url: "/api/v1/models",
      method: "get",
      headers
    });
  }
  // ==================== Claude 兼容 API（第三方接入） ====================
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
  static async claudeMessage(data, apiKey) {
    const headers = { "anthropic-version": "2023-06-01" };
    if (apiKey) {
      headers["x-api-key"] = apiKey;
    }
    if (data.stream) {
      const response = await compatStreamClient.request({
        url: "/api/v1/messages",
        method: "POST",
        data,
        responseType: "stream",
        headers
      });
      return response.data;
    }
    return request_default({
      url: "/api/v1/messages",
      method: "post",
      data,
      headers
    });
  }
};
var ai_conversation_default = AiConversationAPI;

// src/api/ai-eval/index.ts
var AiEvalAPI = class {
  /** 评测总览（各 Agent 最近得分/门禁状态/退化标识） */
  static getOverview() {
    return request_default({
      url: "/api/v1/ai/eval-center/overview",
      method: "get"
    });
  }
  /** 评测历史趋势（按 Agent/时间范围过滤） */
  static getTrends(query) {
    return request_default({
      url: "/api/v1/ai/eval-center/trends",
      method: "get",
      params: query
    });
  }
  /** 两次评测 run 得分对比（四维差异 + 样本级差异） */
  static compareRuns(runId, baseRunId) {
    return request_default({
      url: `/api/v1/ai/eval-center/runs/${runId}/compare`,
      method: "get",
      params: { baseRunId }
    });
  }
  /** 判分模型状态（一致性/漂移/门禁暂停提示） */
  static getJudgeStatus() {
    return request_default({
      url: "/api/v1/ai/eval-center/judge-status",
      method: "get"
    });
  }
  /** 人工复核队列（失败样本全量 + 通过样本按比例抽样） */
  static getReviews(query) {
    return request_default({
      url: "/api/v1/ai/eval-center/reviews",
      method: "get",
      params: query
    });
  }
  /** 复核项详情（样本定义 + 实际输出 + 四维得分，供人工据实判定） */
  static getReviewDetail(runId, sampleId) {
    return request_default({
      url: `/api/v1/ai/eval-center/runs/${runId}/samples/${sampleId}`,
      method: "get"
    });
  }
  /** 复核结果回填（判定一致/不一致 + 备注） */
  static submitReview(id, data) {
    return request_default({
      url: `/api/v1/ai/eval-center/reviews/${id}`,
      method: "post",
      data
    });
  }
};
var ai_eval_default = AiEvalAPI;

// src/utils/poll.ts
var DEFAULT_POLL_INTERVAL_MS = 2e3;
var DEFAULT_POLL_TIMEOUT_MS = 12e4;
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// src/api/ai-image/index.ts
var TERMINAL_STATUSES = /* @__PURE__ */ new Set([2, 3, 4]);
var AiImageAPI = class {
  /** 提交图像编辑任务（去雾等），返回 taskId + status */
  static submitImageTask(data) {
    return request_default({
      url: "/api/v1/images/edits",
      method: "post",
      data
    });
  }
  /** 查询图像任务状态（仅任务归属用户可访问） */
  static getImageTask(taskId) {
    return request_default({
      url: `/api/v1/images/tasks/${taskId}`,
      method: "get"
    });
  }
  /** 取消图像任务（幂等，对终态任务直接返回当前状态） */
  static cancelImageTask(taskId) {
    return request_default({
      url: `/api/v1/images/tasks/${taskId}/cancel`,
      method: "post"
    });
  }
  /** 图像任务历史分页列表 */
  static listImageTasks(query) {
    return request_default({
      url: "/api/v1/images/tasks",
      method: "get",
      params: query
    });
  }
  /**
   * 提交图像任务并等待结果（封装 POST + 轮询 GET）
   *
   * - POST 立即返回，若 status=2（COMPLETED，缓存命中）直接返回
   * - status=1（PROCESSING）时按 intervalMs 轮询 GET，直到 COMPLETED/FAILED/CANCELED 或超时
   *
   * 默认：间隔 2s，超时 120s
   */
  static async submitAndWait(data, options) {
    const result = await this.submitImageTask(data);
    options?.onPoll?.(result.status, result.taskId);
    if (result.status !== 1) {
      return result;
    }
    return this.pollImageTask(result.taskId, options);
  }
  /** 轮询图像任务直到终态（COMPLETED=2 / FAILED=3 / CANCELED=4）或超时 */
  static async pollImageTask(taskId, options) {
    const interval = options?.intervalMs ?? DEFAULT_POLL_INTERVAL_MS;
    const timeout = options?.timeoutMs ?? DEFAULT_POLL_TIMEOUT_MS;
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      await sleep(interval);
      const result = await this.getImageTask(taskId);
      options?.onPoll?.(result.status, result.taskId);
      if (TERMINAL_STATUSES.has(result.status)) {
        return result;
      }
    }
    throw new Error(`\u56FE\u50CF\u4EFB\u52A1 ${taskId} \u8D85\u65F6\uFF08${timeout}ms\uFF09`);
  }
};
var ai_image_default = AiImageAPI;

// src/api/ai-knowledge-base/index.ts
var AiKnowledgeBaseAPI = class {
  // ==================== 知识库管理 ====================
  /** 创建知识库 */
  static create(data) {
    return request_default({
      url: "/api/v1/kb",
      method: "post",
      data
    });
  }
  /** 知识库列表（按可见性过滤：私有库仅创建者可见，公共库全员只读） */
  static getList(query) {
    return request_default({
      url: "/api/v1/kb",
      method: "get",
      params: query
    });
  }
  /** 知识库详情（含配置、统计信息） */
  static getDetail(id) {
    return request_default({
      url: `/api/v1/kb/${id}`,
      method: "get"
    });
  }
  /** 编辑知识库（名称/描述/检索策略，分块策略和 embedding 模型不可修改） */
  static update(id, data) {
    return request_default({
      url: `/api/v1/kb/${id}`,
      method: "put",
      data
    });
  }
  /** 删除知识库（软删除，同步删除 ES 索引） */
  static delete(id) {
    return request_default({
      url: `/api/v1/kb/${id}`,
      method: "delete"
    });
  }
  // ==================== 文档管理 ====================
  /** 上传文档（关联已上传文件的 fileId） */
  static uploadDocument(knowledgeBaseId, data) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/documents`,
      method: "post",
      data
    });
  }
  /** 批量上传文档（逐条返回成功/失败结果） */
  static batchUploadDocuments(knowledgeBaseId, data) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/documents/batch`,
      method: "post",
      data
    });
  }
  /** 导入网页为文档 */
  static importUrlDocument(knowledgeBaseId, data) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/documents/import-url`,
      method: "post",
      data
    });
  }
  /** 自定义文本创建文档 */
  static createTextDocument(knowledgeBaseId, data) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/documents/text`,
      method: "post",
      data
    });
  }
  /** 知识库文档列表（含处理状态） */
  static getDocuments(knowledgeBaseId, query) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/documents`,
      method: "get",
      params: query
    });
  }
  /** 文档详情（含解析后内容） */
  static getDocumentDetail(id) {
    return request_default({
      url: `/api/v1/kb/documents/${id}`,
      method: "get"
    });
  }
  /** 删除文档及关联分块 */
  static deleteDocument(id) {
    return request_default({
      url: `/api/v1/kb/documents/${id}`,
      method: "delete"
    });
  }
  /** 重新处理文档（重置状态为 pending，删除旧分块重新走异步流水线） */
  static reprocessDocument(id) {
    return request_default({
      url: `/api/v1/kb/documents/${id}/reprocess`,
      method: "post"
    });
  }
  // ==================== 分块管理 ====================
  /** 文档分块列表（分页） */
  static getChunks(documentId) {
    return request_default({
      url: `/api/v1/kb/documents/${documentId}/chunks`,
      method: "get"
    });
  }
  /** 文档分块预览（基于 fileId + 分块配置，返回分块效果预览，不向量化不写索引） */
  static previewChunks(data) {
    return request_default({
      url: `/api/v1/kb/documents/chunks/preview`,
      method: "post",
      data
    });
  }
  // ==================== 检索 ====================
  /** 知识库检索（支持多知识库、元数据过滤、Rerank） */
  static search(data) {
    return request_default({
      url: "/api/v1/kb/search",
      method: "post",
      data
    });
  }
  /** 检索测试（知识库管理页面的调试工具） */
  static retrieveTest(knowledgeBaseId, data) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/retrieve/test`,
      method: "post",
      data
    });
  }
  // ==================== 管理端 ====================
  /** 知识库索引状态（ES 索引大小/文档数/阈值告警） */
  static getIndexStats(knowledgeBaseId) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/index-stats`,
      method: "get"
    });
  }
  /** 召回测试集分页列表（评估基线随 kb 积累，返回分页 {list,total}） */
  static getTestSets(knowledgeBaseId, query) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/retrieve/test-sets`,
      method: "get",
      params: query
    });
  }
  /** 创建召回测试集（问题 + 期望命中段落） */
  static createTestSet(knowledgeBaseId, data) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/retrieve/test-sets`,
      method: "post",
      data
    });
  }
  /** 执行召回测试集（返回 Recall@K 与命中率） */
  static runTestSet(knowledgeBaseId, testSetId) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/retrieve/test-sets/${testSetId}/run`,
      method: "post"
    });
  }
  /** 低质量片段列表（被点踩片段，反馈闭环反哺检索优化） */
  static getLowQualityChunks(knowledgeBaseId, query) {
    return request_default({
      url: `/api/v1/kb/${knowledgeBaseId}/chunks/low-quality`,
      method: "get",
      params: query
    });
  }
};
var ai_knowledge_base_default = AiKnowledgeBaseAPI;

// src/api/ai-mcp/index.ts
var AiMCPAPI = class {
  // ==================== Server 注册表 ====================
  /** MCP Server 列表（分页） */
  static listServers(query) {
    return request_default({
      url: "/api/v1/ai/mcp/servers",
      method: "get",
      params: query
    });
  }
  /** 注册外部 MCP Server（注册后自动拉取工具清单） */
  static createServer(data) {
    return request_default({
      url: "/api/v1/ai/mcp/servers",
      method: "post",
      data
    });
  }
  /** Server 详情（含工具清单、命名空间） */
  static getServer(id) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}`,
      method: "get"
    });
  }
  /** 更新 Server 配置 */
  static updateServer(id, data) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}`,
      method: "put",
      data
    });
  }
  /** 删除 Server（软删除；校验是否被 Agent 关联，有则提示先解绑） */
  static deleteServer(id) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}`,
      method: "delete"
    });
  }
  /** 启停 Server（status: 1 启用 / 0 禁用） */
  static switchServerStatus(id, status) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/status`,
      method: "patch",
      data: { status }
    });
  }
  // ==================== 健康 / 工具 / 命名空间 ====================
  /** Server 健康探测 */
  static probeHealth(id) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/health`,
      method: "get"
    });
  }
  /** Server 工具清单 */
  static getTools(id) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/tools`,
      method: "get"
    });
  }
  /** 试调用 MCP 工具（管理员验证连通性/参数，不走 LLM） */
  static testTool(id, data) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/tools/test`,
      method: "post",
      data
    });
  }
  /** 命名空间列表（工具分组） */
  static getNamespaces(id) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/namespaces`,
      method: "get"
    });
  }
  /** 配置命名空间（工具分组覆盖式更新） */
  static updateNamespaces(id, data) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/namespaces`,
      method: "put",
      data
    });
  }
  // ==================== 凭据 ====================
  /** 配置外部服务凭据（加密存储，仅录入/更新，不回显明文） */
  static updateCredentials(id, data) {
    return request_default({
      url: `/api/v1/ai/mcp/servers/${id}/credentials`,
      method: "put",
      data
    });
  }
  // ==================== 市场 ====================
  /** MCP 市场目录（内置常用 Server 预设，含已接入状态） */
  static getMarket() {
    return request_default({
      url: "/api/v1/ai/mcp/market",
      method: "get"
    });
  }
  /** 从市场一键接入预设 Server */
  static installPreset(presetId) {
    return request_default({
      url: `/api/v1/ai/mcp/market/${presetId}/install`,
      method: "post"
    });
  }
  // ==================== 调用审计 ====================
  /** 外部 MCP 工具调用审计（分页） */
  static listCalls(query) {
    return request_default({
      url: "/api/v1/ai/mcp/calls",
      method: "get",
      params: query
    });
  }
};
var ai_mcp_default = AiMCPAPI;

// src/api/ai-model/index.ts
var AiModelAPI = class {
  // ==================== 模型 ====================
  /** 模型分页列表（管理员，权限 ai:model:manage） */
  static listModels(query) {
    return request_default({
      url: "/api/v1/ai/models",
      method: "get",
      params: query
    });
  }
  /** 启用模型列表（按登录用户 VIP 等级过滤，无特殊权限；taskTags 逗号分隔、含任一即命中） */
  static listEnabledModels(modelType, taskTags) {
    const params = {};
    if (modelType) params.modelType = modelType;
    if (taskTags) params.taskTags = taskTags;
    return request_default({
      url: "/api/v1/ai/models/enabled",
      method: "get",
      params: Object.keys(params).length > 0 ? params : void 0
    });
  }
  /** 新增模型（管理员，embedding 类型必须传 dimension） */
  static createModel(data) {
    return request_default({
      url: "/api/v1/ai/models",
      method: "post",
      data
    });
  }
  /** 更新模型（管理员，model_id 经 query 参数传递） */
  static updateModel(modelId, data) {
    return request_default({
      url: "/api/v1/ai/models",
      method: "put",
      params: { modelId },
      data
    });
  }
  /** 删除模型（管理员，逻辑删除，model_id 不可复用） */
  static deleteModel(modelId) {
    return request_default({
      url: "/api/v1/ai/models",
      method: "delete",
      params: { modelId }
    });
  }
  /** 模型可用性测试（管理员）：发最小真实推理请求并落库结果 */
  static testModel(modelId) {
    return request_default({
      url: "/api/v1/ai/models/test",
      method: "post",
      params: { modelId }
    });
  }
  // ==================== 模型用户售价（价格版本） ====================
  /** 价格版本分页列表（管理员，model_id 经 query 参数传递） */
  static listPrices(modelId, query) {
    return request_default({
      url: "/api/v1/ai/models/prices",
      method: "get",
      params: { modelId, ...query }
    });
  }
  /** 新增价格版本（管理员，同模型同供应商版本号递增；modelId 随请求体提交） */
  static createPrice(data) {
    return request_default({
      url: "/api/v1/ai/models/prices",
      method: "post",
      data
    });
  }
  /** 更新价格版本（管理员，仅单价单位/生效时间/状态） */
  static updatePrice(priceId, data) {
    return request_default({
      url: `/api/v1/ai/models/prices/${priceId}`,
      method: "put",
      data
    });
  }
  /** 删除价格版本（管理员，主表与档位明细一并逻辑删除） */
  static deletePrice(priceId) {
    return request_default({
      url: `/api/v1/ai/models/prices/${priceId}`,
      method: "delete"
    });
  }
};
var AiUserPreferenceAPI = class {
  /** 查询当前用户偏好（无记录返回 defaultModel: null） */
  static get() {
    return request_default({
      url: "/api/v1/ai/user-preference",
      method: "get"
    });
  }
  /** 保存偏好（defaultModel 传 null 表示清除，回落平台默认模型） */
  static update(data) {
    return request_default({
      url: "/api/v1/ai/user-preference",
      method: "put",
      data
    });
  }
};
var ai_model_default = AiModelAPI;

// src/api/ai-observability/index.ts
var AiObservabilityAPI = class {
  /** 异常总览统计（失败/中断/超时/配额拒绝/高风险调用计数） */
  static getSummary() {
    return request_default({
      url: "/api/v1/ai/observability/summary",
      method: "get"
    });
  }
  /** 过程链检索（分页，支持会话/用户/状态/智能体/模型/时间筛选） */
  static getTraces(query) {
    return request_default({
      url: "/api/v1/ai/observability/traces",
      method: "get",
      params: query
    });
  }
  /** 过程链详情（trace 汇总 + 上下文快照 + LLM 调用回放） */
  static getTraceDetail(traceId) {
    return request_default({
      url: `/api/v1/ai/observability/traces/${traceId}`,
      method: "get"
    });
  }
  /** 会话审计时间线（按轮次组织的事件流；管理员全量，普通用户仅自己会话） */
  static getConversationTimeline(conversationId, query) {
    return request_default({
      url: `/api/v1/ai/observability/conversations/${conversationId}/timeline`,
      method: "get",
      params: query
    });
  }
  /** 会话时间线整体导出（JSON 全量含 raw 原始报文），返回 Blob 下载 */
  static exportConversationTimeline(conversationId) {
    return request_default({
      url: `/api/v1/ai/observability/conversations/${conversationId}/timeline/export`,
      method: "get",
      responseType: "blob"
    });
  }
  /** 过程链导出（按检索条件全量导出 CSV，UTF-8 BOM），返回 Blob 下载 */
  static exportTraces(query) {
    return request_default({
      url: "/api/v1/ai/observability/traces/export",
      method: "get",
      params: query,
      responseType: "blob"
    });
  }
  /** 资源消耗聚合（按 model/agent/user 维度分页 + 按日 Token 趋势） */
  static getCosts(query) {
    return request_default({
      url: "/api/v1/ai/observability/costs",
      method: "get",
      params: query
    });
  }
  /** 性能趋势（按 model/agent 维度 + 日期聚合调用量/成功率/平均延迟） */
  static getTrends(query) {
    return request_default({
      url: "/api/v1/ai/observability/trends",
      method: "get",
      params: query
    });
  }
};
var ai_observability_default = AiObservabilityAPI;

// src/api/ai-provider/index.ts
var AiProviderAPI = class {
  // ==================== 供应商 ====================
  /** 供应商分页列表（管理员，权限 ai:model:manage） */
  static listProviders(query) {
    return request_default({
      url: "/api/v1/ai/providers",
      method: "get",
      params: query
    });
  }
  /** 启用供应商列表（精简视图，不含供应商内部配置，无特殊权限） */
  static listEnabledProviders() {
    return request_default({
      url: "/api/v1/ai/providers/enabled",
      method: "get"
    });
  }
  /** 新增供应商（管理员，保存后后端异步触发连通性测试，结果仅提示不阻断） */
  static createProvider(data) {
    return request_default({
      url: "/api/v1/ai/providers",
      method: "post",
      data
    });
  }
  /** 更新供应商（管理员） */
  static updateProvider(id, data) {
    return request_default({
      url: `/api/v1/ai/providers/${id}`,
      method: "put",
      data
    });
  }
  /** 删除供应商（管理员，软删除） */
  static deleteProvider(id) {
    return request_default({
      url: `/api/v1/ai/providers/${id}`,
      method: "delete"
    });
  }
  // ==================== API Key ====================
  /** 供应商 API Key 列表（管理员） */
  static listKeys(providerId) {
    return request_default({
      url: `/api/v1/ai/providers/${providerId}/keys`,
      method: "get"
    });
  }
  /** 新增 API Key（管理员，响应不含明文） */
  static createKey(providerId, data) {
    return request_default({
      url: `/api/v1/ai/providers/${providerId}/keys`,
      method: "post",
      data
    });
  }
  /** 更新 API Key（管理员） */
  static updateKey(providerId, keyId, data) {
    return request_default({
      url: `/api/v1/ai/providers/${providerId}/keys/${keyId}`,
      method: "put",
      data
    });
  }
  /** 删除 API Key（管理员，软删除） */
  static deleteKey(providerId, keyId) {
    return request_default({
      url: `/api/v1/ai/providers/${providerId}/keys/${keyId}`,
      method: "delete"
    });
  }
  // ==================== 连通性测试 / 熔断 ====================
  /** 供应商连通性测试（管理员，同步返回测试结果） */
  static testConnection(providerId) {
    return request_default({
      url: `/api/v1/ai/providers/${providerId}/test-connection`,
      method: "post"
    });
  }
  /** 手动解除供应商熔断（管理员） */
  static closeCircuit(providerId) {
    return request_default({
      url: `/api/v1/ai/providers/${providerId}/circuit/close`,
      method: "post"
    });
  }
  // ==================== 运营统计 ====================
  /** 运营统计（供应商健康看板/模型用量分布/降级与故障统计，管理员，需 ai:model:manage） */
  static getUsageStats(query) {
    return request_default({
      url: "/api/v1/ai/usage/stats",
      method: "get",
      params: query
    });
  }
};
var ai_provider_default = AiProviderAPI;

// src/api/ai-schedule/index.ts
var AiScheduleAPI = class {
  // ==================== 任务 CRUD ====================
  /** 创建定时任务（保存后返回下次触发时间预览） */
  static create(data) {
    return request_default({
      url: "/api/v1/ai/scheduled-tasks",
      method: "post",
      data
    });
  }
  /** 定时任务列表（分页，按下次触发时间排序，含最近执行结果摘要） */
  static list(query) {
    return request_default({
      url: "/api/v1/ai/scheduled-tasks",
      method: "get",
      params: query
    });
  }
  /**
   * Cron 解释与下次执行时间预览。
   * 集合级路径，不归属任何任务。
   */
  static previewNextTimes(cron, count = 5) {
    return request_default({
      url: "/api/v1/ai/scheduled-tasks/next-times",
      method: "get",
      params: { cron, count }
    });
  }
  /** 定时任务详情 */
  static detail(id) {
    return request_default({
      url: `/api/v1/ai/scheduled-tasks/${id}`,
      method: "get"
    });
  }
  /** 更新定时任务（触发规则/输入来源/输出目标，变更后重算下次触发时间） */
  static update(id, data) {
    return request_default({
      url: `/api/v1/ai/scheduled-tasks/${id}`,
      method: "put",
      data
    });
  }
  /** 删除定时任务（软删除） */
  static delete(id) {
    return request_default({
      url: `/api/v1/ai/scheduled-tasks/${id}`,
      method: "delete"
    });
  }
  // ==================== 启停 / 手动触发 ====================
  /** 启停定时任务（熔断停用后可重新启用，后端会重置连续失败计数） */
  static setStatus(id, data) {
    return request_default({
      url: `/api/v1/ai/scheduled-tasks/${id}/status`,
      method: "patch",
      data
    });
  }
  /**
   * 手动触发一次执行（验证配置/补跑），不改变原定时规则。
   * 无人值守执行可耗时分钟级，受理即返回 `{accepted: true}`，
   * 实际结果由后台写入执行历史并通知用户。
   */
  static run(id) {
    return request_default({
      url: `/api/v1/ai/scheduled-tasks/${id}/run`,
      method: "post"
    });
  }
  // ==================== 执行历史 ====================
  /** 执行历史分页（结果/消耗积分/耗时/失败原因/跳过原因） */
  static history(id, query) {
    return request_default({
      url: `/api/v1/ai/scheduled-tasks/${id}/history`,
      method: "get",
      params: query
    });
  }
};
var ai_schedule_default = AiScheduleAPI;

// src/api/ai-skill/index.ts
var AiSkillAPI = class {
  /** Skill 列表（管理员全量含停用；普通用户仅启用项） */
  static listSkills(query) {
    return request_default({
      url: "/api/v1/ai/skills",
      method: "get",
      params: query
    });
  }
  /** 创建 Skill（遵循 Agent Skills 规范的最小目录：SKILL.md） */
  static createSkill(data) {
    return request_default({
      url: "/api/v1/ai/skills",
      method: "post",
      data
    });
  }
  /**
   * 上传 SKILL 压缩包（zip，遵循 Agent Skills 规范：SKILL.md + reference/script/assets）。
   * 后端自动解析 SKILL.md frontmatter 并校验（name 命名/目录一致/description），
   * 文件内容存对象存储，元数据与文件清单入库。
   */
  static uploadSkill(file, filename) {
    const fd = new FormData();
    const name = filename || (file instanceof File ? file.name : "skill.zip");
    fd.append("file", file, name);
    return request_default({
      url: "/api/v1/ai/skills/upload",
      method: "post",
      data: fd,
      // 置空默认的 application/json，由 axios 按 multipart/form-data 处理（Node 端补 boundary）
      headers: { "Content-Type": void 0 }
    });
  }
  /** Skill 详情 */
  static getSkill(id) {
    return request_default({
      url: `/api/v1/ai/skills/${id}`,
      method: "get"
    });
  }
  /** 读取 SKILL 资源文件内容（须命中该 Skill 的文件清单，返回 Blob） */
  static getSkillFile(id, path) {
    return request_default({
      url: `/api/v1/ai/skills/${id}/file`,
      method: "get",
      params: { path },
      responseType: "blob"
    });
  }
  /** 更新 Skill（新会话生效，进行中会话沿用旧版本） */
  static updateSkill(id, data) {
    return request_default({
      url: `/api/v1/ai/skills/${id}`,
      method: "put",
      data
    });
  }
  /** 删除 Skill（软删除；校验是否被 Agent 关联，有则提示先解绑） */
  static deleteSkill(id) {
    return request_default({
      url: `/api/v1/ai/skills/${id}`,
      method: "delete"
    });
  }
  /** 启停 Skill（status: 1 启用 / 0 禁用） */
  static switchSkillStatus(id, status) {
    return request_default({
      url: `/api/v1/ai/skills/${id}/status`,
      method: "patch",
      data: { status }
    });
  }
  /** 试运行 Skill（以指令为系统提示词真实推理一次；独立调试会话，不入库不推送） */
  static testSkill(id, data) {
    return request_default({
      url: `/api/v1/ai/skills/${id}/test`,
      method: "post",
      data
    });
  }
  // ==================== 市场 ====================
  /** SKILL 市场目录（预设/共享 Skill） */
  static getMarket() {
    return request_default({
      url: "/api/v1/ai/skills/market",
      method: "get"
    });
  }
  /** 将自建 Skill 共享至市场（需先启用） */
  static shareToMarket(id) {
    return request_default({
      url: "/api/v1/ai/skills/market",
      method: "post",
      data: { skillId: id }
    });
  }
};
var ai_skill_default = AiSkillAPI;

// src/api/api-key/index.ts
var ApiKeyAPI = class {
  static create(data) {
    return request_default({
      url: "/api/v1/auth/api-keys",
      method: "post",
      data
    });
  }
  static list() {
    return request_default({
      url: "/api/v1/auth/api-keys",
      method: "get"
    });
  }
  static delete(id) {
    return request_default({
      url: "/api/v1/auth/api-keys/" + id,
      method: "delete"
    });
  }
};
var api_key_default = ApiKeyAPI;

// src/api/auth/index.ts
var AuthAPI = class {
  static login(data) {
    return request_default({
      url: "/api/v1/auth/login",
      method: "post",
      data
    });
  }
  static register(data) {
    return request_default({
      url: "/api/v1/auth/register",
      method: "post",
      data
    });
  }
  static logout() {
    return request_default({
      url: "/api/v1/auth/logout",
      method: "post"
    });
  }
  static getCaptcha() {
    return request_default({
      url: "/api/v1/auth/captcha",
      method: "get"
    });
  }
  static getLoginLogs(query) {
    return request_default({
      url: "/api/v1/auth/login-logs",
      method: "get",
      params: query
    });
  }
  static exportLoginLogs(query) {
    return request_default({
      url: "/api/v1/auth/login-logs/export",
      method: "get",
      params: query,
      responseType: "blob"
    });
  }
  static getSessions(username) {
    return request_default({
      url: "/api/v1/auth/sessions",
      method: "get",
      params: { username }
    });
  }
  static kickSession(sessionId) {
    return request_default({
      url: "/api/v1/auth/sessions/" + sessionId,
      method: "delete"
    });
  }
};
var auth_default = AuthAPI;

// src/api/dataset/index.ts
var DatasetAPI = class {
  // ==================== 数据集接口 ====================
  /**
   * 分页查询数据集列表
   * @param queryParams 查询参数
   */
  static getList(queryParams) {
    return request_default({
      url: "/api/v1/datasets",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 获取子数据集列表（懒加载）
   * @param parentId 父数据集ID
   */
  static getChildren(parentId) {
    return request_default({
      url: `/api/v1/datasets/children/${parentId}`,
      method: "get"
    });
  }
  /**
   * 获取数据集下拉选项列表
   */
  static getOptions() {
    return request_default({
      url: "/api/v1/datasets/options",
      method: "get"
    });
  }
  /**
   * 获取测试集选项（按 taskType 过滤，仅返回含清晰图 GT 的数据集）
   * @param taskType 任务类型
   */
  static getEvaluationOptions(taskType) {
    return request_default({
      url: "/api/v1/datasets/evaluation-options",
      method: "get",
      params: { taskType }
    });
  }
  /**
   * 根据ID获取数据集详细信息
   * @param id 数据集ID
   */
  static getDatasetInfoById(id) {
    return request_default({
      url: `/api/v1/datasets/${id}`,
      method: "get"
    });
  }
  /**
   * 新增数据集
   * @param data 数据集创建表单
   */
  static add(data) {
    return request_default({
      url: "/api/v1/datasets",
      method: "post",
      data
    });
  }
  /**
   * 修改数据集信息
   * @param id 数据集ID
   * @param data 数据集更新表单
   */
  static update(id, data) {
    return request_default({
      url: `/api/v1/datasets/${id}`,
      method: "put",
      data
    });
  }
  /**
   * 删除单个数据集
   * @param id 数据集ID
   */
  static deleteById(id) {
    return request_default({
      url: `/api/v1/datasets/${id}`,
      method: "delete"
    });
  }
  /**
   * 批量删除数据集
   * @param data 批量删除表单
   */
  static batchDelete(data) {
    return request_default({
      url: "/api/v1/datasets/batch",
      method: "delete",
      data
    });
  }
};
var DatasetItemAPI = class {
  /**
   * 分页查询数据项列表
   * @param queryParams 查询参数
   */
  static getList(queryParams) {
    return request_default({
      url: "/api/v1/dataset-items",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 创建空数据项
   * @param data 数据项创建表单
   */
  static add(data) {
    return request_default({
      url: "/api/v1/dataset-items",
      method: "post",
      data
    });
  }
  /**
   * 获取数据项详情
   * @param id 数据项ID
   */
  static getById(id) {
    return request_default({
      url: `/api/v1/dataset-items/${id}`,
      method: "get"
    });
  }
  /**
   * 修改数据项信息
   * @param id 数据项ID
   * @param data 数据项更新表单
   */
  static update(id, data) {
    return request_default({
      url: `/api/v1/dataset-items/${id}`,
      method: "put",
      data
    });
  }
  /**
   * 删除数据项
   * @param id 数据项ID
   */
  static deleteById(id) {
    return request_default({
      url: `/api/v1/dataset-items/${id}`,
      method: "delete"
    });
  }
  /**
   * 创建数据项并上传配对图片
   * @param data 上传表单（使用FormData）
   */
  static uploadImagePair(data) {
    return request_default({
      url: "/api/v1/dataset-items/upload",
      method: "post",
      data,
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  }
  /**
   * 批量创建数据项并上传图片
   * @param data 批量上传表单（使用FormData）
   */
  static batchUpload(data) {
    return request_default({
      url: "/api/v1/dataset-items/batch",
      method: "post",
      data,
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  }
  /**
   * 批量删除数据项
   * @param data 批量删除表单
   */
  static batchDelete(data) {
    return request_default({
      url: "/api/v1/dataset-items/batch",
      method: "delete",
      data
    });
  }
};
var ItemFileAPI = class {
  /**
   * 上传数据项图片
   * @param data 上传表单（使用FormData）
   */
  static upload(data) {
    return request_default({
      url: "/api/v1/item-files",
      method: "post",
      data,
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  }
  /**
   * 获取图片详细信息
   * @param id 图片ID
   */
  static getById(id) {
    return request_default({
      url: `/api/v1/item-files/${id}`,
      method: "get"
    });
  }
  /**
   * 修改图片信息
   * @param id 图片ID
   * @param data 图片更新表单
   */
  static update(id, data) {
    return request_default({
      url: `/api/v1/item-files/${id}`,
      method: "put",
      data
    });
  }
  /**
   * 删除图片
   * @param id 图片ID
   */
  static deleteById(id) {
    return request_default({
      url: `/api/v1/item-files/${id}`,
      method: "delete"
    });
  }
  /**
   * 批量删除图片
   * @param data 批量删除表单
   */
  static batchDelete(data) {
    return request_default({
      url: "/api/v1/item-files/batch",
      method: "delete",
      data
    });
  }
};
var dataset_default = DatasetAPI;

// src/api/dept/index.ts
var DeptAPI = class {
  /**
   * 部门树形表格
   *
   * @param queryParams
   */
  static getList(queryParams) {
    return request_default({
      url: "/api/v1/depts",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 部门下拉列表
   */
  static getOptions() {
    return request_default({
      url: "/api/v1/depts/options",
      method: "get"
    });
  }
  /**
   * 获取部门详情
   *
   * @param id 部门ID
   */
  static getFormData(id) {
    return request_default({
      url: "/api/v1/depts/" + id + "/form",
      method: "get"
    });
  }
  /**
   * 新增部门
   *
   * @param data
   */
  static add(data) {
    return request_default({
      url: "/api/v1/depts",
      method: "post",
      data
    });
  }
  /**
   * 修改部门
   *
   * @param id 部门ID
   * @param data
   */
  static update(id, data) {
    return request_default({
      url: "/api/v1/depts/" + id,
      method: "put",
      data
    });
  }
  /**
   * 删除部门（支持批量，路径参数逗号分隔）
   *
   * @param ids 部门ID字符串，多个以英文逗号(,)分割
   */
  static deleteByIds(ids) {
    if (!ids || !ids.trim()) {
      return Promise.reject(new Error("\u5F85\u5220\u9664\u7684\u90E8\u95E8 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/depts/" + ids,
      method: "delete"
    });
  }
};
var dept_default = DeptAPI;

// src/api/dict/index.ts
var DictAPI = class {
  /**
   * 字典类型分页列表
   *
   * @param queryParams
   */
  static getDictTypePage(queryParams) {
    return request_default({
      url: "/api/v1/dict/types/page",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 字典类型表单数据
   *
   * @param id
   */
  static getDictTypeForm(id) {
    return request_default({
      url: "/api/v1/dict/types/" + id + "/form",
      method: "get"
    });
  }
  /**
   * 新增字典类型
   *
   * @param data
   */
  static addDictType(data) {
    return request_default({
      url: "/api/v1/dict/types",
      method: "post",
      data
    });
  }
  /**
   * 修改字典类型
   *
   * @param id
   * @param data
   */
  static updateDictType(id, data) {
    return request_default({
      url: "/api/v1/dict/types/" + id,
      method: "put",
      data
    });
  }
  /**
   * 删除字典类型
   * @param ids 字典类型ID，多个以英文逗号分割
   * @param force 是否强制删除关联的字典数据
   */
  static deleteDictTypes(ids, force) {
    return request_default({
      url: "/api/v1/dict/types/" + ids,
      method: "delete",
      params: force ? { force: true } : void 0
    });
  }
  /**
   * 获取字典类型的数据项
   *
   * @param typeCode 字典类型编码
   */
  static getDictOptions(typeCode) {
    return request_default({
      url: "/api/v1/dict/" + typeCode + "/options",
      method: "get"
    });
  }
  /**
   * 字典分页列表
   */
  static getDictPage(queryParams) {
    return request_default({
      url: "/api/v1/dict/page",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 获取字典表单数据
   *
   * @param id
   */
  static getDictFormData(id) {
    return request_default({
      url: "/api/v1/dict/" + id + "/form",
      method: "get"
    });
  }
  /**
   * 新增字典
   *
   * @param data
   */
  static addDict(data) {
    return request_default({
      url: "/api/v1/dict",
      method: "post",
      data
    });
  }
  /**
   * 修改字典项
   *
   * @param id
   * @param data
   */
  static updateDict(id, data) {
    return request_default({
      url: "/api/v1/dict/" + id,
      method: "put",
      data
    });
  }
  /**
   * 删除字典
   *
   * @param ids 字典项ID，多个以英文逗号(,)分割
   */
  static deleteDictByIds(ids) {
    return request_default({
      url: "/api/v1/dict/" + ids,
      method: "delete"
    });
  }
};
var dict_default = DictAPI;

// src/api/favorite/index.ts
var FavoriteAPI = class {
  /** 收藏列表分页查询（支持类型筛选、排序、关键词搜索） */
  static getPage(query) {
    return request_default({
      url: "/api/v1/favorites/page",
      method: "get",
      params: query
    });
  }
  /** 添加收藏（同一用户对同一对象只能收藏一次） */
  static add(data) {
    return request_default({
      url: "/api/v1/favorites",
      method: "post",
      data
    });
  }
  /** 批量取消收藏 */
  static deleteByIds(ids) {
    if (!ids || ids.length === 0) {
      return Promise.reject(new Error("\u5F85\u53D6\u6D88\u6536\u85CF\u7684 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/favorites/" + ids.join(","),
      method: "delete"
    });
  }
  /** 检查指定对象是否已收藏（用于前端图标状态判断） */
  static getStatus(targetType, targetId) {
    return request_default({
      url: `/api/v1/favorites/${targetId}/status`,
      method: "get",
      params: { targetType }
    });
  }
  /** 收藏数量统计（按类型分组） */
  static getCount(targetType) {
    return request_default({
      url: "/api/v1/favorites/count",
      method: "get",
      params: targetType ? { targetType } : void 0
    });
  }
};
var favorite_default = FavoriteAPI;

// src/api/feedback/index.ts
var FeedbackAPI = class {
  // ============ 评价接口 ============
  /** 用户端：提交评分 */
  static createRating(data) {
    return request_default({
      url: "/api/v1/feedback/ratings",
      method: "post",
      data
    });
  }
  /** 用户端：修改评分 */
  static updateRating(id, data) {
    return request_default({
      url: "/api/v1/feedback/ratings/" + id,
      method: "put",
      data
    });
  }
  /** 用户端：我的评价列表 */
  static listMyRatings(queryParams) {
    return request_default({
      url: "/api/v1/feedback/ratings/my",
      method: "get",
      params: queryParams
    });
  }
  /** 用户端：按处理记录查评价 */
  static getRatingByPrediction(predictionLogId) {
    return request_default({
      url: "/api/v1/feedback/ratings/by-prediction/" + predictionLogId,
      method: "get"
    });
  }
  /** 后台：评价分页列表 */
  static listRatings(queryParams) {
    return request_default({
      url: "/api/v1/feedback/ratings/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：隐藏评价 */
  static hideRating(id) {
    return request_default({
      url: `/api/v1/feedback/ratings/${id}/hide`,
      method: "put"
    });
  }
  /** 后台：回复评价 */
  static replyRating(id, content) {
    return request_default({
      url: `/api/v1/feedback/ratings/${id}/reply`,
      method: "post",
      data: { content }
    });
  }
  /** 后台：评价统计 */
  static getRatingStats(startTime, endTime) {
    return request_default({
      url: "/api/v1/feedback/ratings/stats",
      method: "get",
      params: { startTime, endTime }
    });
  }
  // ============ 反馈接口 ============
  /** 用户端：提交反馈 */
  static createFeedback(data) {
    return request_default({
      url: "/api/v1/feedback",
      method: "post",
      data
    });
  }
  /** 用户端：我的反馈列表 */
  static listMyFeedback(queryParams) {
    return request_default({
      url: "/api/v1/feedback/my",
      method: "get",
      params: queryParams
    });
  }
  /** 用户端/后台：反馈详情 */
  static getFeedbackDetail(id) {
    return request_default({
      url: "/api/v1/feedback/" + id,
      method: "get"
    });
  }
  /** 用户端：补充说明 */
  static supplementFeedback(id, data) {
    return request_default({
      url: `/api/v1/feedback/${id}/supplement`,
      method: "post",
      data
    });
  }
  /** 后台：反馈分页列表 */
  static listFeedback(queryParams) {
    return request_default({
      url: "/api/v1/feedback/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：分配处理人 */
  static assignFeedback(id, data) {
    return request_default({
      url: `/api/v1/feedback/${id}/assign`,
      method: "put",
      data
    });
  }
  /** 后台：回复反馈 */
  static replyFeedback(id, data) {
    return request_default({
      url: `/api/v1/feedback/${id}/reply`,
      method: "post",
      data
    });
  }
  /** 后台：关闭反馈 */
  static closeFeedback(id, data) {
    return request_default({
      url: `/api/v1/feedback/${id}/close`,
      method: "put",
      data
    });
  }
  /** 后台：设置反馈标签 */
  static updateFeedbackTags(id, tags) {
    return request_default({
      url: `/api/v1/feedback/${id}/tags`,
      method: "put",
      data: tags
    });
  }
  /** 后台：反馈统计 */
  static getFeedbackStats(startTime, endTime) {
    return request_default({
      url: "/api/v1/feedback/stats",
      method: "get",
      params: { startTime, endTime }
    });
  }
};
var feedback_default = FeedbackAPI;

// src/api/file/index.ts
var FileAPI = class {
  /**
   * 文件上传检查（MD5秒传）
   *
   * @param md5 文件md5
   * @returns Promise<FileInfo | null> 文件已存在则返回文件信息，否则返回 null
   */
  static uploadCheck(md5) {
    return request_default({
      url: "/api/v1/files/check",
      method: "get",
      params: { md5 }
    });
  }
  /**
   * 上传文件
   *
   * @param file
   * @param onUploadProgress 上传进度回调
   */
  static upload(file, onUploadProgress) {
    const formData = new FormData();
    formData.append("file", file);
    return request_default({
      url: "/api/v1/files",
      method: "post",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data"
      },
      ...onUploadProgress ? { onUploadProgress } : {}
    });
  }
  /**
   * 删除文件（通过文件ID）
   *
   * @param fileId 文件ID
   */
  static deleteById(fileId) {
    return request_default({
      url: "/api/v1/files",
      method: "delete",
      params: { fileId }
    });
  }
  /**
   * 文件分页查询
   *
   * @param query 查询参数
   */
  static getPage(query) {
    return request_default({
      url: "/api/v1/files/page",
      method: "get",
      params: query
    });
  }
  /**
   * 获取文件详情
   *
   * @param fileId 文件ID
   */
  static getById(fileId) {
    return request_default({
      url: `/api/v1/files/${fileId}`,
      method: "get"
    });
  }
  /**
   * 下载文件（返回 Blob，适用于浏览器端下载）
   *
   * @param objectName 文件存储对象名
   */
  static download(objectName) {
    return request_default({
      url: `/api/v1/files/download/${objectName}`,
      method: "get",
      responseType: "blob"
    });
  }
};
var file_default = FileAPI;

// src/api/image-input/index.ts
var ImageInputHistoryAPI = class {
  /** 分页查询历史记录 */
  static getPage(query) {
    return request_default({
      url: "/api/v1/image-input/history",
      method: "get",
      params: query
    });
  }
  /** 获取历史记录详情 */
  static getById(id) {
    return request_default({
      url: `/api/v1/image-input/history/${id}`,
      method: "get"
    });
  }
  /** 创建历史记录 */
  static create(data) {
    return request_default({
      url: "/api/v1/image-input/history",
      method: "post",
      data
    });
  }
  /** 删除单条历史记录 */
  static deleteById(id) {
    return request_default({
      url: `/api/v1/image-input/history/${id}`,
      method: "delete"
    });
  }
  /** 批量删除历史记录 */
  static batchDelete(ids) {
    return request_default({
      url: "/api/v1/image-input/history/batch",
      method: "delete",
      data: { ids }
    });
  }
  /** 清空当前用户所有历史记录 */
  static clearAll() {
    return request_default({
      url: "/api/v1/image-input/history/clear",
      method: "delete"
    });
  }
};
var image_input_default = ImageInputHistoryAPI;

// src/api/import-export/index.ts
var ImportExportAPI = class {
  /**
   * 简单查询条件导出（GET）
   *
   * - 同步模式：返回 Blob（文件流）
   * - 异步模式：返回 ExportResult（含 taskId）
   *
   * @param module 模块标识
   * @param params 查询参数（含 format/async/fields 及模块特定筛选条件）
   */
  static export(module2, params) {
    const { fields, ...rest } = params;
    const query = { ...rest };
    if (fields && fields.length > 0) {
      query.fields = fields.join(",");
    }
    return request_default({
      url: `/api/v1/${module2}/_export`,
      method: "get",
      params: query,
      responseType: "blob"
    });
  }
  /**
   * 复杂查询条件导出（POST 请求体）
   *
   * - 同步模式：返回 Blob（文件流）
   * - 异步模式：返回 ExportResult（含 taskId）
   *
   * @param module 模块标识
   * @param data 查询参数（请求体传递）
   */
  static exportByPost(module2, data) {
    return request_default({
      url: `/api/v1/${module2}/_export`,
      method: "post",
      data,
      responseType: "blob"
    });
  }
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
  static import(module2, params, file) {
    const formData = new FormData();
    formData.append("file", file);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== void 0 && value !== null) {
        formData.append(key, String(value));
      }
    });
    return request_default({
      url: `/api/v1/${module2}/_import`,
      method: "post",
      data: formData,
      headers: { "Content-Type": "multipart/form-data" }
    });
  }
  /**
   * 下载导入模板
   *
   * @param module 模块标识
   * @param format 文件格式：excel(默认) / csv
   */
  static downloadTemplate(module2, format = "excel") {
    return request_default({
      url: `/api/v1/${module2}/template`,
      method: "get",
      params: { format },
      responseType: "blob"
    });
  }
};
var import_export_default = ImportExportAPI;

// src/api/member/index.ts
var MemberAPI = class {
  /** 当前用户会员信息 */
  static getProfile() {
    return request_default({
      url: "/api/v1/members/profile",
      method: "get"
    });
  }
  /** 成长值变动明细 */
  static getGrowthLogs(queryParams) {
    return request_default({
      url: "/api/v1/members/growth-logs",
      method: "get",
      params: queryParams
    });
  }
  /** 每日签到 */
  static signIn() {
    return request_default({
      url: "/api/v1/members/sign-in",
      method: "post"
    });
  }
  /** 签到日历 */
  static getSignInCalendar(year, month) {
    return request_default({
      url: "/api/v1/members/sign-in/calendar",
      method: "get",
      params: { year, month }
    });
  }
  /** 后台：会员分页列表 */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/members/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：会员详情 */
  static getDetail(userId) {
    return request_default({
      url: "/api/v1/members/" + userId,
      method: "get"
    });
  }
  /** 后台：等级调整 */
  static adjustLevel(userId, data) {
    return request_default({
      url: "/api/v1/members/" + userId + "/level",
      method: "put",
      data
    });
  }
  /** 后台：成长值调整 */
  static adjustGrowth(userId, data) {
    return request_default({
      url: "/api/v1/members/" + userId + "/growth",
      method: "put",
      data
    });
  }
  /** 后台：冻结/解冻 */
  static updateStatus(userId, data) {
    return request_default({
      url: "/api/v1/members/" + userId + "/status",
      method: "put",
      data
    });
  }
  /** 当前用户会员权益汇总（含 AI 功能限额明细） */
  static getBenefitSummary() {
    return request_default({
      url: "/api/v1/members/benefit-summary",
      method: "get"
    });
  }
  /** 当前用户试用开通状态 */
  static getTrialStatus() {
    return request_default({
      url: "/api/v1/members/trial-status",
      method: "get"
    });
  }
  /** 后台：权益配置列表 */
  static listBenefits() {
    return request_default({
      url: "/api/v1/members/benefits",
      method: "get"
    });
  }
  /** 后台：修改权益配置 */
  static updateBenefit(levelCode, data) {
    return request_default({
      url: "/api/v1/members/benefits/" + levelCode,
      method: "put",
      data
    });
  }
  /** 后台：会员成长值流水 */
  static getAdminGrowthLogs(userId, queryParams) {
    return request_default({
      url: "/api/v1/members/" + userId + "/growth-logs",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：会员消费记录（订单列表 VO） */
  static getConsumptionRecords(userId, queryParams) {
    return request_default({
      url: "/api/v1/members/" + userId + "/consumption-records",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：会员本月权益使用明细 */
  static getBenefitUsage(userId) {
    return request_default({
      url: "/api/v1/members/" + userId + "/benefit-usage",
      method: "get"
    });
  }
  /** 后台：会员操作日志（Mongo 审计日志） */
  static getOperationLogs(userId, queryParams) {
    return request_default({
      url: "/api/v1/members/" + userId + "/operation-logs",
      method: "get",
      params: queryParams
    });
  }
};
var member_default = MemberAPI;

// src/api/menu/index.ts
var MenuAPI = class {
  /**
   * 获取路由列表
   */
  static getRoutes() {
    return request_default({
      url: "/api/v1/menus/routes",
      method: "get"
    });
  }
  /**
   * 获取菜单树形列表
   *
   * @param queryParams
   */
  static getList(queryParams) {
    return request_default({
      url: "/api/v1/menus",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 获取菜单下拉数据源
   */
  static getOptions() {
    return request_default({
      url: "/api/v1/menus/options",
      method: "get"
    });
  }
  /**
   * 获取菜单表单数据
   *
   * @param id
   */
  static getFormData(id) {
    return request_default({
      url: "/api/v1/menus/" + id + "/form",
      method: "get"
    });
  }
  /**
   * 添加菜单
   *
   * @param data
   * @returns void (后端不返回创建的菜单ID)
   */
  static add(data) {
    return request_default({
      url: "/api/v1/menus",
      method: "post",
      data
    });
  }
  /**
   * 修改菜单
   *
   * @param id
   * @param data
   */
  static update(id, data) {
    return request_default({
      url: "/api/v1/menus/" + id,
      method: "put",
      data
    });
  }
  /**
   * 修改菜单显示状态
   *
   * @param menuId
   * @param visible
   */
  static updateVisible(menuId, visible) {
    return request_default({
      url: "/api/v1/menus/" + menuId,
      method: "patch",
      data: { visible }
    });
  }
  /**
   * 删除菜单（支持批量，路径参数逗号分隔）
   *
   * @param ids 菜单ID字符串，多个以英文逗号(,)分割
   */
  static deleteByIds(ids) {
    if (!ids || !ids.trim()) {
      return Promise.reject(new Error("\u5F85\u5220\u9664\u7684\u83DC\u5355 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/menus/" + ids,
      method: "delete"
    });
  }
};
var menu_default = MenuAPI;

// src/api/message/index.ts
var MessageAPI = class {
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/messages",
      method: "get",
      params: queryParams
    });
  }
  static getUnreadCount() {
    return request_default({
      url: "/api/v1/messages/unread-count",
      method: "get"
    });
  }
  static getDetail(id) {
    return request_default({
      url: "/api/v1/messages/" + id,
      method: "get"
    });
  }
  static markRead(id) {
    return request_default({
      url: `/api/v1/messages/${id}/_read`,
      method: "patch"
    });
  }
  static markAllRead(type) {
    return request_default({
      url: "/api/v1/messages/_read-all",
      method: "patch",
      params: type ? { type } : void 0
    });
  }
  static deleteByIds(ids) {
    return request_default({
      url: "/api/v1/messages/" + ids,
      method: "delete"
    });
  }
  static search(queryParams) {
    return request_default({
      url: "/api/v1/messages/search",
      method: "get",
      params: queryParams
    });
  }
  static send(data) {
    return request_default({
      url: "/api/v1/messages/send",
      method: "post",
      data
    });
  }
};
var AnnouncementAPI = class {
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/announcements/page",
      method: "get",
      params: queryParams
    });
  }
  static create(data) {
    return request_default({
      url: "/api/v1/announcements",
      method: "post",
      data
    });
  }
  static getDetail(id) {
    return request_default({
      url: "/api/v1/announcements/" + id,
      method: "get"
    });
  }
  static update(id, data) {
    return request_default({
      url: "/api/v1/announcements/" + id,
      method: "put",
      data
    });
  }
  static deleteById(id) {
    return request_default({
      url: "/api/v1/announcements/" + id,
      method: "delete"
    });
  }
  static send(id) {
    return request_default({
      url: `/api/v1/announcements/${id}/_send`,
      method: "post"
    });
  }
  static cancel(id) {
    return request_default({
      url: `/api/v1/announcements/${id}/_cancel`,
      method: "patch"
    });
  }
};
var MessageTemplateAPI = class {
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/message-templates/page",
      method: "get",
      params: queryParams
    });
  }
  static getDetail(id) {
    return request_default({
      url: "/api/v1/message-templates/" + id,
      method: "get"
    });
  }
  static update(id, data) {
    return request_default({
      url: "/api/v1/message-templates/" + id,
      method: "put",
      data
    });
  }
};
var NotificationSettingAPI = class {
  static get() {
    return request_default({
      url: "/api/v1/notification-settings",
      method: "get"
    });
  }
  static update(data) {
    return request_default({
      url: "/api/v1/notification-settings",
      method: "patch",
      data
    });
  }
};
var message_default = MessageAPI;

// src/api/model/index.ts
var TERMINAL_STATUSES2 = /* @__PURE__ */ new Set([2, 3]);
var ModelAPI = class {
  // ===== 评估 =====
  /** 执行效果评估（PSNR/SSIM/LPIPS等），返回 logId + status */
  static evaluate(data) {
    return request_default({
      url: "/api/v1/evaluation",
      method: "post",
      data
    });
  }
  /** 查询评估任务状态 */
  static getEvalTaskStatus(taskId) {
    return request_default({
      url: `/api/v1/evaluation/${taskId}`,
      method: "get"
    });
  }
  /**
   * 提交评估并等待结果（封装 POST + 轮询 GET）
   *
   * - POST 立即返回，若 status=2（COMPLETED）直接返回
   * - status=1（PROCESSING）时按 intervalMs 轮询 GET，直到 COMPLETED/FAILED 或超时
   *
   * 默认：间隔 2s，超时 120s
   */
  static async evaluateAndWait(data, options) {
    const result = await this.evaluate(data);
    if (result.status !== 1) {
      return result;
    }
    return this.pollEvalTask(result.logId, options);
  }
  /** 轮询评估任务直到终态（COMPLETED=2 / FAILED=3）或超时 */
  static async pollEvalTask(logId, options) {
    const interval = options?.intervalMs ?? DEFAULT_POLL_INTERVAL_MS;
    const timeout = options?.timeoutMs ?? DEFAULT_POLL_TIMEOUT_MS;
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      await sleep(interval);
      const result = await this.getEvalTaskStatus(logId);
      options?.onPoll?.(result.status);
      if (TERMINAL_STATUSES2.has(result.status)) {
        return result;
      }
    }
    throw new Error(`\u8BC4\u4F30\u4EFB\u52A1 ${logId} \u8D85\u65F6\uFF08${timeout}ms\uFF09`);
  }
  /** 获取评估日志分页列表 */
  static getEvalLogs(query) {
    return request_default({
      url: "/api/v1/evaluation/logs",
      method: "get",
      params: query
    });
  }
  /** 获取评估指标历史（当前用户，仅已完成任务） */
  static getEvalMetrics(query) {
    return request_default({
      url: "/api/v1/evaluation/metrics",
      method: "get",
      params: query
    });
  }
  // ===== 参数预设 =====
  /** 参数预设列表（系统预设 + 用户自定义） */
  static getPresets(query) {
    return request_default({
      url: "/api/v1/presets",
      method: "get",
      params: query
    });
  }
  /** 创建自定义预设 */
  static createPreset(data) {
    return request_default({
      url: "/api/v1/presets",
      method: "post",
      data
    });
  }
  /** 更新自定义预设 */
  static updatePreset(id, data) {
    return request_default({
      url: `/api/v1/presets/${id}`,
      method: "put",
      data
    });
  }
  /** 删除自定义预设 */
  static deletePreset(id) {
    return request_default({
      url: `/api/v1/presets/${id}`,
      method: "delete"
    });
  }
  // ===== 对比报告（效果对比） =====
  /** 生成对比报告（异步任务） */
  static generateReport(data) {
    return request_default({
      url: "/api/v1/compare/report",
      method: "post",
      data
    });
  }
  /** 查询对比报告任务状态（报告生成完成后返回下载URL） */
  static getReportStatus(taskId) {
    return request_default({
      url: `/api/v1/compare/report/${taskId}`,
      method: "get"
    });
  }
};
var model_default = ModelAPI;

// src/api/order/index.ts
var OrderAPI = class {
  /** 用户端：创建订单 */
  static create(data) {
    return request_default({
      url: "/api/v1/orders",
      method: "post",
      data
    });
  }
  /** 用户端：我的订单列表 */
  static listMy(queryParams) {
    return request_default({
      url: "/api/v1/orders/my",
      method: "get",
      params: queryParams
    });
  }
  /** 用户端/后台：订单详情 */
  static getDetail(orderNo) {
    return request_default({
      url: "/api/v1/orders/" + orderNo,
      method: "get"
    });
  }
  /** 用户端：取消订单 */
  static cancel(orderNo, reason) {
    return request_default({
      url: `/api/v1/orders/${orderNo}/cancel`,
      method: "put",
      params: { reason }
    });
  }
  /** 用户端：发起支付 */
  static pay(orderNo, data) {
    return request_default({
      url: `/api/v1/orders/${orderNo}/pay`,
      method: "post",
      data
    });
  }
  /** 用户端：申请退款 */
  static applyRefund(orderNo, data) {
    return request_default({
      url: `/api/v1/orders/${orderNo}/refund`,
      method: "post",
      data
    });
  }
  /** 用户端：查询余额账户（可用/冻结余额） */
  static getBalance() {
    return request_default({
      url: "/api/v1/orders/balance",
      method: "get"
    });
  }
  /** 用户端：余额退款 */
  static balanceRefund(data) {
    return request_default({
      url: "/api/v1/orders/balance-refund",
      method: "post",
      data
    });
  }
  /** 后台：余额退款审核（原路退回渠道后扣减可用余额） */
  static approveBalanceRefund(refundId, data) {
    return request_default({
      url: `/api/v1/orders/balance-refunds/${refundId}/audit`,
      method: "put",
      data
    });
  }
  /** 用户端：创建余额充值订单（渠道统一下单，返回支付参数） */
  static createRecharge(data) {
    return request_default({
      url: "/api/v1/orders/recharge",
      method: "post",
      data
    });
  }
  /** 用户端：修改自动续费设置 */
  static updateAutoRenewConfig(data) {
    return request_default({
      url: "/api/v1/orders/auto-renew/config",
      method: "put",
      data
    });
  }
  /** 用户端：查询自动续费配置 */
  static getAutoRenewConfig(packageId) {
    return request_default({
      url: "/api/v1/orders/auto-renew/config",
      method: "get",
      params: { packageId }
    });
  }
  /** 后台：订单分页列表 */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/orders/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：退款审核列表 */
  static listRefunds(queryParams) {
    return request_default({
      url: "/api/v1/orders/refunds/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：退款审核通过 */
  static approveRefund(refundId, data) {
    return request_default({
      url: `/api/v1/orders/refunds/${refundId}/approve`,
      method: "put",
      data
    });
  }
  /** 后台：退款审核驳回 */
  static rejectRefund(refundId, data) {
    return request_default({
      url: `/api/v1/orders/refunds/${refundId}/reject`,
      method: "put",
      data
    });
  }
  /** 后台：订单统计 */
  static getStats(startTime, endTime) {
    return request_default({
      url: "/api/v1/orders/stats",
      method: "get",
      params: { startTime, endTime }
    });
  }
};
var order_default = OrderAPI;

// src/api/package/index.ts
var PackageAPI = class {
  /** 用户端：在售套餐列表（支持按商品类型过滤，对应商店分类 Tab） */
  static listOnSale(packageType) {
    return request_default({
      url: "/api/v1/packages",
      method: "get",
      params: packageType ? { packageType } : void 0
    });
  }
  /** 用户端：套餐详情 */
  static getDetail(id) {
    return request_default({
      url: "/api/v1/packages/" + id,
      method: "get"
    });
  }
  /** 价格计算（下单前预览） */
  static calculatePrice(packageId, userCouponId) {
    return request_default({
      url: "/api/v1/packages/calculate-price",
      method: "get",
      params: { packageId, userCouponId }
    });
  }
  /** 后台：套餐分页列表 */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/packages/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：获取套餐表单数据 */
  static getForm(id) {
    return request_default({
      url: "/api/v1/packages/" + id + "/form",
      method: "get"
    });
  }
  /** 后台：新增套餐 */
  static add(data) {
    return request_default({
      url: "/api/v1/packages",
      method: "post",
      data
    });
  }
  /** 后台：修改套餐 */
  static update(id, data) {
    return request_default({
      url: "/api/v1/packages/" + id,
      method: "put",
      data
    });
  }
  /** 后台：上架/下架 */
  static updateStatus(id, status) {
    return request_default({
      url: "/api/v1/packages/" + id + "/status",
      method: "put",
      params: { status }
    });
  }
  /** 后台：删除套餐（路径参数，逗号分隔） */
  static deleteByIds(ids) {
    if (!ids || !ids.trim()) {
      return Promise.reject(new Error("\u5F85\u5220\u9664\u7684\u5957\u9910 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/packages/" + ids,
      method: "delete"
    });
  }
  /** 后台：销售统计 */
  static getSalesStats() {
    return request_default({
      url: "/api/v1/packages/sales/stats",
      method: "get"
    });
  }
};
var CouponAPI = class {
  /** 用户端：我的优惠券列表 */
  static listMy(status) {
    return request_default({
      url: "/api/v1/packages/coupons/my",
      method: "get",
      params: status !== void 0 ? { status } : void 0
    });
  }
  /** 用户端：领取优惠券 */
  static receive(couponId) {
    return request_default({
      url: "/api/v1/packages/coupons/" + couponId + "/receive",
      method: "post"
    });
  }
  /** 后台：优惠券分页列表 */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/packages/coupons/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：创建优惠券 */
  static add(data) {
    return request_default({
      url: "/api/v1/packages/coupons",
      method: "post",
      data
    });
  }
  /** 后台：批量发放优惠券 */
  static batchDistribute(data) {
    return request_default({
      url: "/api/v1/packages/coupons/batch",
      method: "post",
      data
    });
  }
  /** 后台：修改优惠券 */
  static update(id, data) {
    return request_default({
      url: "/api/v1/packages/coupons/" + id,
      method: "put",
      data
    });
  }
  /** 后台：删除优惠券（路径参数，逗号分隔） */
  static deleteByIds(ids) {
    if (!ids || !ids.trim()) {
      return Promise.reject(new Error("\u5F85\u5220\u9664\u7684\u4F18\u60E0\u5238 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/packages/coupons/" + ids,
      method: "delete"
    });
  }
};
var package_default = PackageAPI;
var PromotionAPI = class {
  /** 后台：促销活动分页列表 */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/packages/promotions/page",
      method: "get",
      params: queryParams
    });
  }
  /** 后台：创建促销活动 */
  static add(data) {
    return request_default({
      url: "/api/v1/packages/promotions",
      method: "post",
      data
    });
  }
  /** 后台：修改促销活动 */
  static update(id, data) {
    return request_default({
      url: "/api/v1/packages/promotions/" + id,
      method: "put",
      data
    });
  }
  /** 后台：促销活动上架/下架 */
  static updateStatus(id, status) {
    return request_default({
      url: `/api/v1/packages/promotions/${id}/status`,
      method: "put",
      params: { status }
    });
  }
  /** 后台：删除促销活动 */
  static delete(id) {
    return request_default({
      url: "/api/v1/packages/promotions/" + id,
      method: "delete"
    });
  }
  /** 后台：关联套餐 */
  static bindPackages(id, data) {
    return request_default({
      url: `/api/v1/packages/promotions/${id}/packages`,
      method: "put",
      data
    });
  }
};

// src/api/recommendation/index.ts
var RecommendationAPI = class {
  /**
   * 图像特征分析（F-REC-001）
   * POST /api/v1/recommendations/analyze
   *
   * 上传图片或指定 imageId，返回 7 维特征分析结果。
   * 业务错误码：A0401(imageId方式不支持)、A0400(参数缺失)、A0701(格式不支持)
   */
  static analyze(data) {
    return request_default({
      url: "/api/v1/recommendations/analyze",
      method: "post",
      data
    });
  }
  /**
   * 获取模型推荐（F-REC-002）
   * GET /api/v1/recommendations/models
   *
   * 基于分析结果返回 Top 3 推荐模型及匹配度和理由。
   */
  static getModelRecommendations(params) {
    return request_default({
      url: "/api/v1/recommendations/models",
      method: "get",
      params
    });
  }
  /**
   * 提交推荐反馈（F-REC-003）
   * POST /api/v1/recommendations/feedback
   *
   * 仅允许反馈本人产生的推荐记录，他人记录返回 A0401。
   */
  static submitFeedback(data) {
    return request_default({
      url: "/api/v1/recommendations/feedback",
      method: "post",
      data
    });
  }
  /**
   * 获取推荐规则配置（管理员，F-REC-004）
   * GET /api/v1/recommendations/rules
   *
   * 权限标识：sys:recommendation:rule:view
   */
  static getRules() {
    return request_default({
      url: "/api/v1/recommendations/rules",
      method: "get"
    });
  }
  /**
   * 更新推荐规则配置（管理员，F-REC-004）
   * PUT /api/v1/recommendations/rules
   *
   * 权限标识：sys:recommendation:rule:edit
   * 后端契约：id 通过 query 参数传递（id=0 表示新增），请求体为规则表单。
   * 业务错误码：A0400(权重/场景类型/算法列表不合法)、A0401(规则不存在)
   */
  static updateRule(id, data) {
    return request_default({
      url: "/api/v1/recommendations/rules",
      method: "put",
      params: { id },
      data
    });
  }
  /**
   * 推荐效果报表（管理员，F-REC-004）
   * GET /api/v1/recommendations/report
   *
   * 权限标识：sys:recommendation:report
   */
  static getReport(params) {
    return request_default({
      url: "/api/v1/recommendations/report",
      method: "get",
      params
    });
  }
};
var recommendation_default = RecommendationAPI;

// src/api/role/index.ts
var RoleAPI = class {
  /**
   * 获取角色分页数据
   *
   * @param queryParams
   */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/roles/page",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 获取角色下拉数据源
   */
  static getOptions() {
    return request_default({
      url: "/api/v1/roles/options",
      method: "get"
    });
  }
  /**
   * 获取角色的菜单ID集合
   *
   * @param roleId
   */
  static getRoleMenuIds(roleId) {
    return request_default({
      url: "/api/v1/roles/" + roleId + "/menuIds",
      method: "get"
    });
  }
  /**
   * 分配菜单权限给角色
   *
   * @param roleId
   * @param menuIds 菜单ID数组
   */
  static updateRoleMenus(roleId, menuIds) {
    return request_default({
      url: "/api/v1/roles/" + roleId + "/menus",
      method: "patch",
      data: menuIds
    });
  }
  /**
   * 获取角色表单数据
   *
   * @param id 角色ID
   */
  static getFormData(id) {
    return request_default({
      url: "/api/v1/roles/" + id + "/form",
      method: "get"
    });
  }
  /**
   * 添加角色
   *
   * @param data
   */
  static add(data) {
    return request_default({
      url: "/api/v1/roles",
      method: "post",
      data
    });
  }
  /**
   * 更新角色
   *
   * @param id 角色ID
   * @param data
   */
  static update(id, data) {
    return request_default({
      url: "/api/v1/roles/" + id,
      method: "put",
      data
    });
  }
  /**
   * 更新角色状态
   *
   * @param roleId 角色ID
   * @param status 状态(1-启用;0-禁用)
   */
  static updateStatus(roleId, status) {
    return request_default({
      url: "/api/v1/roles/" + roleId + "/status",
      method: "patch",
      params: { status }
    });
  }
  /**
   * 批量删除角色（路径参数，逗号分隔）
   *
   * @param ids 角色ID字符串，多个以英文逗号(,)分割
   */
  static deleteByIds(ids) {
    if (!ids || !ids.trim()) {
      return Promise.reject(new Error("\u5F85\u5220\u9664\u7684\u89D2\u8272 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/roles/" + ids,
      method: "delete"
    });
  }
};
var role_default = RoleAPI;

// src/api/task/index.ts
var TaskAPI = class {
  /**
   * 创建任务
   *
   * @param data 任务创建表单（type 必填，targetId/targetIds/options 会被打包为 paramsJson 发送）
   * @param idempotencyKey 客户端幂等键（可选），相同键返回已有任务
   */
  static create(data, idempotencyKey) {
    const { type, ...rest } = data;
    const hasExtra = Object.keys(rest).length > 0;
    return request_default({
      url: "/api/v1/tasks",
      method: "post",
      data: { type, paramsJson: hasExtra ? JSON.stringify(rest) : void 0 },
      ...idempotencyKey && { headers: { "Idempotency-Key": idempotencyKey } }
    });
  }
  /**
   * 查询任务状态
   *
   * @param taskId 任务ID
   */
  static getStatus(taskId) {
    return request_default({
      url: `/api/v1/tasks/${taskId}`,
      method: "get"
    });
  }
  /**
   * 下载任务结果（返回 Blob）
   *
   * @param taskId 任务ID
   */
  static download(taskId) {
    return request_default({
      url: `/api/v1/tasks/${taskId}/download`,
      method: "get",
      responseType: "blob"
    });
  }
  /**
   * 取消任务
   *
   * @param taskId 任务ID
   */
  static cancel(taskId) {
    return request_default({
      url: `/api/v1/tasks/${taskId}/cancel`,
      method: "post"
    });
  }
  /**
   * 重试失败的任务
   *
   * @param taskId 任务ID
   */
  static retry(taskId) {
    return request_default({
      url: `/api/v1/tasks/${taskId}/retry`,
      method: "post"
    });
  }
  /**
   * 任务列表分页查询
   *
   * @param query 查询参数
   */
  static getPage(query) {
    return request_default({
      url: "/api/v1/tasks",
      method: "get",
      params: query
    });
  }
};
var task_default = TaskAPI;

// src/api/user/index.ts
var UserAPI = class {
  /**
   * 登录成功后获取用户信息（昵称、头像、权限集合和角色集合）
   */
  static getInfo() {
    return request_default({
      url: "/api/v1/auth/me",
      method: "get"
    });
  }
  /**
   * 获取用户分页列表
   *
   * @param queryParams
   */
  static getPage(queryParams) {
    return request_default({
      url: "/api/v1/users/page",
      method: "get",
      params: queryParams
    });
  }
  /**
   * 获取用户表单详情
   *
   * @param userId
   */
  static getFormData(userId) {
    return request_default({
      url: "/api/v1/users/" + userId + "/form",
      method: "get"
    });
  }
  /**
   * 添加用户
   *
   * @param data
   */
  static add(data) {
    return request_default({
      url: "/api/v1/users",
      method: "post",
      data
    });
  }
  /**
   * 修改用户
   *
   * @param id
   * @param data
   */
  static update(id, data) {
    return request_default({
      url: "/api/v1/users/" + id,
      method: "put",
      data
    });
  }
  /**
   * 修改用户密码（PATCH，请求体传参）
   *
   * @param id 用户ID
   * @param password 新密码
   */
  static updatePassword(id, password) {
    return request_default({
      url: "/api/v1/users/" + id + "/password",
      method: "patch",
      data: { password }
    });
  }
  /**
   * 修改用户状态（PATCH，query param）
   *
   * @param id 用户ID
   * @param status 状态(1-启用;0-禁用)
   */
  static updateStatus(id, status) {
    return request_default({
      url: "/api/v1/users/" + id + "/status",
      method: "patch",
      params: { status }
    });
  }
  /**
   * 删除用户（路径参数，逗号分隔）
   *
   * @param ids 用户ID字符串，多个以英文逗号(,)分割
   */
  static deleteByIds(ids) {
    if (!ids || !ids.trim()) {
      return Promise.reject(new Error("\u5F85\u5220\u9664\u7684\u7528\u6237 ID \u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A"));
    }
    return request_default({
      url: "/api/v1/users/" + ids,
      method: "delete"
    });
  }
};
var user_default = UserAPI;

// src/utils/websocket.ts
var WSClient = class {
  constructor(config) {
    __publicField(this, "ws", null);
    __publicField(this, "config");
    __publicField(this, "reconnectAttempts", 0);
    __publicField(this, "manualClosed", false);
    __publicField(this, "reconnectTimer", null);
    this.config = {
      autoReconnect: true,
      maxReconnectAttempts: 3,
      reconnectInterval: 3e3,
      ...config
    };
  }
  /** 建立连接 */
  connect() {
    this.manualClosed = false;
    this.reconnectAttempts = 0;
    this.doConnect();
  }
  /** 发送文本消息 */
  send(data) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(data);
    }
  }
  /** 发送二进制数据（PCM 音频块等） */
  sendBinary(data) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(data);
    }
  }
  /** 主动关闭连接（不触发重连） */
  close(code, reason) {
    this.manualClosed = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close(code, reason);
  }
  /** 当前连接是否已建立 */
  isOpen() {
    return this.ws?.readyState === WebSocket.OPEN;
  }
  doConnect() {
    this.ws = new WebSocket(this.config.url, this.config.protocols);
    this.ws.binaryType = "arraybuffer";
    this.ws.onopen = () => {
      this.reconnectAttempts = 0;
      this.config.handlers.onOpen?.();
    };
    this.ws.onmessage = (event) => {
      if (typeof event.data === "string") {
        this.config.handlers.onMessage?.(event.data);
      } else if (event.data instanceof ArrayBuffer) {
        this.config.handlers.onBinaryMessage?.(event.data);
      } else if (event.data instanceof Blob) {
        this.config.handlers.onBinaryMessage?.(event.data);
      }
    };
    this.ws.onerror = (error) => {
      this.config.handlers.onError?.(error);
    };
    this.ws.onclose = (event) => {
      this.config.handlers.onClose?.(event.code, event.reason);
      if (!this.manualClosed && this.config.autoReconnect) {
        this.scheduleReconnect();
      }
    };
  }
  scheduleReconnect() {
    if (this.reconnectAttempts >= this.config.maxReconnectAttempts) {
      return;
    }
    this.reconnectAttempts++;
    this.config.handlers.onReconnect?.(this.reconnectAttempts);
    this.reconnectTimer = setTimeout(() => {
      this.doConnect();
    }, this.config.reconnectInterval);
  }
};
function createWebSocket(config) {
  return new WSClient(config);
}

// src/api/voice/index.ts
var VoiceAPI = class {
  /**
   * 将后端返回的 WS 相对路径（`/ws/asr?...`）解析为可连接地址。
   *
   * 后端只返回相对路径（外部可见 origin 由客户端解析）：
   * - baseURL 为空（浏览器同源部署）：保持相对路径，`new WebSocket` 按页面
   *   origin 解析，https 页面自动得到 wss，经反代/vite 代理转发 `/ws` 即可
   * - baseURL 非空（如 Node 集成测试直连后端）：基于 baseURL 拼绝对地址
   *   （http→ws / https→wss）
   */
  static resolveWsUrl(path) {
    if (/^wss?:\/\//.test(path)) return path;
    const base = service.defaults.baseURL || "";
    if (!base) return path;
    return `${base.replace(/^http/, "ws").replace(/\/$/, "")}${path}`;
  }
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
  static async startStreamAsr(form, handlers) {
    const session = await this.createStreamAsrSession(form);
    const ws = createWebSocket({
      url: this.resolveWsUrl(session.wsUrl),
      handlers: {
        onMessage: (data) => {
          try {
            const msg = JSON.parse(data);
            handlers.onMessage(msg);
          } catch {
          }
        },
        ...handlers.onOpen ? { onOpen: handlers.onOpen } : {},
        ...handlers.onClose ? { onClose: handlers.onClose } : {},
        ...handlers.onError ? { onError: handlers.onError } : {},
        ...handlers.onReconnect ? { onReconnect: handlers.onReconnect } : {}
      }
    });
    ws.connect();
    return {
      sessionId: session.sessionId,
      ws,
      sendAudio: (chunk) => {
        ws.sendBinary(chunk);
      },
      stop: () => {
        ws.send("EOS");
      },
      close: () => {
        ws.close();
      }
    };
  }
  /** 创建流式 ASR 会话（获取 WebSocket 连接信息） */
  static createStreamAsrSession(data) {
    return request_default({
      url: "/api/v1/voice/asr/stream-session",
      method: "post",
      data
    });
  }
  /** 离线 ASR 识别（multipart 直传音频文件） */
  static offlineAsr(data) {
    const formData = new FormData();
    formData.append("file", data.file);
    if (data.model) {
      formData.append("model", data.model);
    }
    return request_default({
      url: "/api/v1/voice/asr/offline",
      method: "post",
      data: formData,
      headers: { "Content-Type": "multipart/form-data" }
    });
  }
  /** 查询流式 ASR 会话的最终识别结果 */
  static getAsrResult(sessionId) {
    return request_default({
      url: `/api/v1/voice/asr/result/${sessionId}`,
      method: "get"
    });
  }
  /** 文本转语音（返回音频 URL 或 HTTP 流式响应） */
  static tts(data) {
    return request_default({
      url: "/api/v1/voice/tts",
      method: "post",
      data
    });
  }
  /** 获取可用音色列表 */
  static getVoices() {
    return request_default({
      url: "/api/v1/voice/tts/voices",
      method: "get"
    });
  }
  // ===== 服务状态监控（管理端）=====
  /** 查询 ASR/TTS 引擎服务状态（需 voice:service:monitor 权限，管理员） */
  static getServiceStatus() {
    return request_default({
      url: "/api/v1/voice/service/status",
      method: "get"
    });
  }
  // ===== 热词管理 =====
  /** 查询当前用户热词列表 */
  static getHotwords() {
    return request_default({
      url: "/api/v1/voice/hotwords",
      method: "get"
    });
  }
  /** 新增用户热词 */
  static addHotword(data) {
    return request_default({
      url: "/api/v1/voice/hotwords",
      method: "post",
      data
    });
  }
  /** 删除用户热词 */
  static deleteHotword(id) {
    return request_default({
      url: `/api/v1/voice/hotwords/${id}`,
      method: "delete"
    });
  }
  /** 查询全局热词列表 */
  static getGlobalHotwords() {
    return request_default({
      url: "/api/v1/voice/hotwords/global",
      method: "get"
    });
  }
  /** 新增全局热词（管理员） */
  static addGlobalHotword(data) {
    return request_default({
      url: "/api/v1/voice/hotwords/global",
      method: "post",
      data
    });
  }
  /** 删除全局热词（管理员） */
  static deleteGlobalHotword(id) {
    return request_default({
      url: `/api/v1/voice/hotwords/global/${id}`,
      method: "delete"
    });
  }
};
var voice_default = VoiceAPI;

// src/enums/CacheEnum.ts
var SESSION_KEY = "sessionId";

// src/enums/MenuTypeEnum.ts
var MenuTypeEnum = /* @__PURE__ */ ((MenuTypeEnum2) => {
  MenuTypeEnum2["CATALOG"] = "CATALOG";
  MenuTypeEnum2["MENU"] = "MENU";
  MenuTypeEnum2["BUTTON"] = "BUTTON";
  MenuTypeEnum2["EXTLINK"] = "EXTLINK";
  return MenuTypeEnum2;
})(MenuTypeEnum || {});
//# sourceMappingURL=index.cjs.map