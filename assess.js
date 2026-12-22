export function scoreTask(notes, targets, beats) {
  const hit = notes.filter((n, i) => targets[i] === n.midi).length;
  const noteAcc = targets.length ? hit / targets.length : 0;

  const intonation = 100 - Math.min(100,
    avg(notes.map(n => Math.abs(n.cents))) * 2);        // 50¢ off → 0

  const timingErrs = notes.map(n =>
    Math.min(...beats.map(b => Math.abs(n.start - b))) * 1000);
  const timing = 100 - Math.min(100, avg(timingErrs) / 2); // 200ms off → 0

  const stability = 100 - Math.min(100, avg(notes.map(n => n.jitter)) * 3);

  return { noteAcc: noteAcc * 100, intonation, timing, stability };
}
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;

export function levelFrom(total) {
  if (total < 40) return 'Beginner';
  if (total < 65) return 'Amateur';
  if (total < 85) return 'Pro';
  return 'Godmaster';
}