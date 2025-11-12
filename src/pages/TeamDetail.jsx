import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchTeams } from "../lib/db_functions.jsx";
import styles from "../styles/TeamDetail.module.css";

function TeamDetail({ heroesData }) {
  const { id } = useParams();
  const [team, setTeam] = useState(null);

  const heroesDict = heroesData.reduce((acc, hero) => {
    acc[hero.hero.trim()] = hero;
    return acc;
  }, {});

  useEffect(() => {
    async function loadTeam() {
      const { data, error } = await fetchTeams();
      if (error) return console.error(error);
      const selectedTeam = data.find((t) => t.id === parseInt(id));
      setTeam(selectedTeam);
    }
    loadTeam();
  }, [id]);

  if (!team) return <p>Loading...</p>;

  return (
    <div className={styles.teamDetailContainer}>
      <h1>{team.teamName}</h1>
      <p>Created: {new Date(team.created_at).toLocaleString()}</p>
      <p>Balance: {team.balance}</p>
      <p>Difficulty: {team.difficulty}</p>

      <div className={styles.heroesGrid}>
        {team.heroes.map((heroName, index) => {
          const hero = heroesDict[heroName];
          return (
            <div key={index} className={styles.heroCard}>
              {hero?.picture && <img className={styles.heroImage}src={hero.picture} alt={hero.hero} />}
              <h3>{heroName}</h3>
              {hero && (
                <>
                  <p>Role: {hero.role}</p>
                  <p>Health: {hero.health}</p>
                  <p>Range: {hero.range}</p>
                  <p>CC: {hero.cc ? "Yes" : "No"}</p>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TeamDetail;
