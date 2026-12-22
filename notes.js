export class NoteTracker {
	constructor(onNote) { this.onNote = onNote; this.cur = null; this.miss =0;}

	push(frame) {
		const p = frame.pitch;
		if (!p) { if (++this.miss > 3) this.flush(frame.time); return;}
		this.miss = 0;
		const { midi, cents } = p.note;

		if (this.cur && this.cur.midi === midi) {
			this.cur.end = frame.time;
			this.cur.cents.push(cents);
			this.cur.frames++;
		} else{
			this.flush(frame.time);
			this.cur = {midi, start: frame.time, end: frame.time, cents: [cents], frames: 1};
		}
	}

	flush(now) {
		const c = this.cur; this.cur = null;
		if (!c) return;
		const dur = (c.end - c.start) * 1000;
		if (dur < 70 || c.frames < 2) return; // reject glitches
		const avg = c.cents.reduce((a, b) => a + b, 0) / c.cents.length;
		const jitter = Math.sqrt(c.cent.reduce((s, x) => s+ (x - avg) ** 2, 0) /c.cents.length);
		this.onNote({ midi: c.midi, start: c.start, duration: dur, cents: avg, jitter});
	}
}