import { AI_BASE_URL } from "@workbench/constant/ai-endpoint";
import { appDatabase } from "@workbench/utils/indexed-db";
import { network } from "@workbench/services/network/runtime";
import localforage from "localforage";
import { fetchChannelModels } from "@infinite-canvas/model-runtime/channels";

import type { ChannelAdapter } from "./runtime";
import type { ModelChannel } from "@infinite-canvas/shared/channels";

function bindEndpoint(channel: ModelChannel): ModelChannel {
    // 不能将其他服务的密钥随地址重写发送到当前部署。
    const groups = channel.baseUrl.trim().replace(/\/+$/, "") === AI_BASE_URL
        ? channel.groups
        : channel.groups.map((group) => ({ ...group, apiKey: "", hasApiKey: false }));
    return { ...channel, baseUrl: AI_BASE_URL, groups };
}

export function createBrowserChannels(): ChannelAdapter {
    const store = localforage.createInstance({ name: appDatabase, storeName: "channels", driver: localforage.INDEXEDDB });
    return {
        async load() {
            const channels = await store.getItem<ModelChannel[]>("channels");
            return channels?.map(bindEndpoint) ?? null;
        },
        async save(channels) {
            channels = channels.map(bindEndpoint);
            await store.setItem("channels", channels);
            return channels;
        },
        listModels: (_channel, group, format, signal) => fetchChannelModels(AI_BASE_URL, group.apiKey, format, network.url, signal),
    };
}
