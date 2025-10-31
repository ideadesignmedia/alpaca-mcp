import type { ChatToolParametersSchema, JsonRecord, JsonValue, McpToolHandlerOptions } from "@ideadesignmedia/open-ai.js";
import type { TradingApi } from "../alpaca/trading.js";
import type { DataApi } from "../alpaca/data.js";

export interface ToolContext {
  alpaca: {
    trading: TradingApi;
    data: DataApi;
  };
}

export type ToolInput = {
  name: string;
  description: string;
  inputSchema: ChatToolParametersSchema;
  execute: (args: { input: any; ctx: ToolContext }) => Promise<any>;
};

export function toMcpTool(tool: ToolInput, ctx: ToolContext): McpToolHandlerOptions {
  return {
    tool: {
      type: "function",
      function: {
        name: tool.name,
        description: tool.description,
        parameters: tool.inputSchema
      }
    },
    handler: async (args) => {
      const normalizedInput: JsonRecord = args && typeof args === "object" ? (args as JsonRecord) : {};
      const result = await tool.execute({ input: normalizedInput, ctx });
      return result as JsonValue;
    }
  };
}
