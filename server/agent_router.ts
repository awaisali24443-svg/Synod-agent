import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

/**
 * Agent Router - tRPC procedures for agent interaction
 * Connects frontend to Python agent backend
 */

export const agentRouter = router({
  /**
   * Submit a task to the agent
   * Returns initial task acknowledgment
   */
  submitTask: publicProcedure
    .input(z.object({
      prompt: z.string().min(1, "Prompt cannot be empty"),
      taskId: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      // In a real implementation, this would:
      // 1. Send task to Python backend via HTTP or message queue
      // 2. Return task ID for tracking
      
      const taskId = input.taskId || `task-${Date.now()}`;
      
      return {
        success: true,
        taskId,
        message: `Task submitted: ${input.prompt}`,
      };
    }),

  /**
   * Get current agent state
   */
  getAgentState: publicProcedure
    .query(async () => {
      // In a real implementation, this would fetch from Python backend
      return {
        status: "idle",
        currentTurn: 0,
        monologue: [],
        logs: [],
        planPhases: [],
      };
    }),

  /**
   * Stop current agent execution
   */
  stopAgent: publicProcedure
    .mutation(async () => {
      return {
        success: true,
        message: "Agent stopped",
      };
    }),

  /**
   * Reset agent state
   */
  resetAgent: publicProcedure
    .mutation(async () => {
      return {
        success: true,
        message: "Agent reset",
      };
    }),

  /**
   * Get agent history
   */
  getHistory: publicProcedure
    .query(async () => {
      return {
        sessions: [],
        totalTasks: 0,
      };
    }),
});
