# Synod — Autonomous AI Agent Dashboard

**Synod** is a world-class autonomous AI agent dashboard system developed under the brand **Awais Codex**. It features a dark futuristic React frontend with real-time WebSocket streaming, connected to a Python backend agent core that implements the **Observation → Thought → Action** loop architecture.

## Overview

Synod is a production-grade autonomous agent system designed for:

- **Real-time agent monitoring** - Live console, internal monologue, and execution logs
- **Autonomous task execution** - Multi-turn reasoning with structured planning
- **Visual feedback** - Dark futuristic UI with cyan/pink neon accents
- **Extensible architecture** - Modular agent core based on claw-code patterns

### Key Features

| Feature | Description |
|---------|-------------|
| **Live Agent Console** | Real-time terminal output from agent execution |
| **Internal Monologue Viewer** | Displays agent's observations, thoughts, decisions, and actions |
| **Task Input Panel** | Submit high-level goals and prompts to the agent |
| **Execution Plan Viewer** | Visual representation of multi-phase execution plans |
| **Status Indicators** | Real-time agent state (idle, thinking, executing, completed, error) |
| **Logs Panel** | Timestamped execution trace with color-coded severity levels |
| **WebSocket Streaming** | Real-time updates from backend to frontend |
| **Agent Memory System** | Short-term and long-term memory for context awareness |
| **Structured Logging** | Comprehensive event tracking for debugging and analysis |

## Architecture

### Frontend (React + TypeScript)

The frontend is built with React 19, Tailwind CSS 4, and shadcn/ui components. It provides a dark futuristic dashboard with neon accents.

**Key files:**
- `client/src/pages/AgentDashboardWithWebSocket.tsx` - Main dashboard component with WebSocket integration
- `client/src/hooks/useAgentWebSocket.ts` - WebSocket connection hook with auto-reconnect
- `client/src/index.css` - Dark theme with neon effects and animations
- `server/agent_router.ts` - tRPC procedures for agent interaction

**Theme:**
- **Background**: Deep black (`oklch(0.08 0 0)`)
- **Primary Accent**: Cyan neon (`oklch(60% 0.2 200)`)
- **Secondary Accent**: Pink neon (`oklch(55% 0.25 320)`)
- **Text**: Bright white (`oklch(0.95 0 0)`)

### Backend (Python)

The backend implements the autonomous agent core with the Observation → Thought → Action loop.

**Key files:**
- `server/agent_core.py` - Core agent logic, memory, and execution engine
- `server/websocket_handler.py` - WebSocket streaming and event broadcasting

**Agent Core Components:**

1. **AgentCore** - Main agent class managing state, memory, and execution
2. **AgentMemory** - Short-term and long-term memory abstraction
3. **RoutedMatch** - Command/tool routing results
4. **TurnResult** - Single-turn execution output
5. **MonologueEntry** - Internal reasoning entries
6. **LogEntry** - Structured logging

### Communication

**Frontend ↔ Backend:**
- **tRPC** - Type-safe RPC for task submission and state queries
- **WebSocket** - Real-time streaming of agent activity

**Message Types:**
- `status_changed` - Agent status update
- `monologue_added` - New internal monologue entry
- `log_added` - New log entry
- `plan_updated` - Execution plan changes
- `console_output` - Console output from agent
- `initial_state` - Initial agent state on connection

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm 10+
- Python 3.8+ (for backend)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

### Configuration

Environment variables are automatically injected by the Manus platform. Key variables:

- `DATABASE_URL` - MySQL/TiDB connection string
- `JWT_SECRET` - Session cookie signing secret
- `VITE_APP_ID` - Manus OAuth application ID
- `OAUTH_SERVER_URL` - Manus OAuth backend URL

## Usage

### Submitting a Task

1. Enter a task description in the **Task Input** panel
2. Click **Execute** or press Enter
3. Watch the agent's real-time progress in the dashboard:
   - **Live Console** shows execution output
   - **Internal Monologue** displays agent reasoning
   - **Execution Plan** shows progress through phases
   - **Status Indicators** reflect current state
   - **Logs** record all events

### Understanding Agent State

**Agent Status:**
- **Idle** - Waiting for a task
- **Thinking** - Analyzing task and generating plan
- **Executing** - Running planned steps
- **Completed** - Task finished successfully
- **Error** - Task encountered an error

**Monologue Types:**
- **Observation** - What the agent perceives about the task
- **Thought** - Internal reasoning and analysis
- **Decision** - Choices made during execution
- **Action** - Steps being taken

**Log Levels:**
- **Info** - General information
- **Debug** - Detailed debugging information
- **Warn** - Warning messages
- **Error** - Error messages

## Development

### Adding New Features

1. **Frontend**: Add components to `client/src/pages/` or `client/src/components/`
2. **Backend**: Extend `AgentCore` or add new tRPC procedures
3. **Tests**: Write vitest tests in `server/*.test.ts`
4. **Styling**: Use CSS variables from `client/src/index.css`

### Testing

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test server/agent_router.test.ts
```

### Building

```bash
# Development build
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start
```

## Design System

### Colors (OKLCH Format)

| Name | Value | Usage |
|------|-------|-------|
| Cyan | `oklch(60% 0.2 200)` | Primary accent, borders, highlights |
| Pink | `oklch(55% 0.25 320)` | Secondary accent, status, emphasis |
| Electric Blue | `oklch(65% 0.22 250)` | Tertiary accent, depth |
| Background | `oklch(0.08 0 0)` | Main background |
| Surface Primary | `oklch(0.12 0 0)` | Card backgrounds |
| Surface Secondary | `oklch(0.16 0 0)` | Input backgrounds |
| Text Primary | `oklch(0.95 0 0)` | Main text |
| Text Secondary | `oklch(0.75 0 0)` | Secondary text |

### Typography

- **Font**: Inter (Google Fonts)
- **Display**: 32px (2rem)
- **Heading 1**: 24px (1.5rem)
- **Body**: 14px (0.875rem)
- **Small**: 12px (0.75rem)

### Effects

- **Neon Glow**: Text shadow with cyan/pink glow
- **Pulse Animation**: 2s infinite pulse for active states
- **Glass Effect**: Blur backdrop with transparent background
- **Soft Shadow**: Subtle elevation shadows

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  AgentDashboardWithWebSocket                         │  │
│  │  ├─ Task Input Panel                                 │  │
│  │  ├─ Live Console                                     │  │
│  │  ├─ Internal Monologue Viewer                        │  │
│  │  ├─ Execution Plan Viewer                            │  │
│  │  ├─ Status Indicators                                │  │
│  │  └─ Logs Panel                                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                  │
│                  useAgentWebSocket Hook                     │
│                          │                                  │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    WebSocket Connection
                           │
┌──────────────────────────┼──────────────────────────────────┐
│                          │                                  │
│              Express Server (Node.js)                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  tRPC Router                                         │  │
│  │  ├─ agent.submitTask()                               │  │
│  │  ├─ agent.getAgentState()                            │  │
│  │  ├─ agent.stopAgent()                                │  │
│  │  └─ agent.resetAgent()                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                  │
│                  WebSocket Handler                          │
│                          │                                  │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    HTTP/Message Queue
                           │
┌──────────────────────────┼──────────────────────────────────┐
│                          │                                  │
│              Python Backend (Agent Core)                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  AgentCore                                           │  │
│  │  ├─ Observation → Thought → Action Loop             │  │
│  │  ├─ Memory System (short-term + long-term)          │  │
│  │  ├─ Plan Generation                                 │  │
│  │  ├─ Tool/Command Routing                            │  │
│  │  └─ Structured Logging                              │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  WebSocket Handler                                   │  │
│  │  └─ Streams events to frontend                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Agent Execution Flow

```
User Submits Task
       ↓
   OBSERVATION
   - Parse task
   - Gather context
   - Identify requirements
       ↓
   THOUGHT
   - Analyze task
   - Generate plan
   - Identify tools/commands
       ↓
   DECISION
   - Choose execution strategy
   - Prioritize steps
   - Allocate resources
       ↓
   ACTION
   - Execute plan phases
   - Monitor progress
   - Handle errors
       ↓
   COMPLETION
   - Validate results
   - Update memory
   - Return output
```

## Performance Considerations

- **WebSocket**: Real-time streaming with automatic reconnection
- **Memory**: Circular buffer for short-term memory (50 entries max)
- **Logging**: Efficient event tracking with configurable levels
- **UI**: Optimized rendering with React hooks and memoization
- **Database**: Connection pooling and query optimization

## Security

- **Authentication**: Manus OAuth integration
- **Authorization**: Protected tRPC procedures
- **Data**: Encrypted transmission over WebSocket (WSS)
- **Secrets**: Environment variables for sensitive data
- **Input Validation**: Zod schema validation on all inputs

## Troubleshooting

### WebSocket Connection Failed

1. Check browser console for error messages
2. Verify backend server is running (`pnpm dev`)
3. Check firewall/proxy settings
4. Ensure WebSocket URL is correct

### Agent Not Responding

1. Check agent logs in the Logs panel
2. Verify task prompt is valid
3. Check backend server health
4. Try resetting the agent

### Performance Issues

1. Clear browser cache
2. Check network tab for slow requests
3. Monitor backend CPU/memory usage
4. Check database connection pool

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Write tests for new features
2. Follow the existing code style
3. Update documentation
4. Test on multiple browsers
5. Optimize performance

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or suggestions, please visit: https://help.manus.im

## Credits

**Synod** is built on the architectural patterns from the [claw-code](https://github.com/instructkr/claw-code) project, adapted for autonomous AI agent execution with real-time streaming.

Developed under the brand **Awais Codex** - High-tech, minimal, powerful.
