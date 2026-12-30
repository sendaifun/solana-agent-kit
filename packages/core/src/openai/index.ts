import { SolanaAgentKit } from "@/agent";
import { Action } from "@/types/action";
import { Tool as OpenAITool, tool } from "@openai/agents";
import { executeAction } from "../utils/actionExecutor";
import { limitActions } from "../utils/limitActions";
import { zodToOpenAITool } from "./utils";

export function createOpenAITools(
  solanaAgentKit: SolanaAgentKit,
  actions: Action[],
) {
  const tools: OpenAITool[] = [];

  for (const action of limitActions(actions)) {
    tools.push(
      tool({
        name: action.name,
        description: action.description,
        execute: async (params: Record<string, unknown>) =>
          await executeAction(action, solanaAgentKit, params),
        parameters: zodToOpenAITool(
          action.schema,
          action.name,
          action.description,
        ).function.parameters,
      }),
    );
  }

  return tools;
}
