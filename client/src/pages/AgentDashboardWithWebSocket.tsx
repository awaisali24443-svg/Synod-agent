import { useState, useEffect, useRef, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Play, Square, Zap, Clock, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { useAgentWebSocket, type WebSocketMessage } from '@/hooks/useAgentWebSocket';
import { trpc } from '@/lib/trpc';

type AgentStatus = 'idle' | 'thinking' | 'executing' | 'completed' | 'error';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'debug' | 'warn' | 'error';
  message: string;
}

interface MonologueEntry {
  id: string;
  timestamp: string;
  type: 'observation' | 'thought' | 'decision' | 'action';
  content: string;
}

interface PlanPhase {
  id: number;
  title: string;
  status: 'pending' | 'active' | 'completed' | 'failed';
  description: string;
}

export default function AgentDashboardWithWebSocket() {
  const [status, setStatus] = useState<AgentStatus>('idle');
  const [prompt, setPrompt] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[12:34:56] Agent initialized',
    '[12:34:57] Waiting for task...',
  ]);
  
  const [monologue, setMonologue] = useState<MonologueEntry[]>([
    {
      id: '1',
      timestamp: '12:34:56',
      type: 'observation',
      content: 'Agent dashboard loaded successfully',
    },
  ]);
  
  const [planPhases, setPlanPhases] = useState<PlanPhase[]>([
    { id: 1, title: 'Analysis', status: 'pending', description: 'Analyze the task requirements' },
    { id: 2, title: 'Planning', status: 'pending', description: 'Create execution plan' },
    { id: 3, title: 'Execution', status: 'pending', description: 'Execute planned steps' },
    { id: 4, title: 'Validation', status: 'pending', description: 'Validate results' },
  ]);
  
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: '1',
      timestamp: '12:34:56',
      level: 'info',
      message: 'Agent system initialized',
    },
  ]);
  
  const consoleEndRef = useRef<HTMLDivElement>(null);
  const monologueEndRef = useRef<HTMLDivElement>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // WebSocket connection
  const { isConnected, send } = useAgentWebSocket({
    onMessage: (message: WebSocketMessage) => {
      handleWebSocketMessage(message);
    },
    onConnect: () => {
      const timestamp = new Date().toLocaleTimeString();
      setConsoleLogs(prev => [...prev, `[${timestamp}] Connected to agent backend`]);
    },
    onDisconnect: () => {
      const timestamp = new Date().toLocaleTimeString();
      setConsoleLogs(prev => [...prev, `[${timestamp}] Disconnected from agent backend`]);
    },
  });

  const handleWebSocketMessage = useCallback((message: WebSocketMessage) => {
    const timestamp = new Date().toLocaleTimeString();

    switch (message.type) {
      case 'status_changed':
        setStatus(message.status as AgentStatus);
        break;

      case 'monologue_added':
        setMonologue(prev => [...prev, {
          id: message.data.id,
          timestamp: message.data.timestamp,
          type: message.data.type,
          content: message.data.content,
        }]);
        break;

      case 'log_added':
        setLogs(prev => [...prev, {
          id: message.data.id,
          timestamp: message.data.timestamp,
          level: message.data.level,
          message: message.data.message,
        }]);
        break;

      case 'plan_updated':
        setPlanPhases(message.data.map((phase: any) => ({
          id: phase.id,
          title: phase.title,
          status: phase.status,
          description: phase.description,
        })));
        break;

      case 'console_output':
        setConsoleLogs(prev => [...prev, `[${timestamp}] ${message.output}`]);
        break;

      case 'initial_state':
        // Update UI with initial state from backend
        if (message.data.status) {
          setStatus(message.data.status);
        }
        break;
    }
  }, []);

  // Auto-scroll to bottom when new content is added
  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [consoleLogs]);

  useEffect(() => {
    monologueEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [monologue]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const submitTaskMutation = trpc.agent.submitTask.useMutation();

  const handleSubmitTask = async () => {
    if (!prompt.trim() || !isConnected) return;

    setIsRunning(true);
    
    try {
      // Submit task via tRPC
      const result = await submitTaskMutation.mutateAsync({
        prompt: prompt.trim(),
      });

      const timestamp = new Date().toLocaleTimeString();
      setConsoleLogs(prev => [...prev, `[${timestamp}] Task submitted: ${prompt}`]);
      
      // Send to agent via WebSocket
      send({
        type: 'submit_task',
        prompt: prompt.trim(),
        taskId: result.taskId,
      });

      setPrompt('');
    } catch (error) {
      const timestamp = new Date().toLocaleTimeString();
      setConsoleLogs(prev => [...prev, `[${timestamp}] Error submitting task`]);
      setIsRunning(false);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
    send({ type: 'stop_agent' });
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs(prev => [...prev, `[${timestamp}] Task stopped by user`]);
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'thinking':
        return <Loader className="w-5 h-5 animate-spin neon-cyan" />;
      case 'executing':
        return <Zap className="w-5 h-5 animate-pulse neon-pink" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 neon-cyan" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'thinking':
        return 'Thinking...';
      case 'executing':
        return 'Executing...';
      case 'completed':
        return 'Completed';
      case 'error':
        return 'Error';
      default:
        return 'Idle';
    }
  };

  const getPhaseStatusColor = (phaseStatus: PlanPhase['status']) => {
    switch (phaseStatus) {
      case 'completed':
        return 'text-green-400';
      case 'active':
        return 'text-cyan-400 pulse-cyan';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-gray-500';
    }
  };

  const getLogLevelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'error':
        return 'text-red-400';
      case 'warn':
        return 'text-yellow-400';
      case 'debug':
        return 'text-gray-400';
      default:
        return 'text-cyan-400';
    }
  };

  const getMonologueTypeColor = (type: MonologueEntry['type']) => {
    switch (type) {
      case 'observation':
        return 'text-cyan-400';
      case 'thought':
        return 'text-blue-400';
      case 'decision':
        return 'text-pink-400';
      case 'action':
        return 'text-green-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-surface-tertiary bg-surface-primary glass-effect sticky top-0 z-50">
        <div className="container max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg neon-border-cyan flex items-center justify-center">
                <Zap className="w-6 h-6 neon-cyan" />
              </div>
              <div>
                <h1 className="text-2xl font-bold neon-cyan">SYNOD</h1>
                <p className="text-xs text-text-secondary">Autonomous AI Agent Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg text-xs">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-secondary border border-surface-tertiary">
                {getStatusIcon()}
                <span className="text-sm font-medium">{getStatusText()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-6">
        {/* Task Input Section */}
        <Card className="mb-6 bg-surface-primary border-surface-tertiary neon-border-cyan">
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-4 neon-cyan">Task Input</h2>
            <div className="flex gap-3">
              <Input
                placeholder="Enter your task or prompt..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isRunning && isConnected && handleSubmitTask()}
                disabled={isRunning || !isConnected}
                className="flex-1 bg-surface-secondary border-surface-tertiary text-foreground placeholder-text-tertiary"
              />
              <Button
                onClick={handleSubmitTask}
                disabled={isRunning || !prompt.trim() || !isConnected}
                className="bg-cyan-600 hover:bg-cyan-700 text-background neon-border-cyan"
              >
                <Play className="w-4 h-4 mr-2" />
                {isRunning ? 'Running' : 'Execute'}
              </Button>
              {isRunning && (
                <Button
                  onClick={handleStop}
                  variant="outline"
                  className="border-pink-500 text-pink-400 hover:bg-pink-900/20"
                >
                  <Square className="w-4 h-4 mr-2" />
                  Stop
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Console and Monologue */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Console */}
            <Card className="bg-surface-primary border-surface-tertiary neon-border-cyan">
              <div className="p-6">
                <h2 className="text-lg font-semibold mb-4 neon-cyan flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Live Agent Console
                </h2>
                <ScrollArea className="h-64 bg-background rounded-lg border border-surface-tertiary p-4 font-mono text-sm">
                  {consoleLogs.map((log, idx) => (
                    <div key={idx} className="text-cyan-400 mb-1 break-words">
                      {log}
                    </div>
                  ))}
                  <div ref={consoleEndRef} />
                </ScrollArea>
              </div>
            </Card>

            {/* Internal Monologue */}
            <Card className="bg-surface-primary border-surface-tertiary neon-border-pink">
              <div className="p-6">
                <h2 className="text-lg font-semibold mb-4 neon-pink flex items-center gap-2">
                  <Loader className="w-5 h-5" />
                  Internal Monologue
                </h2>
                <ScrollArea className="h-64 bg-background rounded-lg border border-surface-tertiary p-4">
                  <div className="space-y-3">
                    {monologue.map((entry) => (
                      <div key={entry.id} className="text-sm">
                        <div className="flex gap-2 mb-1">
                          <span className="text-text-tertiary text-xs">{entry.timestamp}</span>
                          <span className={`text-xs font-semibold ${getMonologueTypeColor(entry.type)}`}>
                            [{entry.type.toUpperCase()}]
                          </span>
                        </div>
                        <p className="text-foreground ml-12">{entry.content}</p>
                      </div>
                    ))}
                  </div>
                  <div ref={monologueEndRef} />
                </ScrollArea>
              </div>
            </Card>
          </div>

          {/* Right Column - Plan and Status */}
          <div className="space-y-6">
            {/* Plan Viewer */}
            <Card className="bg-surface-primary border-surface-tertiary neon-border-cyan">
              <div className="p-6">
                <h2 className="text-lg font-semibold mb-4 neon-cyan">Execution Plan</h2>
                <div className="space-y-3">
                  {planPhases.map((phase) => (
                    <div key={phase.id} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getPhaseStatusColor(phase.status)}`} />
                        <span className="font-medium text-sm">{phase.title}</span>
                      </div>
                      <p className="text-xs text-text-secondary ml-4">{phase.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Status Indicators */}
            <Card className="bg-surface-primary border-surface-tertiary neon-border-pink">
              <div className="p-6">
                <h2 className="text-lg font-semibold mb-4 neon-pink">Status</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Agent State</span>
                    <span className={`text-sm font-semibold ${status === 'idle' ? 'text-gray-400' : status === 'thinking' ? 'text-cyan-400' : status === 'executing' ? 'text-pink-400' : 'text-green-400'}`}>
                      {getStatusText()}
                    </span>
                  </div>
                  <Separator className="bg-surface-tertiary" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Connection</span>
                    <span className={`text-sm font-semibold ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                      {isConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Logs Panel */}
        <Card className="mt-6 bg-surface-primary border-surface-tertiary neon-border-cyan">
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-4 neon-cyan">Execution Logs</h2>
            <ScrollArea className="h-48 bg-background rounded-lg border border-surface-tertiary p-4 font-mono text-xs">
              <div className="space-y-1">
                {logs.map((log) => (
                  <div key={log.id} className="flex gap-3">
                    <span className="text-text-tertiary flex-shrink-0">{log.timestamp}</span>
                    <span className={`flex-shrink-0 font-semibold ${getLogLevelColor(log.level)}`}>
                      [{log.level.toUpperCase()}]
                    </span>
                    <span className="text-foreground break-words flex-1">{log.message}</span>
                  </div>
                ))}
              </div>
              <div ref={logsEndRef} />
            </ScrollArea>
          </div>
        </Card>
      </div>
    </div>
  );
}
