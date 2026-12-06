export type Window = { kind: string; percentUsed: number; resetsAt?: string }

declare module 'claude-code' {
  interface PluginState {
    subusage: { windows: Shaped<Window[]> }
  }
}
