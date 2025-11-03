'use client'

import { useState } from 'react'
import RequirementInput from '@/components/RequirementInput'
import ArchitecturePlanner from '@/components/ArchitecturePlanner'
import AgentOrchestrator from '@/components/AgentOrchestrator'
import IsolatedEnvironment from '@/components/IsolatedEnvironment'
import ConfigurationPanel from '@/components/ConfigurationPanel'
import { useDevStore } from '@/store/devStore'

export default function Home() {
  const { phase, requirement, plan, agents, environment } = useDevStore()

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Autonomous Development Environment
          </h1>
          <p className="text-gray-400">AI-Powered Multi-Agent Software Development Platform</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {phase === 'input' && <RequirementInput />}
            {phase === 'planning' && <ArchitecturePlanner />}
            {phase === 'review' && <ArchitecturePlanner />}
            {phase === 'delegation' && <AgentOrchestrator />}
            {phase === 'execution' && <IsolatedEnvironment />}
            {phase === 'validation' && <IsolatedEnvironment />}
          </div>

          <div className="space-y-6">
            <ConfigurationPanel />
            <PhaseTracker />
          </div>
        </div>
      </div>
    </main>
  )
}

function PhaseTracker() {
  const { phase } = useDevStore()

  const phases = [
    { id: 'input', label: 'Requirement Input' },
    { id: 'planning', label: 'Architecture Planning' },
    { id: 'review', label: 'Plan Review' },
    { id: 'delegation', label: 'Agent Delegation' },
    { id: 'execution', label: 'Isolated Execution' },
    { id: 'validation', label: 'Validation' },
  ]

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold mb-4">Development Phase</h3>
      <div className="space-y-3">
        {phases.map((p, idx) => (
          <div key={p.id} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              phase === p.id
                ? 'bg-blue-500 text-white'
                : phases.findIndex(ph => ph.id === phase) > idx
                ? 'bg-green-500 text-white'
                : 'bg-gray-700 text-gray-400'
            }`}>
              {phases.findIndex(ph => ph.id === phase) > idx ? '✓' : idx + 1}
            </div>
            <span className={phase === p.id ? 'text-white font-medium' : 'text-gray-400'}>
              {p.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
