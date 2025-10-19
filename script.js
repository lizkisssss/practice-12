const output = document.querySelector(".js-clockface")
const btnStart = document.querySelector('[data-action="start"]');
const btnStop = document.querySelector('[data-action="stop"]');
const btnReset = document.querySelector('[data-action="reset"]');
let accTime = 0;
let startTimerTime = 0;
let timerId = null;
let timerIsActive = false;

btnStart.addEventListener('click', onClickStartTimer);
btnReset.addEventListener('click', onClickResetTimer);
btnStop.addEventListener('click', onClickStopTimer)


function onClickStopTimer() {
    if (!timerIsActive) {
        return
    }
  clearInterval(timerId);
  timerIsActive = false;
  accTime = Date.now() - startTimerTime + accTime;
}


function onClickResetTimer() {
  startTimerTime = 0;
  accTime = 0;
  clearInterval(timerId)
  output.textContent = `00:00:00`;
  timerIsActive = false;
}

function onClickStartTimer() {
  if (timerIsActive) {
    return
  }
  startTimerTime = Date.now();
  timerId = setInterval(() => {
    let currentTime = Date.now();
    let currentDelta = currentTime - startTimerTime + accTime;
    console.log(currentDelta)
    const {hours, mins, secs} = getTimeComponents(currentDelta)
    output.textContent = `${hours}:${mins}:${secs}`;
  }, 1000);
  timerIsActive = true
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function getTimeComponents(time) {
    const hours = pad(
      Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    );
    const mins = pad(Math.floor((time % (1000 * 60 * 60)) / (1000 * 60)));
  const secs = pad(Math.floor((time % (1000 * 60)) / 1000));

    return { hours, mins, secs };
}