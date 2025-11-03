'use client'

import { useEffect, useState } from 'react'
import { useDevStore } from '@/store/devStore'
import { Brain, CheckCircle, AlertCircle, Clock, Code, Database, TestTube } from 'lucide-react'
import type { ArchitecturePlan } from '@/store/devStore'

export default function ArchitecturePlanner() {
  const { phase, requirement, plan, setPlan, setPhase, setUserFeedback, userFeedback } = useDevStore()
  const [isGenerating, setIsGenerating] = useState(false)
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (phase === 'planning' && !plan) {
      generatePlan()
    }
  }, [phase])

  const generatePlan = async () => {
    setIsGenerating(true)

    // Simulate AI architecture planning
    await new Promise(resolve => setTimeout(resolve, 3000))

    const generatedPlan: ArchitecturePlan = {
      features: [
        {
          id: 'f1',
          name: 'User Authentication',
          description: 'Secure login/signup with JWT, OAuth2, password reset',
          priority: 'high',
          tests: ['Unit tests for auth logic', 'Integration tests for login flow', 'Security penetration tests'],
          validation: ['Verify JWT generation', 'Test password hashing', 'Validate OAuth flows']
        },
        {
          id: 'f2',
          name: 'Real-time Messaging',
          description: 'WebSocket-based instant messaging with delivery status',
          priority: 'high',
          tests: ['WebSocket connection tests', 'Message delivery tests', 'Load tests for 10k users'],
          validation: ['Verify real-time delivery', 'Test reconnection logic', 'Validate message ordering']
        },
        {
          id: 'f3',
          name: 'File Sharing',
          description: 'Upload/download files with preview, virus scanning',
          priority: 'medium',
          tests: ['File upload tests', 'Storage tests', 'Security scanning tests'],
          validation: ['Test file types', 'Verify size limits', 'Validate virus scanning']
        },
        {
          id: 'f4',
          name: 'Group Chat',
          description: 'Create/manage group chats with admin controls',
          priority: 'medium',
          tests: ['Group creation tests', 'Permission tests', 'Multi-user tests'],
          validation: ['Verify group permissions', 'Test member management', 'Validate notifications']
        },
        {
          id: 'f5',
          name: 'Message History',
          description: 'Search, pagination, and archival of message history',
          priority: 'low',
          tests: ['Search functionality tests', 'Pagination tests', 'Performance tests'],
          validation: ['Test search accuracy', 'Verify pagination', 'Validate data retention']
        }
      ],
      techStack: {
        frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Socket.io-client', 'Redux Toolkit'],
        backend: ['Node.js', 'Express', 'Socket.io', 'JWT', 'Passport.js'],
        database: ['PostgreSQL', 'Redis (caching)', 'S3 (file storage)'],
        testing: ['Jest', 'React Testing Library', 'Supertest', 'Artillery (load testing)']
      },
      architecture: 'Microservices architecture with API Gateway, Auth Service, Chat Service, File Service. WebSocket server for real-time communication. Load balancer for horizontal scaling.',
      timeline: '8-10 weeks with 3 developers',
      risks: [
        'WebSocket scalability beyond 10k concurrent users',
        'File storage costs at scale',
        'Real-time message ordering in distributed system',
        'Security vulnerabilities in file uploads'
      ],
      dependencies: [
        'PostgreSQL 14+',
        'Redis 7+',
        'Node.js 18+',
        'AWS S3 or compatible storage',
        'SSL certificates for secure WebSocket'
      ]
    }

    setPlan(generatedPlan)
    setIsGenerating(false)
    setPhase('review')
  }

  const handleApprove = () => {
    setUserFeedback('')
    setPhase('delegation')
  }

  const handleRevise = () => {
    if (feedback.trim()) {
      setUserFeedback(feedback)
      setPhase('input')
      setFeedback('')
    }
  }

  if (isGenerating) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <Brain className="w-6 h-6 text-purple-400 animate-pulse" />
          <h2 className="text-2xl font-bold">AI Architect Planning...</h2>
        </div>
        <div className="space-y-4">
          <ProgressStep label="Analyzing requirements" status="completed" />
          <ProgressStep label="Identifying features and dependencies" status="active" />
          <ProgressStep label="Designing architecture" status="pending" />
          <ProgressStep label="Creating test strategy" status="pending" />
          <ProgressStep label="Estimating timeline and risks" status="pending" />
        </div>
      </div>
    )
  }

  if (!plan) return null

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <Brain className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold">Architecture Plan</h2>
        </div>

        {/* Architecture Overview */}
        <div className="mb-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <Code className="w-5 h-5 text-blue-400" />
            Architecture Overview
          </h3>
          <p className="text-gray-300 text-sm">{plan.architecture}</p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-green-400" />
            <span className="text-gray-400">Timeline: {plan.timeline}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Features to Build</h3>
          <div className="space-y-3">
            {plan.features.map((feature) => (
              <div key={feature.id} className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium">{feature.name}</h4>
                  <span className={`px-2 py-1 text-xs rounded ${
                    feature.priority === 'high' ? 'bg-red-900 text-red-300' :
                    feature.priority === 'medium' ? 'bg-yellow-900 text-yellow-300' :
                    'bg-blue-900 text-blue-300'
                  }`}>
                    {feature.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{feature.description}</p>
                <details className="text-sm">
                  <summary className="cursor-pointer text-blue-400 hover:text-blue-300">
                    View Tests & Validation ({feature.tests.length + feature.validation.length} items)
                  </summary>
                  <div className="mt-2 space-y-2">
                    <div>
                      <p className="text-gray-500 font-medium">Tests:</p>
                      <ul className="list-disc list-inside text-gray-400">
                        {feature.tests.map((test, i) => <li key={i}>{test}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="text-gray-500 font-medium">Validation:</p>
                      <ul className="list-disc list-inside text-gray-400">
                        {feature.validation.map((val, i) => <li key={i}>{val}</li>)}
                      </ul>
                    </div>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <TechStackSection title="Frontend" items={plan.techStack.frontend} />
          <TechStackSection title="Backend" items={plan.techStack.backend} />
          <TechStackSection title="Database" items={plan.techStack.database} />
          <TechStackSection title="Testing" items={plan.techStack.testing} />
        </div>

        {/* Risks */}
        <div className="mb-6 p-4 bg-red-900/20 rounded-lg border border-red-900">
          <h3 className="font-semibold mb-2 flex items-center gap-2 text-red-400">
            <AlertCircle className="w-5 h-5" />
            Identified Risks
          </h3>
          <ul className="text-sm text-gray-300 space-y-1">
            {plan.risks.map((risk, i) => <li key={i}>• {risk}</li>)}
          </ul>
        </div>

        {/* Dependencies */}
        <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <Database className="w-5 h-5 text-yellow-400" />
            Dependencies
          </h3>
          <ul className="text-sm text-gray-300 space-y-1">
            {plan.dependencies.map((dep, i) => <li key={i}>• {dep}</li>)}
          </ul>
        </div>
      </div>

      {/* Review Section */}
      {phase === 'review' && (
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-4">Review & Approve</h3>

          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Enter feedback or requested changes (optional)..."
            className="w-full h-32 bg-gray-900 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none mb-4"
          />

          <div className="flex gap-3">
            <button
              onClick={handleApprove}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              Approve & Start Development
            </button>
            <button
              onClick={handleRevise}
              disabled={!feedback.trim()}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Request Revisions
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ProgressStep({ label, status }: { label: string; status: 'completed' | 'active' | 'pending' }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
        status === 'completed' ? 'bg-green-500' :
        status === 'active' ? 'bg-blue-500 animate-pulse' :
        'bg-gray-700'
      }`}>
        {status === 'completed' && <CheckCircle className="w-4 h-4" />}
        {status === 'active' && <div className="w-3 h-3 bg-white rounded-full animate-ping" />}
      </div>
      <span className={status === 'pending' ? 'text-gray-500' : 'text-white'}>{label}</span>
    </div>
  )
}

function TechStackSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="p-3 bg-gray-900 rounded-lg border border-gray-700">
      <h4 className="font-medium text-sm text-gray-400 mb-2">{title}</h4>
      <ul className="text-sm text-gray-300 space-y-1">
        {items.map((item, i) => <li key={i}>• {item}</li>)}
      </ul>
    </div>
  )
}
