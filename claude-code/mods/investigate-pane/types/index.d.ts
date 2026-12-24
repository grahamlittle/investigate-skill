export type InvAgent = {
  id: string
  agentId: string
  kind: 'reader' | 'vetter' | 'judge' | 'second' | 'media'
  wave: string
  label: string
  state: 'run' | 'back' | 'failed'
  startedAt: number
  endedAt: number
  file: string
}

export type InvClaim = {
  id: string
  text: string
  verdict: string
  waves: { A: string; B: string; C: string }
}

export type InvAlerts = {
  injections: number
  notices: number
  toolLines: number
  blockedLookups: number
  unreadDocuments: number
}

export type InvRun = {
  isActive: boolean
  title: string
  mode: string
  stage: string
  startedAt: number
  agents: InvAgent[]
  claims: InvClaim[]
  alerts: InvAlerts
  report: string
  built: '' | 'ok' | 'errors'
  folder: string
}

declare module 'claude-code' {
  interface PluginState {
    'investigate-pane': { run: Shaped<InvRun>; tick: number }
  }
}
