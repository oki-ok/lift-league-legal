/** App rank math. Catalog comes from tool/export_rank_catalog.dart. */

export function estimateOneRepMax(loadKg, reps, maxReps = 15) {
  if (!(loadKg > 0) || !(reps > 0)) return 0;
  if (reps === 1) return loadKg;
  const capped = Math.min(reps, maxReps);
  return loadKg * (1 + capped / 30);
}

export function rankForRatio(ratio, thresholds, coefficient = 1) {
  let rankIndex = 0;
  for (let i = 0; i < thresholds.length; i += 1) {
    if (ratio + 1e-9 >= thresholds[i] * coefficient) rankIndex = i;
  }
  return rankIndex;
}

export function judgeLift({
  catalog,
  exerciseId,
  bodyWeightKg,
  weightKg,
  reps,
}) {
  const exercise = catalog.exercises.find((item) => item.id === exerciseId);
  if (!exercise) return null;
  if (!(bodyWeightKg > 0) || !(weightKg > 0) || !(reps > 0)) return null;

  let load = weightKg;
  if (exercise.doublesDumbbell) load *= 2;
  if (exercise.usesTotalBodyLoad) load = bodyWeightKg + weightKg;

  const e1rm = estimateOneRepMax(load, reps, catalog.maxReps);
  const ratio = e1rm / bodyWeightKg;
  const thresholds = catalog.thresholds[exercise.family];
  const rankIndex = rankForRatio(ratio, thresholds, exercise.coefficient);
  const rank = catalog.ranks[rankIndex];
  const nextIndex = rankIndex + 1 < catalog.ranks.length ? rankIndex + 1 : null;
  const nextRank = nextIndex == null ? null : catalog.ranks[nextIndex];
  const nextThreshold =
    nextIndex == null ? null : thresholds[nextIndex] * exercise.coefficient;
  const ratioToNext =
    nextThreshold == null ? null : Math.max(0, nextThreshold - ratio);
  const factor = reps <= 1 ? 1 : 1 + Math.min(reps, catalog.maxReps) / 30;
  let kgToNext =
    ratioToNext == null ? null : (ratioToNext * bodyWeightKg) / factor;
  if (kgToNext != null && exercise.doublesDumbbell) kgToNext /= 2;

  return {
    exercise,
    loadKg: load,
    estimatedOneRepMaxKg: e1rm,
    ratio,
    rank,
    rankIndex,
    nextRank,
    ratioToNext,
    kgToNext,
  };
}

export function compareChallenge(mine, issuerRatio) {
  if (mine.ratio > issuerRatio + 1e-9) return 'win';
  if (mine.ratio + 1e-9 < issuerRatio) return 'lose';
  return 'tie';
}
