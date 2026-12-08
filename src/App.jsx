import {React, useEffect, useRef, useState} from 'react'
import Assignment from './Assignment.jsx'
import Calendar from './Calendar.jsx';
import './App.css';
const clickSound = new Audio("/music/mouseClick.mp3");
clickSound.volume = 0.2;

const App = () => {

  useEffect(() => {
    const clicked = (e) => {
      if(e.target.closest("button:disabled")) {return}
      if(e.target.closest("button, .filterButton, .musicButton, .x, .day, .timerX")) {
        clickSound.currentTime = 0;
        clickSound.play().catch(() => {});
      }
    }

    document.addEventListener("pointerdown", clicked);
    return () => document.removeEventListener("pointerdown", clicked);
  }, []);

  const [displayAssignmentPopup, setDisplayAssignmentPopup] = useState(false); 
  const [assignments, setAssignments] = useState(() => {
    try {
      const saved = localStorage.getItem("assignments");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.log("Local storage error:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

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
          id: Date.now(),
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

  const deleteAssignment = (deleteId) => {
    setAssignments((prev) => prev.filter((item) => item.id !== deleteId));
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

  const musicPlaylists = {
    lofiMusic : [
      "/music/lofi/lofi-1.mp3",
      "/music/lofi/lofi-2.mp3",
      "/music/lofi/lofi-3.mp3",
      "/music/lofi/lofi-4.mp3",
      "/music/lofi/lofi-5.mp3"
    ],
    pianoMusic :[
      "/music/piano/piano-1.mp3",
      "/music/piano/piano-2.mp3",
      "/music/piano/piano-3.mp3",
      "/music/piano/piano-4.mp3",
      "/music/piano/piano-5.mp3"
    ]
  }

  const [selectPlaylist, setSelectPlaylist] = useState("");
  const [currentlyPlayingSong, setCurrentlyPlayingSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const musicRef = useRef(null);

  const playSong = (selectPlaylist, currentlyPlayingSong) => {
    musicRef.current.src = musicPlaylists[selectPlaylist][currentlyPlayingSong];
    musicRef.current.play();
    setIsPlaying(true);
  };

  const changePlaylist = (e) => {
    const playlist = e.target.value;
    setSelectPlaylist(playlist);
    setCurrentlyPlayingSong(0);
    musicRef.current.pause();
    setIsPlaying(false);

    if(!playlist) {
      musicRef.current.src = "";
    } else {
      musicRef.current.src = musicPlaylists[playlist][0];
    }
  }

  const nextSong = () => {
    if(!selectPlaylist) {
      return;
    } 
    const nextSongToPlay = (currentlyPlayingSong + 1 ) % musicPlaylists[selectPlaylist].length;
    setCurrentlyPlayingSong(nextSongToPlay);
    playSong(selectPlaylist, nextSongToPlay);
  }

  const pauseMusic = () => {
    if(!selectPlaylist) {
      return;
    } 
    if(isPlaying) {
      musicRef.current.pause();
      setIsPlaying(false);
    } else {
      musicRef.current.play();
      setIsPlaying(true);
    }
  }

  const [displayTimer, setDisplayTimer] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if(!isRunning) {
      return;
    }
    const interval = setInterval(() => {
      setSeconds((x) => x+1);
    }, 1000)
    return () => clearInterval(interval);
  }, [isRunning]);

  const formattingTimer = (totalSeconds) => {
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const sec = String(Math.floor(totalSeconds % 60)).padStart(2, "0");

    return `${hours}:${minutes}:${sec}`;
  }

  const closeTimer = () => {
    setIsRunning(false);
    setSeconds(0);
    setDisplayTimer(false);
  }

  const clearAssignments = () => {
    if(assignments.length == 0) {
      return;
    }

    if(confirm("Are you sure you want to clear all your assignments?")){
      setAssignments([]);
    }
  }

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
            <button onClick={() => setDisplayTimer(true)}>Focus Timer</button>
            <button onClick={clearAssignments} disabled={assignments.length === 0}>Clear Assignments</button>
          </div>
          <div className="assignmentsList">
            {displayedAssignments.length == 0 ? "No Assignments Added Yet." : (displayedAssignments.map((assignment, i) => (
              <Assignment key={assignment.id ?? i} name={assignment.name} date={assignment.date} description={assignment.description} dotColor={assignment.dotColor} onComplete={() => deleteAssignment(assignment.id)} />
            )))}
          </div>
        </div>
        <div className="rightCol">
          <audio ref={musicRef} onEnded={nextSong} />
          
          <div className="musicControls">

              <div className="musicButton ">
                Select Music: 
                <select className='musicMenu' value={selectPlaylist} onChange={changePlaylist}>
                  <option value={""}>No Music</option>
                  <option value={"lofiMusic"}>Lofi Hip-Hop</option>
                  <option value={"pianoMusic"}>Piano</option>
                </select>
              </div>

              <button onClick={pauseMusic} disabled={!selectPlaylist}>
                <ion-icon name={isPlaying ? `pause-sharp` : "play-sharp"}></ion-icon>
              </button>

          </div>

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

        {displayTimer && (
          <div className="timerContainer">
              <div className='timerX' onClick={closeTimer}>X</div>
              <div className="timerContent">
                <p>TIMER</p>
                <h1>{formattingTimer(seconds)}</h1>
                <div className="controls">
                  <button className='timerButton' onClick={() => setIsRunning((x) => !x)}>
                    <ion-icon name={isRunning ? `pause-sharp` : "play-sharp"}></ion-icon>
                  </button>
                </div>
              </div>
          </div>
        )}

    </div>
  )
}

export default App

