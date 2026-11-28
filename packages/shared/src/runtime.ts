export type StorageMode = "browser" | "server";

export type RuntimeConfig = {
    /** 部署锁定的纯 Web 模型服务地址。 */
    AI_BASE_URL?: string;
    /**
     * Google Analytics 4 的衡量 ID。
     */
    ANALYTICS_GA4_ID?: string;
    /**
     * 百度统计站点 ID。
     */
    ANALYTICS_BAIDU_ID?: string;
};
