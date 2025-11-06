import React from 'react'

const Header = ({handlePrevMonth,handleNextMonth,monthNames,currentMonth,currentYear}) => {
  
  return (
    <>
      <div className="header">
        <button onClick={handlePrevMonth}>Pre</button>
        <h2>
          {monthNames[currentMonth]} {currentYear}
        </h2>
        <button onClick={handleNextMonth}>Next</button>
      </div>
    </>
  )
}

export default Header
