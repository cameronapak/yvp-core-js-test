import { ApiClient, BibleClient } from "@youversion/platform-core";

const apiClient = new ApiClient({
  apiHost: process.env.YVP_API_HOST || "api.youversion.com",
  appKey: process.env.YVP_APP_KEY,
});

const bibleClient = new BibleClient(apiClient);

const passage = await bibleClient.getPassage(111, "JHN.3.3", "text");
const version = await bibleClient.getVersion(111);

console.log(passage);
console.log(version);
