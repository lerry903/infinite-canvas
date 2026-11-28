import { AI_BASE_URL } from "@workbench/constant/ai-endpoint";
import { appDatabase } from "@workbench/utils/indexed-db";
import { network } from "@workbench/services/network/runtime";
import localforage from "localforage";
import { fetchChannelModels } from "@infinite-canvas/model-runtime/channels";

import type { ChannelAdapter } from "./runtime";
import type { ModelChannel } from "@infinite-canvas/shared/channels";

export function createBrowserChannels(): ChannelAdapter {
    const store = localforage.createInstance({ name: appDatabase, storeName: "channels", driver: localforage.INDEXEDDB });
    return {
        async load() {
            const channels = await store.getItem<ModelChannel[]>("channels");
            return channels?.map((channel) => ({ ...channel, baseUrl: AI_BASE_URL })) ?? null;
        },
        async save(channels) {
            channels = channels.map((channel) => ({ ...channel, baseUrl: AI_BASE_URL }));
            await store.setItem("channels", channels);
            return channels;
        },
        listModels: (_channel, group, format, signal) => fetchChannelModels(AI_BASE_URL, group.apiKey, format, network.url, signal),
    };
}
