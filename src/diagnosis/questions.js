/**
 * DAY SIGNAL の質問メタデータ。
 * 文言はロケール辞書に置き、ここでは軸と採点方向だけを定義する。
 * 回答値は -2（左）〜 +2（右）。direction を掛けた値が軸の正方向になる。
 */

export const SURFACE_QUESTIONS = Object.freeze([
  { id: 'initiation-1', vectorId: 'initiation', direction: -1 },
  { id: 'initiation-2', vectorId: 'initiation', direction: 1 },
  { id: 'initiation-3', vectorId: 'initiation', direction: 1 },
  { id: 'initiation-4', vectorId: 'initiation', direction: -1 },
  { id: 'resonance-1', vectorId: 'resonance', direction: -1 },
  { id: 'resonance-2', vectorId: 'resonance', direction: 1 },
  { id: 'resonance-3', vectorId: 'resonance', direction: -1 },
  { id: 'resonance-4', vectorId: 'resonance', direction: 1 },
  { id: 'sensemaking-1', vectorId: 'sensemaking', direction: 1 },
  { id: 'sensemaking-2', vectorId: 'sensemaking', direction: -1 },
  { id: 'sensemaking-3', vectorId: 'sensemaking', direction: 1 },
  { id: 'sensemaking-4', vectorId: 'sensemaking', direction: -1 },
  { id: 'motion-1', vectorId: 'motion', direction: 1 },
  { id: 'motion-2', vectorId: 'motion', direction: -1 },
  { id: 'motion-3', vectorId: 'motion', direction: 1 },
  { id: 'motion-4', vectorId: 'motion', direction: -1 }
]);

export const SURFACE_QUESTION_BY_ID = Object.freeze(
  Object.fromEntries(SURFACE_QUESTIONS.map(question => [question.id, question]))
);
