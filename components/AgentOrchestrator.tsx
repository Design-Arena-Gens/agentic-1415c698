'use client'

import { useEffect, useState } from 'react'
import { useDevStore } from '@/store/devStore'
import { Users, Play, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import type { Agent } from '@/store/devStore'

export default function AgentOrchestrator() {
  const { plan, agents, setAgents, updateAgent, setPhase } = useDevStore()
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => {
    if (plan && agents.length === 0) {
      initializeAgents()
    }
  }, [plan])

  const initializeAgents = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const newAgents: Agent[] = [
      {
        id: 'a1',
        name: 'Frontend Specialist',
        type: 'frontend',
        status: 'idle',
        task: 'Build React UI components and real-time WebSocket integration',
        output: [],
        assignedFeatures: ['f1', 'f2', 'f3', 'f4', 'f5']
      },
      {
        id: 'a2',
        name: 'Backend Specialist',
        type: 'backend',
        status: 'idle',
        task: 'Implement REST APIs, WebSocket server, and business logic',
        output: [],
        assignedFeatures: ['f1', 'f2', 'f3', 'f4']
      },
      {
        id: 'a3',
        name: 'Database Architect',
        type: 'database',
        status: 'idle',
        task: 'Design schema, set up PostgreSQL, Redis, and S3 integration',
        output: [],
        assignedFeatures: ['f1', 'f2', 'f5']
      },
      {
        id: 'a4',
        name: 'Test Engineer',
        type: 'testing',
        status: 'idle',
        task: 'Write unit tests, integration tests, and load tests',
        output: [],
        assignedFeatures: ['f1', 'f2', 'f3', 'f4', 'f5']
      },
      {
        id: 'a5',
        name: 'DevOps Engineer',
        type: 'devops',
        status: 'idle',
        task: 'Set up CI/CD, Docker containers, and deployment pipeline',
        output: [],
        assignedFeatures: []
      }
    ]

    setAgents(newAgents)
    setIsInitializing(false)
  }

  const startExecution = async () => {
    // Start all agents
    agents.forEach(agent => {
      updateAgent(agent.id, { status: 'working' })
      simulateAgentWork(agent.id)
    })

    // Wait for completion
    await new Promise(resolve => setTimeout(resolve, 8000))
    setPhase('execution')
  }

  const simulateAgentWork = async (agentId: string) => {
    const outputs = [
      'Analyzing requirements...',
      'Identifying optimal implementation approach...',
      'Generating code structure...',
      'Implementing core functionality...',
      'Adding error handling...',
      'Writing documentation...',
      'Completed successfully'
    ]

    for (let i = 0; i < outputs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000))
      updateAgent(agentId, {
        output: [...(agents.find(a => a.id === agentId)?.output || []), outputs[i]]
      })
    }

    updateAgent(agentId, { status: 'completed' })
  }

  if (isInitializing) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-6 h-6 text-blue-400 animate-pulse" />
          <h2 className="text-2xl font-bold">Initializing AI Agents...</h2>
        </div>
        <p className="text-gray-400">Analyzing plan and delegating tasks to specialized agents...</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold">Multi-Agent System</h2>
        </div>
        {agents.every(a => a.status === 'idle') && (
          <button
            onClick={startExecution}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Play className="w-4 h-4" />
            Start All Agents
          </button>
        )}
      </div>

      <div className="space-y-4">
        {agents.map(agent => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      {agents.every(a => a.status === 'completed') && (
        <div className="mt-6 p-4 bg-green-900/20 rounded-lg border border-green-900">
          <div className="flex items-center gap-2 text-green-400 font-semibold mb-2">
            <CheckCircle className="w-5 h-5" />
            All agents completed their tasks
          </div>
          <p className="text-sm text-gray-300">Ready to deploy to isolated environment for testing</p>
        </div>
      )}
    </div>
  )
}

function AgentCard({ agent }: { agent: Agent }) {
  const getAgentIcon = (type: Agent['type']) => {
    const icons = {
      architect: '🏗️',
      frontend: '🎨',
      backend: '⚙️',
      database: '🗄️',
      testing: '🧪',
      devops: '🚀'
    }
    return icons[type]
  }

  return (
    <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getAgentIcon(agent.type)}</span>
          <div>
            <h3 className="font-semibold">{agent.name}</h3>
            <p className="text-sm text-gray-400">{agent.task}</p>
          </div>
        </div>
        <StatusBadge status={agent.status} />
      </div>

      {agent.assignedFeatures.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-1">Assigned Features:</p>
          <div className="flex flex-wrap gap-1">
            {agent.assignedFeatures.map(fid => (
              <span key={fid} className="px-2 py-1 text-xs bg-gray-800 rounded">
                {fid}
              </span>
            ))}
          </div>
        </div>
      )}

      {agent.output.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer text-blue-400 hover:text-blue-300 mb-2">
            View Output ({agent.output.length} messages)
          </summary>
          <div className="p-3 bg-gray-800 rounded border border-gray-700 max-h-40 overflow-y-auto space-y-1">
            {agent.output.map((msg, i) => (
              <div key={i} className="text-gray-300 text-xs">• {msg}</div>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}

function StatusBadge({ status }: { status: Agent['status'] }) {
  const configs = {
    idle: { bg: 'bg-gray-700', text: 'text-gray-300', icon: null },
    working: { bg: 'bg-blue-600', text: 'text-white', icon: <Loader className="w-3 h-3 animate-spin" /> },
    completed: { bg: 'bg-green-600', text: 'text-white', icon: <CheckCircle className="w-3 h-3" /> },
    error: { bg: 'bg-red-600', text: 'text-white', icon: <AlertCircle className="w-3 h-3" /> }
  }

  const config = configs[status]

  return (
    <span className={`${config.bg} ${config.text} px-2 py-1 rounded text-xs font-medium flex items-center gap-1`}>
      {config.icon}
      {status}
    </span>
  )
}
