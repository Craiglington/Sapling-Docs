import type { Article } from "./article";

export interface SaplingVersion {
  version: string;
  articles?: Article[];
}
