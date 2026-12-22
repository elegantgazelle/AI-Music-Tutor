export function diagnose(scores, notes) {
  const issues = [];
  if (scores.intonation < 70) {
    const sharp = avg(notes.map(n => n.cents)) > 0;
    issues.push({
      tag: 'intonation',
      text: `You're averaging ${Math.round(Math.abs(avg(notes.map(n => n.cents))))} cents ${sharp ? 'sharp' : 'flat'}.`,
      fix: 'Long tones with a drone. Slow down and let each note settle before moving on.'
    });
  }
  if (scores.timing < 70) issues.push({
    tag: 'timing',
    text: 'Your entrances drift off the click.',
    fix: 'Metronome at 60 BPM, subdivide out loud, then replay the passage.'
  });
  // stability, noteAcc, range...
  return issues.sort((a, b) => a.priority - b.priority);
}