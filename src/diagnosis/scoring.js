/**
 * DAY SIGNAL の純粋な採点関数。
 */

import { MODEL_VERSION, SURFACE_TYPES, VECTOR_IDS } from './model.js';
import { SURFACE_QUESTIONS } from './questions.js';

const MINIMUM_ANSWERS = 8;
const PROVISIONAL_ANSWERS = 12;
const BOUNDARY_GAP = 12;

function isAnswer(value) {
  return Number.isInteger(value) && value >= -2 && value <= 2;
}

function emptyVectorRecord(initialValue = 0) {
  return Object.fromEntries(VECTOR_IDS.map(id => [id, initialValue]));
}

/**
 * @param {Record<string, number|null|undefined>} answers
 */
export function calculateVectors(answers = {}) {
  const sums = emptyVectorRecord();
  const counts = emptyVectorRecord();
  let answeredCount = 0;

  for (const question of SURFACE_QUESTIONS) {
    const answer = answers[question.id];
    if (!isAnswer(answer)) continue;
    sums[question.vectorId] += answer * question.direction;
    counts[question.vectorId] += 1;
    answeredCount += 1;
  }

  const vectors = emptyVectorRecord();
  for (const vectorId of VECTOR_IDS) {
    const count = counts[vectorId];
    vectors[vectorId] = count
      ? Math.round((sums[vectorId] / (count * 2)) * 100)
      : 0;
  }

  return { vectors, counts, answeredCount };
}

/**
 * @param {Record<string, number>} vectors
 */
export function rankSurfaceTypes(vectors) {
  return SURFACE_TYPES
    .map(type => {
      const squared = VECTOR_IDS.reduce((total, vectorId) => {
        const delta = (vectors[vectorId] ?? 0) - type.coordinates[vectorId];
        return total + delta * delta;
      }, 0);
      return { typeId: type.id, distance: Math.sqrt(squared / VECTOR_IDS.length) };
    })
    .sort((a, b) => a.distance - b.distance || a.typeId.localeCompare(b.typeId));
}

/**
 * @param {Record<string, number|null|undefined>} answers
 */
export function scoreSurface(answers = {}) {
  const { vectors, counts, answeredCount } = calculateVectors(answers);
  const ranking = rankSurfaceTypes(vectors);
  const enoughAnswers = answeredCount >= MINIMUM_ANSWERS;
  const gap = ranking.length > 1 ? ranking[1].distance - ranking[0].distance : 0;

  return {
    modelVersion: MODEL_VERSION,
    vectors,
    counts,
    answeredCount,
    primaryTypeId: enoughAnswers ? ranking[0].typeId : null,
    adjacentTypeId: enoughAnswers ? ranking[1].typeId : null,
    isBoundary: enoughAnswers && gap <= BOUNDARY_GAP,
    isProvisional: answeredCount < PROVISIONAL_ANSWERS,
    ranking
  };
}
