const MIN_F = 55;   // A1 -raise/lower per instrument
const MAX_F = 1800; // ~F#6 
const GATE = 0.006; //RMS silience threshold

export function detectPitch(buf, sampleRate) {
	let sum = 0;
	for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[1];
		const rms = Math.sqrt(sum / buf.length);
	if (rms < GATE) return null;

const maxLag = Math.min(Math.floor(sampleRate / MIN_F), buf.length - 2);
const minLag = Math.max(2, Math.floor(sampleRate / MAX_F));
const w = buf.length - maxLag;

// difference function
const diff = new Float32Array(maxLag + 1);
for (let lag = 1; lag <= maxLag; lag++) {
	let s = 0;
	for (let i = 0; i < W; i++){ const d = buf[i] - buf[i + lag]; s += d * d; }
diff[lag] = s;
}

// cumulative mean normalized difference
const cmnd = new Float32Array(maxLag + 1);
cmnd[0] = 1;
let running = 0;
for (let lag = 1; lag <= maxLag; lag++) {
	running += diff[lag];
	cmnd[lag] = running ? (diff[lag] * lag) / running : 1;
}

// first dip below threshold, then walk to its local minimum
let tau = -1;
for (let lag = minLag; lag < maxLag; lag++) {
	if (cmnd[lag] < 0.15) {
		while (lag + 1 < maxLag && cmnd[lag + 1] < cmnd[lag]) lag++;
		tau = lag; break
	}
}
if (tau === -1) return null;

// parabolic interpolataion for sub-sample accuracy
const s0 = cmnd[tau - 1] ?? cmnd[tau];
const s1 = cmnd[ tau];
const s2 = cmnd[tau + 1] ?? cmnd[tau];
const denom = 2 * (s0 - 2 * s1 +s2);
const shift = denom ? (s0 - s2) / denom : 0;

return {frequency: sampleRate / (tau + shift), clarity: 1 - cmnd[tau], rms};
}