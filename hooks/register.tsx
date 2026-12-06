import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Window } from '../types'

const PANE = 'subusage'
const TITLE = 'SubUsage'
const windows = atom({ plugin: 'subusage', key: 'windows' } as const, [], {
  shape: 'windows-1',
})

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Traffic light: green under 50%, amber 50-79%, red 80%+.
const light = (pct: number) => (pct >= 80 ? 'error' : pct >= 50 ? 'warning' : 'success')

// The computer's own UTC offset, in minutes east of UTC. The mod runs in a
// sandbox whose clock may be UTC, so the offset is asked of the host's OS
// (refreshed hourly, so daylight-saving changes are picked up).
let offsetMinutes = -new Date().getTimezoneOffset()

const parseOffset = (s: string) => {
  const m = /^([+-])(\d{2}):?(\d{2})$/.exec(s.trim())
  if (!m) return undefined
  const mins = Number(m[2]) * 60 + Number(m[3])
  return m[1] === '-' ? -mins : mins
}

// Each command is written out in full in its call. Both only print the
// computer's UTC offset (such as +01:00); nothing is sent anywhere.
const offsetFrom = (r: { exitCode: number; stdout: string }) =>
  r.exitCode === 0 ? parseOffset(r.stdout) : undefined

const readHostOffset = async ($: EngineInterface) => {
  // macOS and Linux
  try {
    const fromDate = offsetFrom(await $.process.run(['date', '+%z']))
    if (fromDate !== undefined) return fromDate
  } catch {
    // no `date` command here (Windows); try PowerShell
  }
  // Windows
  try {
    return offsetFrom(
      await $.process.run(['powershell', '-NoProfile', '-NonInteractive', '-Command', "Get-Date -Format 'zzz'"]),
    )
  } catch {
    return undefined
  }
}

const resets = (iso?: string) => {
  if (!iso) return ''
  const utc = new Date(iso)
  if (Number.isNaN(utc.getTime())) return ''
  const d = new Date(utc.getTime() + offsetMinutes * 60_000)
  const hours = d.getUTCHours()
  const minutes = String(d.getUTCMinutes()).padStart(2, '0')
  return `${DAYS[d.getUTCDay()]} ${hours % 12 || 12}:${minutes}${hours < 12 ? 'am' : 'pm'}`
}

const toWindows = (list: readonly { kind: string; percentUsed: number; resetsAt?: string }[]) =>
  list.map(w => ({ kind: w.kind, percentUsed: w.percentUsed, resetsAt: w.resetsAt }))

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'subusage',
      description: 'Show the SubUsage widget',
    })
    offsetMinutes = (await readHostOffset($)) ?? offsetMinutes
    const { rateLimits } = await $.session.usage()
    if (rateLimits.length) await update($, windows, () => toWindows(rateLimits))
    void $.ui.open({ id: PANE, title: TITLE, placement: 'widget' })

    // Refresh once a minute so the widget stays current between replies;
    // re-read the computer's time zone once an hour.
    let ticks = 0
    $.clock.every(60_000, async () => {
      if (++ticks % 60 === 0) offsetMinutes = (await readHostOffset($)) ?? offsetMinutes
      const u = await $.session.usage()
      if (u.rateLimits.length) await update($, windows, () => toWindows(u.rateLimits))
    })

    return next(e)
  })

  // Fires whenever a rate-limit window moves a whole point: the live feed.
  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits') && e.rateLimits.length) {
      await update($, windows, () => toWindows(e.rateLimits))
    }
    return next(e)
  })

  on('command.run', { command: 'subusage' }, async $ => {
    await $.ui.open({ id: PANE, title: TITLE, placement: 'widget' })
    return { text: 'SubUsage widget opened.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const list = await read($, windows)
    const session = list.find(w => w.kind === 'five_hour')
    const week = list.find(w => w.kind === 'seven_day')

    if (!session && !week) {
      return <Text dimColor>Usage appears after the first reply</Text>
    }

    const row = (label: string, w: Window | undefined) =>
      w && (
        <Box flexDirection="row">
          <Text color={light(w.percentUsed)}>● </Text>
          <Text>{label} </Text>
          <Text bold color={light(w.percentUsed)}>
            {Math.round(w.percentUsed)}%
          </Text>
          <Text dimColor> · {resets(w.resetsAt)}</Text>
        </Box>
      )

    return (
      <Box flexDirection="column">
        {row('Session', session)}
        {row('Week', week)}
      </Box>
    )
  })

  // One condensed line just above the message box.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const list = await read($, windows)
    const session = list.find(w => w.kind === 'five_hour')
    const week = list.find(w => w.kind === 'seven_day')
    if (e.props.hasSurvey || (!session && !week)) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const cell = (label: string, w: Window | undefined) =>
      w && (
        <Box flexDirection="row" marginRight={3}>
          <Text color={light(w.percentUsed)}>● </Text>
          <Text dimColor>{label} </Text>
          <Text bold color={light(w.percentUsed)}>
            {Math.round(w.percentUsed)}%
          </Text>
          <Text dimColor> · {resets(w.resetsAt)}</Text>
        </Box>
      )

    return (
      <Box flexDirection="row">
        {cell('Session', session)}
        {cell('Week', week)}
      </Box>
    )
  })
}
