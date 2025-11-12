import TeamCard from "../Components/TeamCard.jsx"
import { fetchTeams } from "../lib/db_functions.jsx";
import { useState, useEffect } from 'react'
import styles from '../styles/TeamCard.module.css';

function ReadTeams({heroesData}) {
  const [teams, setTeams] =  useState([]); 
  
  const heroesDict = heroesData.reduce((acc, hero) => {
    acc[hero.hero.trim()] = hero; // trim spaces
    return acc;
  }, {});
  const handleTeamUpdated = (id, newName) => {
  setTeams((prev) =>
    prev.map((team) =>
      team.id === id ? { ...team, teamName: newName } : team
    )
  );
};

const handleTeamDeleted = (deletedId) => {
  setTeams((prevTeams) => prevTeams.filter(t => t.id !== deletedId));
};
  
    const getTeamDifficulty = (heroes) => {
      let totalDiff = 0; 
      heroes.forEach((heroName) => {
        const heroObj = heroesDict[heroName.trim()];
        if (!heroObj) {
          console.warn("Hero not found:", heroName);
          return;
        }
        const diff = heroObj.difficulty;  
        totalDiff += diff; 
    })

    return Math.round(totalDiff/6 * 100) / 100; 
  
  }

    const getTeamBalance = (heroes) =>{
      let vanguardCount = 0
      let stratCount = 0
      let duelistCount = 0
      heroes.forEach((heroName) => {
        const heroObj = heroesDict[heroName.trim()];
        if (!heroObj) {
          console.warn("Hero not found:", heroName);
          return;
        }
        const role = heroObj.role;

        if (role === "Vanguard") vanguardCount++;
        else if (role === "Duelist") duelistCount++;
        else if (role === "Strategist") stratCount++;
    });

    // Perfect balance
    if (vanguardCount === 2 && stratCount === 2 && duelistCount === 2) return "Excellent";

    // Mostly balanced
    if (
      vanguardCount >= 1 && vanguardCount <= 2 &&
      stratCount >= 1 && stratCount <= 2 &&
      duelistCount >= 1 && duelistCount <= 2
    ) return "Good";

    // Mostly offensive or defensive
    if (duelistCount > stratCount && duelistCount > vanguardCount) return "Offensive";
    if (stratCount > duelistCount && stratCount > vanguardCount) return "Defensive";

    // Poor if missing any role
    if (vanguardCount === 0 || stratCount === 0 || duelistCount === 0) return "Poor";

    // Fallback
    return "Average";
  };
  
  
    //Load
    useEffect(() => {
      async function loadTeams() {
      const { data, error } = await fetchTeams();
      if (error) {
        alert("Error fetching teams:");
      } else {
         //Compute teams attributes

    //Atributes: 
    //Balanced: rating, {poor, ok, medium, good, excelent} measures the roles team comp
    //Offense: DPS rating
    //Healing: Healing rating
    //Total Health
    //Range
    //CC
    //Mastery level average level of character difficulty
    data.forEach((team)=>{
      team.balance = getTeamBalance(team.heroes);
      team.difficulty = getTeamDifficulty(team.heroes);
      // let Offense = ""; 
      // let Healing = ""; 
      // let totalHealth = 0; 
      // let totalhealing = ""; 
      // let range = ""; 
      // let ccRating = ""; 
      // let mastery = ""; 

    })

      data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setTeams(data);
      
    }
    }

    loadTeams();
  }, [heroesData]);



  return (
    <div className="App">
      <div className={styles.teamGrid}>
        {teams !== null? teams.map((team) => <TeamCard key={team.id} 
        team={team} 
        onTeamUpdated={handleTeamUpdated}
        onTeamDeleted={handleTeamDeleted}
        />) : <></>}
      </div>
  </div>
    
    
  )
}

export default ReadTeams; 
