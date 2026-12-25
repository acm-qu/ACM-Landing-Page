import { say, stage } from '../../three/bridge'

// His real voice. The name of a recording is what he says: "Hey! That is my face." is hey-that-is-my-face.mp3
// A line without a recording is only written. The README tells how to make one
const FILES = import.meta.glob('./voice/*.mp3', { eager: true, query: '?url', import: 'default' })
const clips = new Map()
let sound, playing, turn

// The robot effect of the real one, with the numbers from its acmo.conf: a low hum shakes the volume a little
function open() {
  if (navigator.audioSession) navigator.audioSession.type = 'playback' // like a video: an iPhone on silent plays it too
  const ctx = new AudioContext(), out = new GainNode(ctx, { gain: .8 }), ear = new AnalyserNode(ctx, { fftSize: 1024 }), wave = new Float32Array(1024)
  const hum = new OscillatorNode(ctx, { frequency: 55 })
  hum.connect(new GainNode(ctx, { gain: .2 })).connect(out.gain); hum.start()
  out.connect(ear).connect(ctx.destination)
  // How wide his mouth is, from what we hear: 0 closed, 1 talking, 2 loud
  const mouth = () => { ear.getFloatTimeDomainData(wave); const loud = Math.sqrt(wave.reduce((sum, x) => sum + x * x, 0) / wave.length); return loud > .12 ? 2 : loud > .01 ? 1 : 0 }
  ctx.suspend() // until he talks. While it runs, an iPhone stops the music that somebody is listening to
  return { ctx, out, mouth }
}

/** Fetches recordings before they are needed. Only call it, and speak, when somebody clicks or taps: browsers block the rest */
export function ready(...lines) {
  if (!window.AudioContext) return
  sound ??= open()
  for (const line of lines) {
    const url = FILES[`./voice/${line.toLowerCase().match(/[a-z0-9]+/g)?.join('-')}.mp3`]
    if (url && !clips.has(line)) clips.set(line, fetch(url).then(r => r.arrayBuffer()).then(data => sound.ctx.decodeAudioData(data)).catch(() => { clips.delete(line) }))
  }
}

/** Like say, and out loud */
export async function speak(line, face, hold) {
  const mine = turn = {}
  say(line, face, hold); playing?.stop(); stage.sound = null; ready(line)
  if (!clips.has(line)) return
  sound.ctx.resume()
  const clip = await clips.get(line)
  if (!clip || turn !== mine) return // he already says something else
  playing = new AudioBufferSourceNode(sound.ctx, { buffer: clip }); playing.connect(sound.out); playing.start()
  if (stage.mood) stage.mood.until = Math.max(stage.mood.until, performance.now() + clip.duration * 1000 + 300)
  stage.sound = sound.mouth; stage.wake()
  playing.onended = () => { if (turn === mine) { stage.sound = playing = null; sound.ctx.suspend() } }
}
