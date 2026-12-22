export class Metronome {
  constructor(ctx, bpm = 80) { this.ctx = ctx; this.bpm = bpm; this.beat = 0; this.beats = []; }
  start() {
    this.next = this.ctx.currentTime + 0.15;
    this.timer = setInterval(() => {
      while (this.next < this.ctx.currentTime + 0.2) {
        this.click(this.next, this.beat % 4 === 0);
        this.beats.push(this.next);
        this.next += 60 / this.bpm;
        this.beat++;
      }
    }, 25);
  }
  click(t, accent) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.value = accent ? 1600 : 1000;
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + 0.06);
  }
  stop() { clearInterval(this.timer); }
}