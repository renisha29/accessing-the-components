import React, { useState } from 'react';
// Non-main component created outside App
function IPLTeam({ team, players }) {
    return (
        <div>
            <h2>{team} Players</h2>
            {players.map((player, index) => (<p key={index}>{index + 1}. {player}</p>
            ))}
        </div>
    );
}
// Main React component
function App() {

    const [selectedTeam, setSelectedTeam] = useState("");
    // IPL team players
    const teams = {CSK: ["MS Dhoni", "Ruturaj Gaikwad","Ravindra Jadeja", "Shivam Dube"],
                    MI: ["Rohit Sharma", "Hardik Pandya","Suryakumar Yadav", "Jasprit Bumrah"],
                   RCB: ["Virat Kohli", "Rajat Patidar","Phil Salt", "Josh Hazlewood"]};

    return (
        <div className="container">

            <h1>IPL Teams</h1>

            <p>Select a team to view its players</p>

            {/* Team buttons */}
            <button onClick={() => setSelectedTeam("CSK")}>
                Team 1 - CSK
            </button>

            <button onClick={() => setSelectedTeam("MI")}>
                Team 2 - MI
            </button>

            <button onClick={() => setSelectedTeam("RCB")}>
                Team 3 - RCB
            </button>

            {/* Accessing external component */}
            {selectedTeam !== "" && (
                <IPLTeam
                    team={selectedTeam}
                    players={teams[selectedTeam]}
                />
            )}

        </div>
    );
}

export default App;