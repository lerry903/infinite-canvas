export type ChannelSponsor = {
    id: string;
    name: string;
    description: string;
    baseUrl: string;
    website: string;
    logo: string;
};

export const channelSponsors: ChannelSponsor[] = [
    { id: "smartxai", name: "SmartX AI", description: "让 AI 服务更简单、更可靠、更高效", baseUrl: "https://api.smartxai.cn", website: "https://www.smartxai.cn", logo: "https://docs.smartxai.cn/logo.png" },
    { id: "kunrouai", name: "坤肉AI", description: "AI 视觉创作与 API 开放平台", baseUrl: "https://api.kunrouai.com", website: "https://kunrouai.com/?utm_source=infinite-canvas", logo: "/sponsors/kunrouai.svg" },
];
