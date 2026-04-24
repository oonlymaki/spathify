export function computeCareerMatches(user, careers) {

  const scored = careers.map(job => {

    const weights =
      typeof job.skills === "string"
        ? JSON.parse(job.skills)
        : job.skills;

    let z = 0;
    let wSum = 0;

    for (let skill in weights) {
      const x = user[skill] || 0;
      const w = weights[skill];

      z += x * w;
      wSum += w;
    }

    const score = wSum ? z / wSum : 0;

    return {
      ...job,
      score
    };
  });

  // 🔥 SOFTMAX (makes total = 100%)
  const expScores = scored.map(j => Math.exp(j.score));
  const sumExp = expScores.reduce((a, b) => a + b, 0);

  const final = scored.map((job, i) => ({
    ...job,
    percent: (expScores[i] / sumExp) * 100
  }));

  return final.sort((a, b) => b.percent - a.percent);
}