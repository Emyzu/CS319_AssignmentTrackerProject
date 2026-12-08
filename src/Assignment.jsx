import React from 'react'
import DueDateDot from './DueDateDot'

const Assignment = ({name, date, description, dotColor, onComplete}) => {
  return (
    <div className='assignmentContainer'>
      <div className="assignmentDetails">
        <div className="assignmentHeader">{name}</div>
        <div className="assignmentRight">
          <div className="assignmentDueDate"> <DueDateDot className={"assignmentDueDateDot"} dotColor={dotColor}/> {date} </div>
          <button className="completeButton" onClick={onComplete}> <ion-icon name="checkmark-sharp"></ion-icon> </button>
        </div>
      </div>
      <div className="assignmentDescription">{description}</div>
    </div>
  )
}

export default Assignment

