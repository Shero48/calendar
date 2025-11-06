import logo from './logo.svg';
import './App.css';
import Header from './header';
import { useState } from 'react';
import Add_event from './add_event';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [show,setshow]=useState(false)
  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("events")) || []
  );
  const [eventText, setEventText] = useState("");

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const startDay = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const generateCalendar = () => {
    const days = [];
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="cell empty"></div>);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const thisDate = new Date(currentYear, currentMonth, d);
      const isSelected =
        selectedDate.toDateString() === thisDate.toDateString();
      const dayEvents = events.filter(
        (e) => e.date === thisDate.toDateString()
      );

      days.push(
        <div
          key={d}
          className={`cell ${isSelected ? "selected" : ""}`}
          onClick={() => setSelectedDate(thisDate)}
        >
          <div className="number">{d}</div>
          {dayEvents.map((e, i) => (
            <div key={i} className="event">{e.text}</div>
          ))}
        </div>
      );
    }
    return days;
  };

  const handleAddEvent = () => {
    setshow(true)
    if (!eventText.trim()) return;
    const newEvent = {
      date: selectedDate.toDateString(),
      text: eventText.trim(),
    };
    const updated = [...events, newEvent];
    setEvents(updated);
    localStorage.setItem("events", JSON.stringify(updated));
    setEventText("");
  };

  return (
    <div className="calendar-container">
      <Header handlePrevMonth={handlePrevMonth} handleNextMonth={handleNextMonth} currentYear={currentYear} monthNames={monthNames} currentDate={currentDate} currentMonth={currentMonth} setCurrentDate={setCurrentDate}/>

      <div className="days-row">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((day) => (
          <div onClick={handleAddEvent} key={day} className="day-name">
            {day}
          </div>
        ))}
      </div>
      <div className="calendar-grid">{generateCalendar()}</div>
      <Add_event selectedDate={selectedDate} setEventText={setEventText} handleAddEvent={handleAddEvent} eventText={eventText}/>
    </div>
  );
}

export default App;
