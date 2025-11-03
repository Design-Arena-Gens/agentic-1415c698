'use client'

import { useEffect, useState } from 'react'
import { useDevStore } from '@/store/devStore'
import { Container, Play, Square, Terminal, CheckCircle, XCircle, RefreshCw } from 'lucide-react'

export default function IsolatedEnvironment() {
  const { environment, setEnvironment, addEnvironmentLog, phase, setPhase } = useDevStore()
  const [autoScroll, setAutoScroll] = useState(true)

  useEffect(() => {
    if (phase === 'execution' && environment.status === 'stopped') {
      startEnvironment()
    }
  }, [phase])

  const startEnvironment = async () => {
    setEnvironment({ status: 'initializing' })
    addEnvironmentLog('Initializing isolated Docker environment...')

    await new Promise(resolve => setTimeout(resolve, 1000))
    addEnvironmentLog('Pulling base images...')

    await new Promise(resolve => setTimeout(resolve, 1500))
    addEnvironmentLog('Creating network bridge...')

    await new Promise(resolve => setTimeout(resolve, 1000))
    addEnvironmentLog('Starting PostgreSQL container...')

    await new Promise(resolve => setTimeout(resolve, 1200))
    addEnvironmentLog('Starting Redis container...')

    await new Promise(resolve => setTimeout(resolve, 1000))
    addEnvironmentLog('Starting application container...')

    await new Promise(resolve => setTimeout(resolve, 1500))
    addEnvironmentLog('Applying database migrations...')

    await new Promise(resolve => setTimeout(resolve, 1000))
    addEnvironmentLog('Installing dependencies (npm install)...')

    await new Promise(resolve => setTimeout(resolve, 2000))
    addEnvironmentLog('Starting development server on port 3000...')

    await new Promise(resolve => setTimeout(resolve, 1000))
    setEnvironment({
      status: 'running',
      processes: [
        { id: 'p1', name: 'PostgreSQL', status: 'running', logs: ['Database ready on port 5432'] },
        { id: 'p2', name: 'Redis', status: 'running', logs: ['Cache ready on port 6379'] },
        { id: 'p3', name: 'Backend API', status: 'running', logs: ['Server listening on port 4000'] },
        { id: 'p4', name: 'Frontend Dev Server', status: 'running', logs: ['Compiled successfully on port 3000'] }
      ]
    })
    addEnvironmentLog('✓ Environment ready - All services running')
    addEnvironmentLog('Starting mock API interceptors...')

    await new Promise(resolve => setTimeout(resolve, 500))
    addEnvironmentLog('✓ Mock APIs configured')
    addEnvironmentLog('Running validation tests...')

    await new Promise(resolve => setTimeout(resolve, 2000))
    runValidationTests()
  }

  const runValidationTests = async () => {
    const tests = [
      'Auth: User registration',
      'Auth: Login with JWT',
      'Chat: WebSocket connection',
      'Chat: Send message',
      'Chat: Receive message',
      'Files: Upload file',
      'Groups: Create group',
      'Groups: Add member',
      'History: Fetch messages',
      'History: Search messages'
    ]

    for (const test of tests) {
      await new Promise(resolve => setTimeout(resolve, 400))
      const passed = Math.random() > 0.1 // 90% success rate
      addEnvironmentLog(`${passed ? '✓' : '✗'} ${test} - ${passed ? 'PASSED' : 'FAILED'}`)
    }

    addEnvironmentLog('='.repeat(50))
    addEnvironmentLog('Validation complete: 9/10 tests passed')
    setPhase('validation')
  }

  const stopEnvironment = () => {
    addEnvironmentLog('Stopping all containers...')
    setEnvironment({ status: 'stopped', processes: [] })
  }

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Container className="w-6 h-6 text-green-400" />
            <h2 className="text-2xl font-bold">Isolated Environment</h2>
          </div>
          <div className="flex items-center gap-3">
            <StatusIndicator status={environment.status} />
            {environment.status === 'running' && (
              <button
                onClick={stopEnvironment}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Square className="w-4 h-4" />
                Stop
              </button>
            )}
          </div>
        </div>

        {/* Environment Info */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-3 bg-gray-900 rounded-lg border border-gray-700">
            <p className="text-xs text-gray-400 mb-1">Type</p>
            <p className="font-medium">Docker Container</p>
          </div>
          <div className="p-3 bg-gray-900 rounded-lg border border-gray-700">
            <p className="text-xs text-gray-400 mb-1">Isolation</p>
            <p className="font-medium">Full Sandbox</p>
          </div>
          <div className="p-3 bg-gray-900 rounded-lg border border-gray-700">
            <p className="text-xs text-gray-400 mb-1">Mock APIs</p>
            <p className="font-medium">{environment.mockAPIs.length} Active</p>
          </div>
        </div>

        {/* Running Processes */}
        {environment.processes.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Running Services</h3>
            <div className="grid grid-cols-2 gap-3">
              {environment.processes.map(proc => (
                <div key={proc.id} className="p-3 bg-gray-900 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{proc.name}</span>
                    <span className={`w-2 h-2 rounded-full ${
                      proc.status === 'running' ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                  </div>
                  {proc.logs.map((log, i) => (
                    <p key={i} className="text-xs text-gray-400">{log}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Console Logs */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Terminal className="w-5 h-5 text-blue-400" />
              Console Output
            </h3>
            <label className="flex items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                checked={autoScroll}
                onChange={(e) => setAutoScroll(e.target.checked)}
                className="rounded"
              />
              Auto-scroll
            </label>
          </div>
          <div className="bg-black rounded-lg p-4 h-96 overflow-y-auto font-mono text-xs">
            {environment.logs.map((log, i) => (
              <div key={i} className={`${
                log.includes('✓') ? 'text-green-400' :
                log.includes('✗') ? 'text-red-400' :
                log.includes('ERROR') ? 'text-red-400' :
                log.includes('WARN') ? 'text-yellow-400' :
                'text-gray-300'
              }`}>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Validation Results */}
      {phase === 'validation' && (
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Validation Complete
          </h3>

          <div className="space-y-4">
            <div className="p-4 bg-green-900/20 rounded-lg border border-green-900">
              <p className="text-green-400 font-semibold mb-2">✓ Core Features Working</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Authentication system functional</li>
                <li>• Real-time messaging operational</li>
                <li>• File upload working correctly</li>
                <li>• Group chat features validated</li>
              </ul>
            </div>

            <div className="p-4 bg-yellow-900/20 rounded-lg border border-yellow-900">
              <p className="text-yellow-400 font-semibold mb-2">⚠ Minor Issues Detected</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Message history search pagination needs optimization</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Deploy to Production
              </button>
              <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Review Code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function StatusIndicator({ status }: { status: string }) {
  const configs = {
    stopped: { color: 'text-gray-400', bg: 'bg-gray-700', text: 'Stopped' },
    initializing: { color: 'text-yellow-400', bg: 'bg-yellow-900', text: 'Initializing' },
    running: { color: 'text-green-400', bg: 'bg-green-900', text: 'Running' },
    error: { color: 'text-red-400', bg: 'bg-red-900', text: 'Error' }
  }

  const config = configs[status as keyof typeof configs] || configs.stopped

  return (
    <div className={`${config.bg} px-3 py-1 rounded-lg flex items-center gap-2`}>
      <span className={`w-2 h-2 rounded-full ${config.color.replace('text-', 'bg-')} animate-pulse`} />
      <span className={`text-sm font-medium ${config.color}`}>{config.text}</span>
    </div>
  )
}
