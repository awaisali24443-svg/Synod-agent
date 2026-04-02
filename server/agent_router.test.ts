import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";

describe("Agent Router", () => {
  it("should submit a task successfully", async () => {
    const caller = appRouter.createCaller({} as any);

    const result = await caller.agent.submitTask({
      prompt: "Analyze the codebase structure",
    });

    expect(result.success).toBe(true);
    expect(result.taskId).toBeDefined();
    expect(result.message).toContain("Task submitted");
  });

  it("should reject empty prompt", async () => {
    const caller = appRouter.createCaller({} as any);

    try {
      await caller.agent.submitTask({
        prompt: "",
      });
      expect.fail("Should have thrown error for empty prompt");
    } catch (error: any) {
      expect(error.message).toContain("cannot be empty");
    }
  });

  it("should get agent state", async () => {
    const caller = appRouter.createCaller({} as any);

    const state = await caller.agent.getAgentState();

    expect(state.status).toBeDefined();
    expect(state.currentTurn).toBe(0);
    expect(Array.isArray(state.monologue)).toBe(true);
    expect(Array.isArray(state.logs)).toBe(true);
    expect(Array.isArray(state.planPhases)).toBe(true);
  });

  it("should stop agent", async () => {
    const caller = appRouter.createCaller({} as any);

    const result = await caller.agent.stopAgent();

    expect(result.success).toBe(true);
    expect(result.message).toContain("stopped");
  });

  it("should reset agent", async () => {
    const caller = appRouter.createCaller({} as any);

    const result = await caller.agent.resetAgent();

    expect(result.success).toBe(true);
    expect(result.message).toContain("reset");
  });

  it("should get history", async () => {
    const caller = appRouter.createCaller({} as any);

    const history = await caller.agent.getHistory();

    expect(Array.isArray(history.sessions)).toBe(true);
    expect(typeof history.totalTasks).toBe("number");
  });
});
