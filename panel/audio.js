// Terminal Protocol - Zero-Dependency Web Audio Procedural Cyber Sound Synthesizer
export class CyberAudio {
    ctx = null;
    muted;
    constructor(muted = false) {
        this.muted = muted;
    }
    isMuted() {
        return this.muted;
    }
    setMuted(muted) {
        this.muted = muted;
    }
    unlock() {
        if (this.muted)
            return;
        if (typeof window === 'undefined')
            return;
        const Ctor = window.AudioContext ||
            window.webkitAudioContext;
        if (!Ctor)
            return;
        if (!this.ctx) {
            try {
                this.ctx = new Ctor();
            }
            catch {
                this.ctx = null;
                return;
            }
        }
        if (this.ctx.state === 'suspended') {
            void this.ctx.resume().catch(() => { });
        }
    }
    tone(freqStart, freqEnd, duration, type, gainPeak, delay = 0) {
        if (this.muted || !this.ctx)
            return;
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
        if (freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
        }
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }
    play(cue) {
        if (this.muted)
            return;
        this.unlock();
        if (!this.ctx)
            return;
        switch (cue) {
            case 'click':
                this.tone(760, 520, 0.04, 'square', 0.04);
                break;
            case 'hit':
                this.tone(240, 88, 0.11, 'sawtooth', 0.09);
                this.tone(480, 220, 0.07, 'triangle', 0.05, 0.02);
                break;
            case 'crit':
                this.tone(520, 1040, 0.09, 'sawtooth', 0.08);
                this.tone(780, 1560, 0.12, 'triangle', 0.07, 0.05);
                break;
            case 'block':
                this.tone(360, 620, 0.08, 'triangle', 0.08);
                this.tone(880, 740, 0.09, 'sine', 0.05, 0.04);
                break;
            case 'heal':
                this.tone(440, 660, 0.12, 'sine', 0.07);
                this.tone(660, 880, 0.14, 'sine', 0.06, 0.08);
                break;
            case 'equip':
                this.tone(320, 480, 0.06, 'square', 0.05);
                this.tone(640, 960, 0.08, 'triangle', 0.06, 0.05);
                break;
            case 'cache':
                this.tone(523, 659, 0.09, 'triangle', 0.07);
                this.tone(659, 784, 0.1, 'triangle', 0.07, 0.07);
                this.tone(784, 1046, 0.14, 'sine', 0.06, 0.14);
                break;
            case 'event':
                this.tone(420, 260, 0.12, 'sawtooth', 0.06);
                this.tone(300, 540, 0.11, 'square', 0.05, 0.08);
                break;
            case 'rewrite':
                this.tone(620, 280, 0.06, 'square', 0.05);
                this.tone(320, 780, 0.09, 'square', 0.05, 0.05);
                break;
            case 'advance':
                this.tone(392, 523, 0.08, 'triangle', 0.06);
                this.tone(523, 784, 0.11, 'sine', 0.06, 0.06);
                break;
            case 'relic':
                this.tone(440, 554, 0.1, 'triangle', 0.07);
                this.tone(554, 659, 0.1, 'triangle', 0.07, 0.07);
                this.tone(659, 880, 0.16, 'sine', 0.08, 0.14);
                break;
            case 'boss_alert':
                this.tone(180, 140, 0.18, 'sawtooth', 0.09);
                this.tone(180, 130, 0.22, 'sawtooth', 0.09, 0.22);
                break;
            case 'boss_defeat':
                this.tone(261, 523, 0.14, 'sawtooth', 0.08);
                this.tone(392, 784, 0.16, 'triangle', 0.08, 0.1);
                this.tone(523, 1046, 0.24, 'sine', 0.08, 0.2);
                break;
            case 'victory':
                this.tone(523, 523, 0.12, 'triangle', 0.08);
                this.tone(659, 659, 0.12, 'triangle', 0.08, 0.1);
                this.tone(784, 784, 0.14, 'triangle', 0.08, 0.2);
                this.tone(1046, 1046, 0.3, 'sine', 0.09, 0.32);
                break;
            case 'gameover':
                this.tone(320, 220, 0.16, 'sawtooth', 0.08);
                this.tone(220, 140, 0.18, 'sawtooth', 0.08, 0.14);
                this.tone(140, 75, 0.28, 'triangle', 0.07, 0.3);
                break;
        }
    }
}
