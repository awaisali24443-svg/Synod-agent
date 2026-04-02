"""
Synod Agent Core - Autonomous AI Agent System
Based on claw-code's Observation → Thought → Action loop architecture
"""

import json
import uuid
from dataclasses import dataclass, field, asdict
from datetime import datetime
from typing import Optional, Callable, Any
from enum import Enum
import asyncio


class AgentStatus(str, Enum):
    """Agent execution status"""
    IDLE = "idle"
    THINKING = "thinking"
    EXECUTING = "executing"
    COMPLETED = "completed"
    ERROR = "error"


class MonologueType(str, Enum):
    """Types of internal monologue entries"""
    OBSERVATION = "observation"
    THOUGHT = "thought"
    DECISION = "decision"
    ACTION = "action"


class LogLevel(str, Enum):
    """Log entry severity levels"""
    DEBUG = "debug"
    INFO = "info"
    WARN = "warn"
    ERROR = "error"


@dataclass
class MonologueEntry:
    """Internal monologue entry - agent's reasoning"""
    id: str = field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: str = field(default_factory=lambda: datetime.now().isoformat())
    type: MonologueType = MonologueType.OBSERVATION
    content: str = ""


@dataclass
class LogEntry:
    """Structured log entry"""
    id: str = field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: str = field(default_factory=lambda: datetime.now().isoformat())
    level: LogLevel = LogLevel.INFO
    message: str = ""


@dataclass
class PlanPhase:
    """Execution plan phase"""
    id: int
    title: str
    status: str = "pending"  # pending, active, completed, failed
    description: str = ""


@dataclass
class AgentMemory:
    """Agent's short-term and long-term memory"""
    short_term: list[str] = field(default_factory=list)
    long_term: dict[str, Any] = field(default_factory=dict)
    context: dict[str, Any] = field(default_factory=dict)
    
    def add_short_term(self, entry: str, max_size: int = 50) -> None:
        """Add to short-term memory with size limit"""
        self.short_term.append(entry)
        if len(self.short_term) > max_size:
            self.short_term.pop(0)
    
    def get_short_term_context(self) -> str:
        """Get recent context for LLM"""
        return "\n".join(self.short_term[-10:])
    
    def update_long_term(self, key: str, value: Any) -> None:
        """Update long-term memory"""
        self.long_term[key] = value
    
    def get_context(self) -> dict[str, Any]:
        """Get full context"""
        return {
            "recent_actions": self.short_term[-5:],
            "knowledge": self.long_term,
            "session_context": self.context,
        }


@dataclass
class RoutedMatch:
    """Matched command or tool from prompt routing"""
    kind: str  # "command" or "tool"
    name: str
    score: int
    source_hint: str = ""


@dataclass
class TurnResult:
    """Result of a single agent turn"""
    prompt: str
    output: str
    matched_commands: tuple[str, ...] = ()
    matched_tools: tuple[str, ...] = ()
    stop_reason: str = "completed"
    monologue_entries: list[MonologueEntry] = field(default_factory=list)
    log_entries: list[LogEntry] = field(default_factory=list)


class AgentCore:
    """
    Synod Agent Core - Implements Observation → Thought → Action loop
    
    This is the heart of the autonomous agent system, managing:
    - Agent state and status
    - Memory (short-term and long-term)
    - Structured logging
    - Plan generation and execution
    - Tool/command routing and execution
    """
    
    def __init__(self, agent_id: Optional[str] = None):
        self.agent_id = agent_id or str(uuid.uuid4())
        self.status = AgentStatus.IDLE
        self.memory = AgentMemory()
        self.monologue: list[MonologueEntry] = []
        self.logs: list[LogEntry] = []
        self.plan_phases: list[PlanPhase] = []
        self.current_turn = 0
        self.max_turns = 10
        self.callbacks: dict[str, list[Callable]] = {
            "status_changed": [],
            "monologue_added": [],
            "log_added": [],
            "plan_updated": [],
        }
    
    def on(self, event: str, callback: Callable) -> None:
        """Register event callback"""
        if event not in self.callbacks:
            self.callbacks[event] = []
        self.callbacks[event].append(callback)
    
    def _emit(self, event: str, data: Any = None) -> None:
        """Emit event to all registered callbacks"""
        for callback in self.callbacks.get(event, []):
            try:
                callback(data)
            except Exception as e:
                self.add_log(f"Callback error: {e}", LogLevel.ERROR)
    
    def set_status(self, status: AgentStatus) -> None:
        """Update agent status"""
        self.status = status
        self._emit("status_changed", {"status": status.value})
    
    def add_monologue(self, content: str, monologue_type: MonologueType) -> MonologueEntry:
        """Add internal monologue entry"""
        entry = MonologueEntry(type=monologue_type, content=content)
        self.monologue.append(entry)
        self._emit("monologue_added", asdict(entry))
        return entry
    
    def add_log(self, message: str, level: LogLevel = LogLevel.INFO) -> LogEntry:
        """Add structured log entry"""
        entry = LogEntry(level=level, message=message)
        self.logs.append(entry)
        self._emit("log_added", asdict(entry))
        return entry
    
    def generate_plan(self, task: str) -> list[PlanPhase]:
        """Generate execution plan from task"""
        # In a real implementation, this would use LLM to generate plan
        # For now, we use a template-based approach
        phases = [
            PlanPhase(1, "Analysis", "pending", "Analyze task requirements"),
            PlanPhase(2, "Planning", "pending", "Create execution plan"),
            PlanPhase(3, "Execution", "pending", "Execute planned steps"),
            PlanPhase(4, "Validation", "pending", "Validate results"),
        ]
        self.plan_phases = phases
        self._emit("plan_updated", [asdict(p) for p in phases])
        self.add_log(f"Generated plan with {len(phases)} phases")
        return phases
    
    def update_plan_phase(self, phase_id: int, status: str) -> None:
        """Update status of a plan phase"""
        for phase in self.plan_phases:
            if phase.id == phase_id:
                phase.status = status
                break
        self._emit("plan_updated", [asdict(p) for p in self.plan_phases])
    
    def route_prompt(self, prompt: str) -> list[RoutedMatch]:
        """
        Route prompt to matching commands and tools
        Based on claw-code's PortRuntime.route_prompt()
        """
        tokens = {token.lower() for token in prompt.replace('/', ' ').replace('-', ' ').split() if token}
        
        # Simulate command/tool matching
        matches = []
        
        # Simple keyword matching for demo
        if any(word in tokens for word in ['analyze', 'examine', 'review']):
            matches.append(RoutedMatch("tool", "analyze", 5, "keyword_match"))
        
        if any(word in tokens for word in ['execute', 'run', 'perform']):
            matches.append(RoutedMatch("tool", "execute", 4, "keyword_match"))
        
        if any(word in tokens for word in ['plan', 'organize', 'structure']):
            matches.append(RoutedMatch("command", "plan", 3, "keyword_match"))
        
        self.add_log(f"Routed prompt to {len(matches)} matches")
        return matches
    
    async def process_turn(self, prompt: str) -> TurnResult:
        """
        Execute a single agent turn: Observation → Thought → Action
        """
        self.current_turn += 1
        self.add_log(f"Starting turn {self.current_turn}")
        
        # Phase 1: OBSERVATION
        self.set_status(AgentStatus.THINKING)
        self.add_monologue(f"Received task: {prompt}", MonologueType.OBSERVATION)
        self.memory.add_short_term(f"Task: {prompt}")
        
        await asyncio.sleep(0.5)  # Simulate processing
        
        # Phase 2: THOUGHT (Reasoning)
        self.add_monologue("Analyzing task requirements and available tools", MonologueType.THOUGHT)
        
        # Route the prompt
        matches = self.route_prompt(prompt)
        matched_commands = tuple(m.name for m in matches if m.kind == "command")
        matched_tools = tuple(m.name for m in matches if m.kind == "tool")
        
        await asyncio.sleep(0.5)  # Simulate reasoning
        
        # Phase 3: DECISION
        self.add_monologue(
            f"Matched {len(matched_commands)} commands and {len(matched_tools)} tools",
            MonologueType.DECISION
        )
        
        # Generate plan
        self.generate_plan(prompt)
        self.update_plan_phase(1, "active")
        
        await asyncio.sleep(0.5)  # Simulate planning
        
        # Phase 4: ACTION (Execution)
        self.set_status(AgentStatus.EXECUTING)
        self.update_plan_phase(1, "completed")
        self.update_plan_phase(2, "active")
        
        self.add_monologue("Executing plan steps", MonologueType.ACTION)
        self.add_log("Executing matched tools and commands")
        
        await asyncio.sleep(1)  # Simulate execution
        
        # Completion
        self.update_plan_phase(2, "completed")
        self.update_plan_phase(3, "active")
        self.update_plan_phase(4, "active")
        
        output = f"Task completed: {prompt}"
        self.add_monologue("Task execution completed successfully", MonologueType.ACTION)
        self.add_log("Turn completed successfully")
        
        self.set_status(AgentStatus.COMPLETED)
        
        return TurnResult(
            prompt=prompt,
            output=output,
            matched_commands=matched_commands,
            matched_tools=matched_tools,
            stop_reason="completed",
            monologue_entries=self.monologue[-5:],
            log_entries=self.logs[-5:],
        )
    
    def get_state(self) -> dict[str, Any]:
        """Get current agent state"""
        return {
            "agent_id": self.agent_id,
            "status": self.status.value,
            "current_turn": self.current_turn,
            "monologue": [asdict(m) for m in self.monologue[-10:]],
            "logs": [asdict(l) for l in self.logs[-10:]],
            "plan_phases": [asdict(p) for p in self.plan_phases],
            "memory": {
                "short_term_size": len(self.memory.short_term),
                "long_term_keys": list(self.memory.long_term.keys()),
            },
        }
    
    def reset(self) -> None:
        """Reset agent state"""
        self.status = AgentStatus.IDLE
        self.current_turn = 0
        self.monologue = []
        self.logs = []
        self.plan_phases = []
        self.memory = AgentMemory()
        self.add_log("Agent reset")
