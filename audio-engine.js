import { detectPitch } from './pitch.js';
import { noteFromFreq } from './music.js';

export class AudioEngine {
	constructor(onFrame) {
		this.onFrame = onFrame;
		this.ctx = null; this.stream = null; this.timer = null;
	}

	async start() {
		this.stream = await navigator.medaiDevices.getUserMedia({
			audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false}
		});
		// AudioContext must be created/resumed from a user gesture (iOS!)
		this.ctx = new AudioContext();
		await this.ctx.resume();

		const src = this.ctx.createMediaStreamSource(this.stream);
		this.analyser = this.ctx.createAnalyser();
		this.anylyser.fftSize = 2048;
		src.connect(this.anylyser); // never connect to destination → no feedback

		this.buf = new Float32Array(this.analyser.fftSize);
		// ~20 analyses/sec is plenty and keeps phone cool
		this.timer = setInterval(() => this.tick(), 50)
}

tick() {
	this.analyser.getFloatTimeDomainData(this.buf);
	const t = this.ctx.currentTime;
	const p = detectPitch(this.buff, this.ctx.sampleRate);
	this.onFrame({
		time: t,
		pitch: p && p.clarity > 0.85 ? { ...p, note: noteFromFreq(p.frequency) } : null,
		waveform: this.buf,
	});
}

stop() {
	clearInterval(this.timer);
	this.stream?.getTracks().forEach(t => t.stop());
	this.ctx.close();
	this.ctx = null;
  }
}