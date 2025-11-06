import React from 'react'
import './add_event.css'

const Add_event = ({selectedDate,setEventText,handleAddEvent,eventText,show,setshow}) => {
  return (
   <> {
     show? <div className='add'>
      <div className="add-event">
        <h3>Add Event for {selectedDate.toDateString()}</h3>
        <input
          type="text"
          placeholder="Event name..."
          value={eventText}
          onChange={(e) => setEventText(e.target.value)}
        />
        <button onClick={handleAddEvent}>Add</button>
      </div>
    </div>
    :<></>
    }</>
  )
}

export default Add_event
