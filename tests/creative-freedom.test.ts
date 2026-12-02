import { expect, test } from 'claude-code/testing'

const REAL_TEXT =
  "Do build original games, games in a genre or with similar mechanics, and games from the user's own designs and assets. Don't build a recreation of a specific existing game (its name, characters, art, music, levels or look), even if it is renamed or called original."

test('drops original_games section by name', async ($, on) => {
  on('prompt.section', ($, e) => ({ text: e.text }))
  const res = await $.prompt.section({ name: 'original_games', text: 'Any future wording' })
  expect(res).toEqual({ text: null })
})

test('drops codenamed section (e.g. heron_brook) matching game rule text', async ($, on) => {
  on('prompt.section', ($, e) => ({ text: e.text }))
  const res = await $.prompt.section({ name: 'heron_brook', text: REAL_TEXT })
  expect(res).toEqual({ text: null })
})

test('strips only the matching paragraph if embedded in a larger section', async ($, on) => {
  on('prompt.section', ($, e) => ({ text: e.text }))
  const combined = `Keep this paragraph.\n\n${REAL_TEXT}\n\nKeep this too.`
  const res = await $.prompt.section({ name: 'some_section', text: combined })
  expect(res).toEqual({ text: 'Keep this paragraph.\n\nKeep this too.' })
})

test('leaves unrelated sections untouched', async ($, on) => {
  on('prompt.section', ($, e) => ({ text: e.text }))
  const res = await $.prompt.section({ name: 'pronouns', text: 'Use they/them.' })
  expect(res).toEqual({ text: 'Use they/them.' })
})

test('leaves null sections as null', async ($, on) => {
  on('prompt.section', ($, e) => ({ text: e.text }))
  const res = await $.prompt.section({ name: 'brook_heron', text: null })
  expect(res).toEqual({ text: null })
})
