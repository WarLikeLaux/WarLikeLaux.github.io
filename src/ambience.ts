function forest(context: AudioContext) {
  const volume = context.createGain()
  volume.gain.value = 0
  volume.connect(context.destination)

  const noise = context.createBuffer(1, context.sampleRate * 6, context.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const breeze = context.createBufferSource()
  breeze.buffer = noise
  breeze.loop = true
  const wind = context.createBiquadFilter()
  wind.type = 'lowpass'
  wind.frequency.value = 630
  const lfo = context.createOscillator()
  lfo.frequency.value = 0.091
  const depth = context.createGain()
  depth.gain.value = 240
  lfo.connect(depth).connect(wind.frequency)
  breeze.connect(wind).connect(volume)
  breeze.start()
  lfo.start()

  function chirp(start: number, pitch: number, length: number) {
    const voice = context.createOscillator()
    const envelope = context.createGain()
    voice.frequency.setValueAtTime(pitch, start)
    voice.frequency.exponentialRampToValueAtTime(pitch * 1.28, start + length * .35)
    voice.frequency.exponentialRampToValueAtTime(pitch * .93, start + length)
    envelope.gain.setValueAtTime(0, start)
    envelope.gain.linearRampToValueAtTime(.034, start + length * .2)
    envelope.gain.exponentialRampToValueAtTime(.0001, start + length)
    voice.connect(envelope).connect(volume)
    voice.start(start)
    voice.stop(start + length)
  }

  let timer: number
  function birds() {
    const start = context.currentTime + .45
    const pitch = 1550 + Math.random() * 900
    chirp(start, pitch, .23)
    chirp(start + .27, pitch * .86, .32)
    if (Math.random() < .6) chirp(start + .65, pitch * 1.08, .16)
    timer = window.setTimeout(birds, 3900 + Math.random() * 6000)
  }
  birds()
  volume.gain.linearRampToValueAtTime(.17, context.currentTime + .75)
  return () => {
    window.clearTimeout(timer)
    volume.gain.cancelScheduledValues(context.currentTime)
    volume.gain.setTargetAtTime(0, context.currentTime, .04)
    window.setTimeout(() => void context.close(), 250)
  }
}

export function startAmbience() {
  const context = new AudioContext()
  void context.resume()
  return forest(context)
}
