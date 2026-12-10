export function attachAudio(button, settings) {
  if (!settings.src) return;

  const audio = new Audio();
  audio.preload = 'none';
  audio.loop = true;
  let enabled = false;
  let revision = 0;
  let pauseTimer;
  let audioContext;
  let gain;

  button.hidden = false;
  button.addEventListener('click', async () => {
    const request = ++revision;
    enabled = !enabled;
    clearTimeout(pauseTimer);
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? 'Sound on' : 'Sound off';

    try {
      if (enabled && !audioContext) {
        audioContext = new AudioContext();
        gain = audioContext.createGain();
        gain.gain.value = 0;
        audioContext.createMediaElementSource(audio).connect(gain).connect(audioContext.destination);
        audio.src = settings.src;
      }
      const now = audioContext.currentTime;
      const duration = settings.fadeMs / 1000;
      gain.gain.cancelAndHoldAtTime(now);
      gain.gain.linearRampToValueAtTime(enabled ? settings.volume : 0, now + duration);
      if (enabled) {
        await Promise.all([audioContext.resume(), audio.play()]);
      } else {
        pauseTimer = setTimeout(() => audio.pause(), settings.fadeMs);
      }
    } catch {
      if (request !== revision) return;
      audio.pause();
      enabled = false;
      button.setAttribute('aria-pressed', 'false');
      button.textContent = 'Sound off';
    }
  });
}
