import {React, useState} from 'react'
import Assignment from './Assignment.jsx'
import Calendar from './Calendar.jsx';
import './App.css';


const App = () => {

  const [displayAssignmentPopup, setDisplayAssignmentPopup] = useState(false); 
  const [assignments, setAssignments] = useState([]);

  const [assignmentName, setAssignmentName] = useState("");
  const [assignmentDate, setAssignmentDate] = useState("");
  const [assignmentDescription, setAssignmentDescription] = useState("");

  const assignmentDotColors = ["#FF0000", "#0000FF", "#00FF00"];

  const [sortBy, setSortBy] = useState("default");

  const addAssignment = () => {

    if(assignmentName == "" || assignmentDate == "" || assignmentDescription == "" ){
      alert("Please fill out all the fields before submitting the assignment, thank you.");
    } else {
        const newAssignment = {
          name: assignmentName,
          date: assignmentDate,
          description: assignmentDescription,
          dotColor: assignmentDotColors[assignments.length % assignmentDotColors.length],
        };

        const updatedAssignments = [...assignments, newAssignment];
        setAssignments(updatedAssignments);

        setAssignmentName("");
        setAssignmentDate("");
        setAssignmentDescription("");
        setDisplayAssignmentPopup(!displayAssignmentPopup);
    }
  }

  const clickedDay = (date) => {
    setAssignmentDate(date);
    setDisplayAssignmentPopup(true);
  }

  const displayedAssignments = [...assignments].sort((a,b) => {
    if(sortBy === "date"){
      return a.date.localeCompare(b.date);
    } 
    if (sortBy === "alphabetical") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  return (
    <div className='wrapper'>
        <nav>
          Assignment Tracker
        </nav>
        <div className="leftCol">
          <div className="dashboard">
            <button onClick={() => {setDisplayAssignmentPopup(!displayAssignmentPopup); setAssignmentDate("");}}>Add Assignment</button>
            <div className="filterButton">
              Filter By: 
              <select className='filterMenu' value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value={"default"}>Default</option>
                <option value={"date"}>Due Date</option>
                <option value={"alphabetical"}>Alphabetical</option>
              </select>
            </div>
          </div>
          <div className="assignmentsList">
            {displayedAssignments.length == 0 ? "No Assignments Added Yet." : (displayedAssignments.map((assignment, i) => (
              <Assignment key={i} name={assignment.name} date={assignment.date} description={assignment.description} dotColor={assignment.dotColor} />
            )))}
          </div>
        </div>
        <div className="rightCol">
          <div className="calendar">
            <Calendar assignments={assignments} clickedDay={clickedDay} />
          </div>
        </div>

        {displayAssignmentPopup && <div className='addAssignmentPopup'>
          <div className="addAssignmentContainer">
            <p className='assignmentTitle'>Add Your Assignment</p>
            <div className='x' onClick={() => setDisplayAssignmentPopup(!displayAssignmentPopup)}>X</div>
            <input type="text" placeholder='Enter Assignment Name' value={assignmentName} onChange={(e) => setAssignmentName(e.target.value)}/>
            <input type="date" value={assignmentDate} onChange={(e) => setAssignmentDate(e.target.value)} />
            <textarea placeholder='Enter Assignment Description' value={assignmentDescription} onChange={(e) => setAssignmentDescription(e.target.value)} />
            <button onClick={() => addAssignment()}>Submit</button>
          </div>
        </div>}

    </div>
  )
}

export default App

