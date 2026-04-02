"""
WebSocket handler for real-time agent streaming
Streams agent thoughts, status changes, and execution updates to frontend
"""

import json
import asyncio
from typing import Callable, Optional, Any
from dataclasses import asdict
from .agent_core import AgentCore, AgentStatus


class WebSocketHandler:
    """Manages WebSocket connections and real-time streaming"""
    
    def __init__(self):
        self.connections: set[Any] = set()
        self.agent: Optional[AgentCore] = None
    
    async def connect(self, websocket: Any) -> None:
        """Register a new WebSocket connection"""
        await websocket.accept()
        self.connections.add(websocket)
        
        # Send initial state
        if self.agent:
            await self.broadcast({
                "type": "initial_state",
                "data": self.agent.get_state(),
            })
    
    async def disconnect(self, websocket: Any) -> None:
        """Remove a WebSocket connection"""
        self.connections.discard(websocket)
    
    async def broadcast(self, message: dict[str, Any]) -> None:
        """Broadcast message to all connected clients"""
        if not self.connections:
            return
        
        disconnected = set()
        for connection in self.connections:
            try:
                await connection.send_json(message)
            except Exception:
                disconnected.add(connection)
        
        # Clean up disconnected clients
        for conn in disconnected:
            self.connections.discard(conn)
    
    async def broadcast_status(self, status: AgentStatus) -> None:
        """Broadcast status change"""
        await self.broadcast({
            "type": "status_changed",
            "status": status.value,
        })
    
    async def broadcast_monologue(self, entry: dict[str, Any]) -> None:
        """Broadcast monologue entry"""
        await self.broadcast({
            "type": "monologue_added",
            "data": entry,
        })
    
    async def broadcast_log(self, entry: dict[str, Any]) -> None:
        """Broadcast log entry"""
        await self.broadcast({
            "type": "log_added",
            "data": entry,
        })
    
    async def broadcast_plan_update(self, phases: list[dict[str, Any]]) -> None:
        """Broadcast plan update"""
        await self.broadcast({
            "type": "plan_updated",
            "data": phases,
        })
    
    async def broadcast_console_output(self, output: str) -> None:
        """Broadcast console output"""
        await self.broadcast({
            "type": "console_output",
            "output": output,
        })
    
    def setup_agent_callbacks(self, agent: AgentCore) -> None:
        """Setup callbacks from agent to WebSocket"""
        self.agent = agent
        
        # Register callbacks
        agent.on("status_changed", lambda data: asyncio.create_task(
            self.broadcast_status(AgentStatus(data["status"]))
        ))
        
        agent.on("monologue_added", lambda data: asyncio.create_task(
            self.broadcast_monologue(data)
        ))
        
        agent.on("log_added", lambda data: asyncio.create_task(
            self.broadcast_log(data)
        ))
        
        agent.on("plan_updated", lambda data: asyncio.create_task(
            self.broadcast_plan_update(data)
        ))


# Global WebSocket handler instance
ws_handler = WebSocketHandler()
