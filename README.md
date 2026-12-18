# Clear Slate

A calm, low-glare dark theme for the Claude desktop and mobile apps, built for easy reading. Clear Slate pairs a deep charcoal background (`#131518`) with warm cream text (`#F2E8D5`) at about 15:1 contrast, and sets message text in a plain sans-serif at 18pt semibold with roomy line spacing. Your own messages sit in softly rounded, outlined boxes. The dark look applies whether the app is set to light or dark mode.

Themes draw in the Claude desktop and mobile apps' Code sessions. The terminal and editor integrations keep their usual look.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install clear-slate --marketplace kurtwp/clear-slate
```

Answer `y` to add the marketplace, then press Enter to pick the user scope.

From a shell:

```
claude plugin install clear-slate --marketplace kurtwp/clear-slate
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `kurtwp/clear-slate`, then Add plugin.

## Customize

The colors and type live in `hooks/register.ts`. Change the anchors passed to `makeColors` or the `style` block, then reload.

## License

MIT
