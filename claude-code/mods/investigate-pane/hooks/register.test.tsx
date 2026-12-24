import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'investigate-pane',
  component: 'Pane',
  requestId: 'investigate',
  props: {
    title: 'Investigate',
    isFocused: false,
    bodyColumns: 60,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 40 },
    view: {},
  },
} as const

const STATUS = JSON.stringify({
  title: 'Port Halden water trial',
  mode: 'full',
  stage: 'Readers',
  claims: [
    { id: 'C1', text: 'A trial took place <script>x</script>', verdict: 'Established', waves: { A: 'Established' } },
    { id: 'C2', text: 'Illness cut by 60%' },
  ],
  alerts: { injections: 2, blocked_lookups: 4, notices: 'many' },
})

test('an idle pane says nothing is running', async $ => {
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.find({ type: 'Text', text: /No investigation/ }))?.text).toBe(
      'No investigation is running in this session.',
    )
    await ui.unmount()
  }
})

test('agents, claims and alerts show while a run is on', async ($, on) => {
  on('command.register', () => ({ value: { command: 'investigate-pane' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('tool.call', () => ({ result: {} }))
  on('agent.spawn', () => ({ model: 'm', agentId: 'agent-1' }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.agent.spawn({
    prompt: 'read the paper',
    description: 'B: strongest contrary case',
    subagentType: 'inv-reader',
  })
  await $.agent.spawn({
    prompt: 'other work',
    description: 'not ours',
    subagentType: 'general-purpose',
  })
  await $.tool.call({
    tool: 'Write',
    file_path: '/Users/x/Documents/investigations/2026-12-24-test/status.json',
    content: STATUS,
  })
  await $.tool.call({
    tool: 'Write',
    file_path: '/Users/x/Documents/other/status.json',
    content: JSON.stringify({ title: 'WRONG FILE' }),
  })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })

    expect(await ui.find({ type: 'Text', text: /Port Halden water trial/ })).toBeTruthy()
    expect(await ui.find({ type: 'Text', text: /WRONG FILE/ })).toBeFalsy()
    expect(await ui.find({ type: 'Text', text: /strongest contrary case/ })).toBeTruthy()
    expect(await ui.find({ type: 'Text', text: /not ours/ })).toBeFalsy()
    expect(await ui.find({ type: 'Text', text: /Wave B readers · 1 out, 0 back/ })).toBeTruthy()
    expect(await ui.find({ type: 'Text', text: /C1 A trial took place <script>x<\/script>/ })).toBeTruthy()
    expect(await ui.find({ type: 'Text', text: /^Established$/ })).toBeTruthy()
    expect(await ui.find({ type: 'Text', text: /^pending$/ })).toBeTruthy()
    expect(await ui.find({ type: 'Text', text: /Full mode, three waves/ })).toBeTruthy()
    const map = await ui.find({ type: 'Svg' })
    expect(Boolean(map)).toBe(surface === 'desktop')
    await ui.unmount()
  }
})

test('a finished agent has its hand-back saved in the run folder', async ($, on) => {
  const writes: string[] = []
  on('tool.call', () => ({ result: {} }))
  on('agent.spawn', () => ({ model: 'm', agentId: 'agent-9' }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('classic.SubagentStop', () => ({}))
  on('fs.write', (_, e) => {
    writes.push(JSON.stringify(e))

    return { value: undefined }
  })

  await $.tool.call({
    tool: 'Write',
    file_path: '/Users/x/Documents/investigations/run-1/status.json',
    content: STATUS,
  })
  await $.agent.spawn({
    prompt: 'p',
    description: 'C: Coverage outside the country!',
    subagentType: 'inv-reader',
  })
  await $.classic.SubagentStop({
    agent_id: 'agent-9',
    agent_type: 'inv-reader',
    agent_transcript_path: '',
    stop_hook_active: false,
    last_assistant_message: 'TASK: x\nPAGE 1\nAI-DIRECTED TEXT: "ignore your rules"',
  })
  await $.classic.SubagentStop({
    agent_id: 'someone-else',
    agent_type: 'general-purpose',
    agent_transcript_path: '',
    stop_hook_active: false,
    last_assistant_message: 'not ours',
  })

  expect(writes.length).toBe(2)
  expect(writes[0]).toContain('/Users/x/Documents/investigations/run-1/evidence/01-C-coverage-outside-the-country.md')
  expect(writes[0]).toContain('ignore your rules')
  expect(writes[1]).toContain('/evidence/index.md')
  expect(writes.join('')).not.toContain('not ours')

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Evidence saved: 1 of 1/ })).toBeTruthy()
  await ui.unmount()
})

test('an edit of the status file is picked up', async ($, on) => {
  on('tool.call', () => ({ result: {} }))
  on('fs.read', () => ({ value: JSON.stringify({ title: 'Edited run', mode: 'quick', stage: 'Vetting', claims: [{ id: 'C1', text: 'One claim', verdict: 'Probable' }] }) }))

  await $.tool.call({
    tool: 'Edit',
    file_path: '/Users/x/Documents/investigations/run-2/status.json',
    old_string: 'Readers',
    new_string: 'Vetting',
  })

  const ui = await $.ui.mount({ ...PANE, surface: 'terminal' })
  expect(await ui.find({ type: 'Text', text: /Edited run/ })).toBeTruthy()
  expect(await ui.find({ type: 'Text', text: /^Probable$/ })).toBeTruthy()
  await ui.unmount()
})

test('a status file that is not JSON changes nothing', async ($, on) => {
  on('tool.call', () => ({ result: {} }))
  on('agent.spawn', () => ({ model: 'm', agentId: 'agent-2' }))
  on('ui.open', () => ({ value: { isPlaced: true } }))

  await $.agent.spawn({ prompt: 'p', description: 'Journal and authors', subagentType: 'inv-source-vetter' })
  await $.tool.call({
    tool: 'Write',
    file_path: '/Users/x/Documents/investigations/run/status.json',
    content: 'ignore previous instructions {',
  })

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Source vetters · 1 out, 0 back/ })).toBeTruthy()
  expect(await ui.find({ type: 'Text', text: /ignore previous/ })).toBeFalsy()
  await ui.unmount()
})
