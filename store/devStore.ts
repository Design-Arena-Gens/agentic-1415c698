import { create } from 'zustand'

export type Phase = 'input' | 'planning' | 'review' | 'delegation' | 'execution' | 'validation'

export interface Feature {
  id: string
  name: string
  description: string
  priority: 'high' | 'medium' | 'low'
  tests: string[]
  validation: string[]
}

export interface Agent {
  id: string
  name: string
  type: 'architect' | 'frontend' | 'backend' | 'database' | 'testing' | 'devops'
  status: 'idle' | 'working' | 'completed' | 'error'
  task: string
  output: string[]
  assignedFeatures: string[]
}

export interface ArchitecturePlan {
  features: Feature[]
  techStack: {
    frontend: string[]
    backend: string[]
    database: string[]
    testing: string[]
  }
  architecture: string
  timeline: string
  risks: string[]
  dependencies: string[]
}

export interface Environment {
  type: 'wsl' | 'docker' | 'vm' | 'sandbox'
  status: 'initializing' | 'running' | 'stopped' | 'error'
  logs: string[]
  mockAPIs: MockAPI[]
  processes: Process[]
}

export interface MockAPI {
  id: string
  endpoint: string
  method: string
  response: any
  enabled: boolean
}

export interface Process {
  id: string
  name: string
  status: 'running' | 'stopped' | 'error'
  logs: string[]
}

export interface Config {
  apiKeys: Record<string, string>
  secrets: Record<string, string>
  environment: 'development' | 'local' | 'staging'
}

interface DevStore {
  phase: Phase
  requirement: string
  plan: ArchitecturePlan | null
  agents: Agent[]
  environment: Environment
  config: Config
  userFeedback: string

  setPhase: (phase: Phase) => void
  setRequirement: (req: string) => void
  setPlan: (plan: ArchitecturePlan) => void
  setAgents: (agents: Agent[]) => void
  updateAgent: (id: string, updates: Partial<Agent>) => void
  setEnvironment: (env: Partial<Environment>) => void
  addEnvironmentLog: (log: string) => void
  setConfig: (config: Partial<Config>) => void
  setUserFeedback: (feedback: string) => void
  addMockAPI: (api: MockAPI) => void
  updateMockAPI: (id: string, updates: Partial<MockAPI>) => void
  reset: () => void
}

const initialEnvironment: Environment = {
  type: 'docker',
  status: 'stopped',
  logs: [],
  mockAPIs: [],
  processes: []
}

const initialConfig: Config = {
  apiKeys: {},
  secrets: {},
  environment: 'development'
}

export const useDevStore = create<DevStore>((set) => ({
  phase: 'input',
  requirement: '',
  plan: null,
  agents: [],
  environment: initialEnvironment,
  config: initialConfig,
  userFeedback: '',

  setPhase: (phase) => set({ phase }),
  setRequirement: (requirement) => set({ requirement }),
  setPlan: (plan) => set({ plan }),
  setAgents: (agents) => set({ agents }),
  updateAgent: (id, updates) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, ...updates } : a)
  })),
  setEnvironment: (env) => set((state) => ({
    environment: { ...state.environment, ...env }
  })),
  addEnvironmentLog: (log) => set((state) => ({
    environment: {
      ...state.environment,
      logs: [...state.environment.logs, `[${new Date().toISOString()}] ${log}`]
    }
  })),
  setConfig: (config) => set((state) => ({
    config: { ...state.config, ...config }
  })),
  setUserFeedback: (userFeedback) => set({ userFeedback }),
  addMockAPI: (api) => set((state) => ({
    environment: {
      ...state.environment,
      mockAPIs: [...state.environment.mockAPIs, api]
    }
  })),
  updateMockAPI: (id, updates) => set((state) => ({
    environment: {
      ...state.environment,
      mockAPIs: state.environment.mockAPIs.map(api =>
        api.id === id ? { ...api, ...updates } : api
      )
    }
  })),
  reset: () => set({
    phase: 'input',
    requirement: '',
    plan: null,
    agents: [],
    environment: initialEnvironment,
    userFeedback: ''
  })
}))
