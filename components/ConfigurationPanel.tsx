'use client'

import { useState } from 'react'
import { useDevStore } from '@/store/devStore'
import { Settings, Key, Plus, Trash2, Eye, EyeOff } from 'lucide-react'

export default function ConfigurationPanel() {
  const { config, setConfig, addMockAPI, environment } = useDevStore()
  const [showSecrets, setShowSecrets] = useState(false)
  const [newKey, setNewKey] = useState('')
  const [newValue, setNewValue] = useState('')
  const [isAddingAPI, setIsAddingAPI] = useState(false)

  const addAPIKey = () => {
    if (newKey && newValue) {
      setConfig({
        apiKeys: { ...config.apiKeys, [newKey]: newValue }
      })
      setNewKey('')
      setNewValue('')
    }
  }

  const addMockEndpoint = () => {
    addMockAPI({
      id: `api-${Date.now()}`,
      endpoint: '/api/example',
      method: 'GET',
      response: { success: true },
      enabled: true
    })
    setIsAddingAPI(false)
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-6 h-6 text-purple-400" />
        <h3 className="text-xl font-bold">Configuration</h3>
      </div>

      {/* Environment Type */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Environment</label>
        <select
          value={config.environment}
          onChange={(e) => setConfig({ environment: e.target.value as any })}
          className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
        >
          <option value="development">Development</option>
          <option value="local">Local</option>
          <option value="staging">Staging</option>
        </select>
      </div>

      {/* API Keys */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Key className="w-4 h-4 text-yellow-400" />
            API Keys & Secrets
          </label>
          <button
            onClick={() => setShowSecrets(!showSecrets)}
            className="text-xs text-gray-400 hover:text-white"
          >
            {showSecrets ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="space-y-2 mb-3">
          {Object.entries(config.apiKeys).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2 p-2 bg-gray-900 rounded border border-gray-700">
              <span className="text-sm text-gray-400 flex-1">{key}</span>
              <span className="text-sm font-mono text-gray-300">
                {showSecrets ? value : '••••••••'}
              </span>
              <button className="text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <input
            type="text"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder="Key name (e.g., OPENAI_API_KEY)"
            className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <input
            type={showSecrets ? 'text' : 'password'}
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="Value"
            className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={addAPIKey}
            disabled={!newKey || !newValue}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold py-2 rounded flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Key
          </button>
        </div>
      </div>

      {/* Mock APIs */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium">Mock API Endpoints</label>
          <button
            onClick={() => setIsAddingAPI(!isAddingAPI)}
            className="text-xs text-blue-400 hover:text-blue-300"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {environment.mockAPIs.map((api) => (
            <div key={api.id} className="p-2 bg-gray-900 rounded border border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono bg-blue-900 text-blue-300 px-2 py-1 rounded">
                    {api.method}
                  </span>
                  <span className="text-sm text-gray-300">{api.endpoint}</span>
                </div>
                <input
                  type="checkbox"
                  checked={api.enabled}
                  className="rounded"
                />
              </div>
            </div>
          ))}

          {isAddingAPI && (
            <div className="p-3 bg-gray-900 rounded border border-gray-700 space-y-2">
              <input
                type="text"
                placeholder="Endpoint (e.g., /api/users)"
                className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
              <select className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
              <button
                onClick={addMockEndpoint}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded"
              >
                Add Mock API
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
