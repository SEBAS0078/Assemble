import { useState, useEffect } from 'react'
import { useRoutes } from 'react-router-dom'
import ReadTeams from './pages/ReadTeams'
import TeamCreator from './pages/TeamCreator'
import EditTeam from './pages/EditTeam'
import { Link } from 'react-router-dom'
import './App.css'
import { fetchAllHeroes } from "./lib/db_functions.jsx";
import TeamDetail from './pages/TeamDetail'
function App() {

  const [teams, setTeams] =  useState([]); 
  const [heroes, setHeroes] =  useState([]); 

      useEffect(() => {
      async function loadHeroes() {
        const { data, error } = await fetchAllHeroes();
  
        if (error) {
          alert("Error fetching teams:");
        } else {
          setHeroes(data);
        }
      }
  
      loadHeroes();
    }, []);


   // Sets up routes
  let element = useRoutes([
    {
      path: "/",
      element:<ReadTeams heroesData={heroes}/>
    },
    {
      path:"/new",
      element: <TeamCreator heroesData={heroes} />
    }, 
      {
    path: "/teams/:id", // <-- new route for team detail
    element: <TeamDetail heroesData={heroes} />,
  },
  ]);

  return (
    <div className="App">

    <div className="header">
      <h1>Assemble!</h1>
      <h2>Build Your Ultimate Marvel Rivals Team!</h2>
      <p>
      Explore the full roster of Marvel Rivals heroes, view their stats, and create your perfect team of six. Save, edit, and experiment with different combinations to see who dominates the battlefield. 
      </p>
      <h3>Your team, your strategy, your victory!</h3>
      <Link to="/new"><button className="headerBtn"> Assemble A Team  </button></Link>
      <Link to="/"><button className="headerBtn"> View Teams</button></Link>
    </div>
      {element}
  </div>
    
    
  )
}

export default App
