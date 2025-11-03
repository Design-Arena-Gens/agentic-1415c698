'use client'

import { useState } from 'react'
import { useDevStore } from '@/store/devStore'
import { FileText, Sparkles } from 'lucide-react'

export default function RequirementInput() {
  const { setRequirement, setPhase } = useDevStore()
  const [input, setInput] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleSubmit = async () => {
    if (!input.trim()) return

    setIsAnalyzing(true)
    setRequirement(input)

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500))

    setPhase('planning')
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center gap-3 mb-4">
        <FileText className="w-6 h-6 text-blue-400" />
        <h2 className="text-2xl font-bold">Project Requirement</h2>
      </div>

      <p className="text-gray-400 mb-6">
        Describe your software project requirements. The AI architect will analyze and create a comprehensive development plan.
      </p>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Example: Build a real-time chat application with user authentication, message history, file sharing, and group chat functionality. It should support 10,000 concurrent users and have a modern, responsive UI."
        className="w-full h-48 bg-gray-900 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
      />

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isAnalyzing}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Analyzing Requirements...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Architecture Plan
            </>
          )}
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
        <h3 className="font-semibold mb-2 text-sm text-blue-400">What happens next?</h3>
        <ul className="text-sm text-gray-400 space-y-1">
          <li>• AI architect performs deep requirement analysis</li>
          <li>• Identifies features, dependencies, and technical approach</li>
          <li>• Creates comprehensive development plan with tests</li>
          <li>• You review and approve before implementation begins</li>
        </ul>
      </div>
    </div>
  )
}
