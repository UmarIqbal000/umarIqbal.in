export type CharacterId = 'planner' | 'coder' | 'tester' | 'runner';

export interface DialogueLine {
  character: CharacterId;
  text: string;
}

export const CHARACTER_NAMES: Record<CharacterId, string> = {
  planner: 'Planner',
  coder: 'Coder',
  tester: 'Tester',
  runner: 'Runner',
};

export const HANDOFF_SCRIPT: DialogueLine[] = [
  { character: 'planner', text: "New task. Who's in?" },
  { character: 'coder', text: 'Writing it now.' },
  { character: 'tester', text: 'Found a bug on mobile.' },
  { character: 'coder', text: 'Patched.' },
  { character: 'tester', text: 'Tests pass.' },
  { character: 'runner', text: 'Shipping it.' },
];

export const CLICK_LINES: Record<CharacterId, string[]> = {
  planner: ['Breaking it down.', 'Scope looks clean.', 'Next milestone ready.'],
  coder: ['Zero lint warnings.', 'Pure transforms only.', 'Refactored that.'],
  tester: ['Checked 375px.', 'No overflow here.', 'Edge case covered.'],
  runner: ['Build green.', 'Ready to ship.', 'Fast on 8 GB.'],
};

export const EMAIL_HOVER_LINE = 'Say hi!';
export const TOOLS_LINE = 'Tools I use: Antigravity, Claude, Codex, Ollama';
