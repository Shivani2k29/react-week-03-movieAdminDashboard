import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import { calendarEvents } from "../data/dummyData";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const CalendarPage = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Movie Schedule
      </h2>
      <style>{`
        .rbc-calendar { font-family: inherit; }
        .rbc-toolbar button {
          color: #374151;
          border: 1px solid #d1d5db;
          padding: 6px 14px;
          border-radius: 6px;
          background: white;
          cursor: pointer;
          font-size: 14px;
          margin: 2px;
        }
        .rbc-toolbar button:hover {
          background-color: #8b5cf6;
          color: white;
          border-color: #8b5cf6;
        }
        .rbc-toolbar button.rbc-active {
          background-color: #8b5cf6;
          color: white;
          border-color: #8b5cf6;
        }
        .rbc-toolbar-label {
          font-weight: 600;
          font-size: 16px;
          color: #1f2937;
        }
        .rbc-header {
          padding: 8px;
          font-weight: 600;
          color: #6b7280;
          border-bottom: 1px solid #e5e7eb;
        }
        .rbc-today {
          background-color: #ede9fe;
        }
        .rbc-event {
          background-color: #8b5cf6 !important;
          border: none !important;
          border-radius: 6px !important;
          font-size: 12px !important;
        }
        .rbc-off-range-bg {
          background-color: #f9fafb;
        }
        .rbc-month-view, .rbc-time-view, .rbc-agenda-view {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          overflow: hidden;
        }
        .rbc-agenda-table {
          width: 100%;
        }
        .rbc-agenda-date-cell, .rbc-agenda-time-cell {
          color: #6b7280;
          font-size: 13px;
        }
      `}</style>
      <div style={{ height: 550 }}>
        <Calendar
          localizer={localizer}
          events={calendarEvents}
          startAccessor="start"
          endAccessor="end"
          style={{ height: "100%" }}
        />
      </div>
    </div>
  );
};

export default CalendarPage;