# Synod Setup Guide

This guide walks you through setting up and running the Synod autonomous AI agent dashboard.

## System Requirements

- **Node.js**: 22.0 or higher
- **pnpm**: 10.0 or higher
- **Python**: 3.8 or higher (for backend agent core)
- **Database**: MySQL 8.0+ or TiDB (provided by Manus platform)
- **Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

## Quick Start

### 1. Install Dependencies

```bash
cd /home/ubuntu/synod-agent
pnpm install
```

This installs all Node.js dependencies including React, Express, tRPC, Tailwind CSS, and testing libraries.

### 2. Start Development Server

```bash
pnpm dev
```

The development server will start on `http://localhost:3000` with:
- Hot module reloading (HMR) for instant updates
- TypeScript compilation
- Tailwind CSS compilation
- Express backend server
- tRPC API routes

### 3. Open in Browser

Navigate to: `https://3000-[your-sandbox-id].us1.manus.computer`

You should see the Synod dashboard with:
- Dark futuristic theme
- Cyan and pink neon accents
- All 7 panels (Console, Monologue, Task Input, Plan, Status, Logs)

## Configuration

### Environment Variables

The following environment variables are automatically injected by the Manus platform:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | MySQL/TiDB connection string |
| `JWT_SECRET` | Session cookie signing secret |
| `VITE_APP_ID` | Manus OAuth application ID |
| `OAUTH_SERVER_URL` | Manus OAuth backend URL |
| `VITE_OAUTH_PORTAL_URL` | Manus login portal URL |
| `OWNER_OPEN_ID` | Owner's Manus OpenID |
| `OWNER_NAME` | Owner's name |
| `BUILT_IN_FORGE_API_URL` | Manus built-in API URL |
| `BUILT_IN_FORGE_API_KEY` | Manus built-in API key |
| `VITE_FRONTEND_FORGE_API_URL` | Frontend Manus API URL |
| `VITE_FRONTEND_FORGE_API_KEY` | Frontend Manus API key |

No manual configuration is required for these variables.

### Custom Configuration

To add custom environment variables:

1. Use the Manus dashboard to set secrets
2. Access them in code via `process.env.VARIABLE_NAME`
3. For frontend access, prefix with `VITE_` (e.g., `VITE_CUSTOM_VAR`)

## Development Workflow

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test server/agent_router.test.ts

# Generate coverage report
pnpm test --coverage
```

### Building for Production

```bash
# Build frontend and backend
pnpm build

# Start production server
pnpm start
```

### Code Quality

```bash
# Format code
pnpm format

# Type check
pnpm check
```

## Project Structure

```
synod-agent/
├── client/                          # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AgentDashboard.tsx          # Static dashboard (demo)
│   │   │   └── AgentDashboardWithWebSocket.tsx  # Live dashboard
│   │   ├── hooks/
│   │   │   └── useAgentWebSocket.ts        # WebSocket connection hook
│   │   ├── components/
│   │   │   └── ui/                         # shadcn/ui components
│   │   ├── lib/
│   │   │   └── trpc.ts                     # tRPC client setup
│   │   ├── App.tsx                         # Main app component
│   │   ├── main.tsx                        # Entry point
│   │   └── index.css                       # Global styles (dark theme)
│   ├── index.html                   # HTML template
│   └── public/                      # Static assets
├── server/                          # Backend
│   ├── agent_core.py                # Python agent core (async-ready)
│   ├── websocket_handler.py         # WebSocket streaming handler
│   ├── agent_router.ts              # tRPC agent procedures
│   ├── routers.ts                   # Main tRPC router
│   ├── db.ts                        # Database helpers
│   ├── _core/                       # Framework infrastructure
│   │   ├── index.ts                 # Express server setup
│   │   ├── context.ts               # tRPC context
│   │   ├── trpc.ts                  # tRPC setup
│   │   ├── oauth.ts                 # OAuth handling
│   │   └── llm.ts                   # LLM integration
│   ├── *.test.ts                    # Test files
│   └── storage.ts                   # S3 file storage
├── drizzle/                         # Database
│   ├── schema.ts                    # Table definitions
│   └── migrations/                  # SQL migrations
├── shared/                          # Shared types and constants
├── DESIGN_SYSTEM.md                 # UI/UX design documentation
├── README.md                        # Project overview
├── SETUP_GUIDE.md                   # This file
├── todo.md                          # Development checklist
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite config
└── tailwind.config.ts               # Tailwind CSS config
```

## Understanding the Dashboard

### Task Input Panel

Enter a task or prompt and click **Execute**. The agent will:
1. Analyze the task (OBSERVATION)
2. Generate an execution plan (THOUGHT)
3. Make decisions (DECISION)
4. Execute steps (ACTION)

### Live Agent Console

Shows real-time output from the agent execution with timestamps. Each log line is prefixed with `[HH:MM:SS]`.

### Internal Monologue Viewer

Displays the agent's internal reasoning:
- **Observation** (cyan) - What the agent perceives
- **Thought** (blue) - Analysis and reasoning
- **Decision** (pink) - Choices being made
- **Action** (green) - Steps being executed

### Execution Plan Viewer

Shows the multi-phase execution plan:
- **Pending** (gray) - Not yet started
- **Active** (cyan, pulsing) - Currently executing
- **Completed** (green) - Successfully finished
- **Failed** (red) - Encountered an error

### Status Indicators

Real-time status display:
- **Agent State** - Current execution status
- **Connection** - WebSocket connection status
- **Tasks Completed** - Total successful tasks
- **Errors** - Total errors encountered

### Execution Logs

Timestamped event log with color-coded severity:
- **[INFO]** (cyan) - General information
- **[DEBUG]** (gray) - Debugging details
- **[WARN]** (yellow) - Warning messages
- **[ERROR]** (red) - Error messages

## WebSocket Connection

The dashboard connects to the backend via WebSocket for real-time streaming.

### Connection Flow

1. Dashboard loads and establishes WebSocket connection
2. Backend sends initial agent state
3. User submits a task via tRPC
4. Backend processes task and streams updates:
   - Status changes
   - Monologue entries
   - Log entries
   - Plan updates
5. Frontend updates UI in real-time

### Automatic Reconnection

If the WebSocket connection drops:
1. Dashboard attempts to reconnect after 3 seconds
2. Retries up to 5 times with exponential backoff
3. Shows connection status in header
4. Displays warning in console

## API Routes

### tRPC Procedures

All procedures are available at `/api/trpc`:

```typescript
// Submit a task
trpc.agent.submitTask.mutate({ prompt: "Your task here" })

// Get current agent state
trpc.agent.getAgentState.query()

// Stop agent execution
trpc.agent.stopAgent.mutate()

// Reset agent
trpc.agent.resetAgent.mutate()

// Get execution history
trpc.agent.getHistory.query()
```

### WebSocket Endpoint

WebSocket connection: `ws://localhost:3000/api/ws/agent`

## Troubleshooting

### Dashboard Not Loading

**Problem**: Blank page or 404 error

**Solutions**:
1. Check browser console for errors (F12)
2. Verify dev server is running (`pnpm dev`)
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check network tab for failed requests

### WebSocket Connection Failed

**Problem**: "Disconnected" status in header

**Solutions**:
1. Check browser console for WebSocket errors
2. Verify backend server is running
3. Check firewall/proxy settings
4. Ensure WebSocket URL is correct
5. Try refreshing the page

### Agent Not Responding

**Problem**: Task submitted but no response

**Solutions**:
1. Check agent logs in Logs panel
2. Verify task prompt is valid
3. Check backend server health
4. Try resetting the agent
5. Check server logs: `tail -f .manus-logs/devserver.log`

### Performance Issues

**Problem**: Slow UI or lag

**Solutions**:
1. Clear browser cache
2. Disable browser extensions
3. Check network latency
4. Monitor backend CPU/memory
5. Check database connection pool

### Tests Failing

**Problem**: `pnpm test` shows failures

**Solutions**:
1. Ensure all dependencies are installed: `pnpm install`
2. Clear node_modules and reinstall: `rm -rf node_modules && pnpm install`
3. Check TypeScript errors: `pnpm check`
4. Review test output for specific errors

## Performance Optimization

### Frontend

- React 19 with automatic batching
- Tailwind CSS 4 with JIT compilation
- Optimized re-renders with hooks
- Lazy loading of components

### Backend

- Connection pooling for database
- Efficient memory management
- Async/await for non-blocking I/O
- Caching of frequently accessed data

### Network

- WebSocket for real-time updates (vs polling)
- Message compression
- Automatic reconnection with backoff
- Minimal payload sizes

## Security Best Practices

1. **Never commit secrets** - Use environment variables
2. **Validate all inputs** - Zod schemas on all tRPC procedures
3. **Use HTTPS/WSS** - Always use secure connections in production
4. **Authenticate requests** - Manus OAuth integration
5. **Rate limit** - Implement rate limiting for API endpoints
6. **CORS** - Configure CORS properly for cross-origin requests

## Deployment

### Manus Platform

The project is automatically deployed when you click the **Publish** button in the Manus dashboard.

**Before publishing**:
1. Create a checkpoint: `webdev_save_checkpoint`
2. Run all tests: `pnpm test`
3. Build for production: `pnpm build`
4. Review changes in git

**After publishing**:
1. Dashboard is available at your custom domain
2. All environment variables are automatically injected
3. Database is automatically provisioned
4. SSL certificate is automatically managed

### Custom Deployment

To deploy to external platforms (Railway, Render, Vercel):

1. Build the project: `pnpm build`
2. Set environment variables on hosting platform
3. Start server: `pnpm start`
4. Ensure database is accessible
5. Configure WebSocket support

## Next Steps

1. **Explore the Dashboard** - Submit sample tasks and observe agent behavior
2. **Read the Design System** - Understand the UI/UX patterns (DESIGN_SYSTEM.md)
3. **Review Agent Core** - Study the agent loop implementation (server/agent_core.py)
4. **Extend Features** - Add custom tools, commands, or integrations
5. **Integrate Gemini** - Add LLM reasoning with Google Gemini API

## Support & Resources

- **Documentation**: See README.md for architecture and features
- **Design System**: See DESIGN_SYSTEM.md for UI guidelines
- **Issues**: Check browser console and server logs
- **Help**: Visit https://help.manus.im

## Development Tips

1. **Use TypeScript** - Leverage type safety for better code quality
2. **Write Tests** - Use vitest for unit and integration tests
3. **Follow Patterns** - Use existing components and patterns as templates
4. **Optimize Early** - Profile performance and optimize bottlenecks
5. **Document Code** - Add comments and docstrings for clarity

## Version History

- **v1.0.0** (2026-04-02) - Initial release
  - Dark futuristic dashboard with neon accents
  - Real-time WebSocket streaming
  - Agent core with Observation → Thought → Action loop
  - Memory system and structured logging
  - tRPC API with full type safety
  - Comprehensive test coverage

---

**Happy building with Synod!** 🚀

For questions or issues, visit: https://help.manus.im
