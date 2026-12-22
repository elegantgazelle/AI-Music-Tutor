const NAMES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "E#",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B"
];

export const freqToMidi = (f) => 69 + 12 * Math.log2(f / 440);
export const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

export function noteFromFreq(f) {
  const exact = freqToMidi(f);
  const midi = Math.round(exact);
  return {
    midi,
    name: NAMES[((midi % 12) + 12) % 12],
    octave: Math.floor(midi / 12) - 1,
    cents: Math.round((exact - midi) * 100) // -50..+50
  };
}
export const noteLabel = (n) => `${n.name}${n.octave}`;

if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js'));
}

let prompEvent;
addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); promptEvent = e;
  document.getElementById('install-btn').hidden = false;
});
document.getElementById('install-btn').onclick = async () => {
  promptEvent?.prompt();
  await promptEvent?.userChoice;
  document.getElementById('install-btn').hidden = true;
};