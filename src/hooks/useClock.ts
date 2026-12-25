import { useState, useEffect } from 'react';

interface ClockState {
  time: string;
  date: string;
  dayName: string;
  day: number;
  month: string;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildClockState(now: Date): ClockState {
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const time = `${hours}:${minutes}`;

  const dayName = DAYS[now.getDay()];
  const day = now.getDate();
  const month = MONTHS[now.getMonth()];
  const date = `${dayName} ${day} ${month}`;

  return { time, date, dayName, day, month };
}

export function useClock(): ClockState {
  const [state, setState] = useState<ClockState>(() => buildClockState(new Date()));

  useEffect(() => {
    // Align tick to the next whole minute
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      setState(buildClockState(new Date()));

      // Then tick every minute
      interval = setInterval(() => {
        setState(buildClockState(new Date()));
      }, 60_000);


    }, msUntilNextMinute);

    return () => { clearTimeout(timeout); clearInterval(interval); };
  }, []);

  return state;
}
