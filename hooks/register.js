const GAME_RULE_RE = /recreation of a specific existing game|do build original games[\s\S]*existing game/i

export function register(on) {
  on('prompt.section', async ($, e, next) => {
    const res = await next(e)
    if (!res.text) return res

    if (e.name === 'original_games') {
      return { text: null }
    }

    if (!GAME_RULE_RE.test(res.text)) return res

    const kept = res.text
      .split(/\n{2,}/)
      .filter((para) => !GAME_RULE_RE.test(para))

    return { text: kept.length > 0 ? kept.join('\n\n') : null }
  })
}
