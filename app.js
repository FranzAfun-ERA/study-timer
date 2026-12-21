// Study Timer: 25 minutes of focus, then a 5 minute break.

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

let secondsLeft = FOCUS_SECONDS;
let isFocus = true;
let sessions = 0;
let timerId = null;

const timeEl = document.getElementById('time');
const modeEl = document.getElementById('mode');
const sessionsEl = document.getElementById('sessions');

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function render() {
  timeEl.textContent = formatTime(secondsLeft);
  modeEl.textContent = isFocus ? 'Focus' : 'Break';
  sessionsEl.textContent = sessions;
}

function tick() {
  secondsLeft = secondsLeft - 1;

  if (secondsLeft <= 0) {
    if (isFocus) {
      sessions = sessions + 1;
    }
    isFocus = !isFocus;
    secondsLeft = isFocus ? FOCUS_SECONDS : BREAK_SECONDS;
  }

  render();
}

function start() {
  timerId = setInterval(tick, 1000);
}

function pause() {
  clearInterval(timerId);
  timerId = null;
}

document.getElementById('start').addEventListener('click', start);
document.getElementById('pause').addEventListener('click', pause);

render();
