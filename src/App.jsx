import { ScheduleXCalendar, useCalendarApp } from '@schedule-x/react';
import {
  createViewDay,
  createViewWeek,
  createViewMonthGrid,
} from '@schedule-x/calendar';
import '@schedule-x/theme-default/dist/calendar.css';
import { Temporal } from 'temporal-polyfill';

import './App.css';

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const todayPlain = Temporal.Now.plainDateISO();
const dayStart = todayPlain.toZonedDateTime({ timeZone, plainTime: '09:00' });

const MOCK_EVENTS = Array.from({ length: 10 }, (_, i) => {
  const start = dayStart.add({ hours: i });
  return {
    id: `mock-${i + 1}`,
    title: `Mock event ${i + 1}`,
    start,
    end: start.add({ hours: 1 }),
  };
});

export default function App() {
  const calendarApp = useCalendarApp({
    views: [createViewDay(), createViewWeek(), createViewMonthGrid()],
    selectedDate: todayPlain,
    timezone: timeZone,
    events: MOCK_EVENTS,
    callbacks: {
      onClickPlusEvents: (date, e) => {
        // I want this to do nothing but it still opens the day view
        e?.preventDefault();
        e?.stopPropagation();
        console.log('date', date);
        console.log('e', e);
      },
    },
  });

  return (
    <div>
      <ScheduleXCalendar calendarApp={calendarApp} />
    </div>
  );
}
