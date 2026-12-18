import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Clear Slate: dim slate surfaces with sharp, high-contrast text.
// Dark look only: the app shows it whether it is set to light or dark mode.
const { theme, problems } = makeColors({
  label: 'Clear Slate',
  only: 'dark',
  roles: { accent: '#2f74b5', danger: '#c9473d', success: '#2f8048', warning: '#c08a1e', pro: '#8a63c2' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#131518', // slate charcoal, not pitch black
        'surface-1': '#191b1f',
        'surface-2': '#1e2125',
        'surface-3': '#1e2125',
        'text-primary': '#f2e8d5', // warm cream, low glare
        'text-secondary': '#ddd2be',
        'text-muted': '#c7bca8',
      },
    },
  },
  contrast: 'more',
})

const COLORS: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }

const LOOK: ThemeSetArgs = {
  ...COLORS,
  style: {
    // Plain sans, a little larger and heavier, with roomy lines.
    Text: { fontFamily: ['sans'], fontSize: 18, fontWeight: 'semibold', lineHeight: 28, letterSpacing: 0.2 },
    Heading: { fontFamily: ['sans'], fontWeight: 'bold' },
    UserMessage: { backgroundColor: 'surface-2', color: 'text-primary', borderColor: 'text-muted', borderWidth: 1, radius: 10, paddingX: 14, paddingY: 10 },
    ToolUse: { fontFamily: ['mono'] },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // Older builds refuse `style`: keep the colors anyway.
      $.ui.log(String(error))
      set = await $.theme.set(COLORS)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
