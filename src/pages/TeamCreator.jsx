import { useState } from "react";
import { saveTeam } from "../lib/db_functions.jsx";
import styles from '../styles/TeamCreator.module.css';


function TeamCreator({ heroesData }) {
  const [selectedHeroes, setSelectedHeroes] = useState([]);
  const [teams, setTeams] = useState([]);
  const [teamName, setTeamName] = useState("");

  // Create a dictionary for quick lookup
  const heroesDict = heroesData.reduce((acc, hero) => {
    acc[hero.hero.trim()] = hero;
    return acc;
  }, {});

  // Toggle hero selection
  const toggleHero = (heroName) => {
    if (selectedHeroes.includes(heroName)) {
      setSelectedHeroes(selectedHeroes.filter((h) => h !== heroName));
    } else if (selectedHeroes.length < 6) {
      setSelectedHeroes([...selectedHeroes, heroName]);
    }
  };

  // Save team
  const handleSave = async () => {
    if (selectedHeroes.length !== 6) {
      alert("Select exactly 6 heroes for a team!");
      return;
    }

    if (!teamName.trim()) {
      alert("Please enter a team name!");
      return;
    }

    const newTeam = { teamName: teamName.trim(), heroes: selectedHeroes };

    await saveTeam(newTeam);
    setTeams([...teams, newTeam]);
    setSelectedHeroes([]);
    setTeamName(""); // reset after saving
  };

  // Filter out selected heroes from the main grid
  const availableHeroes = heroesData.filter(
    (hero) => !selectedHeroes.includes(hero.hero)
  );

  return (
    <div className={styles.teamCreatorContainer}>
      <h1 className={styles.pageTitle}>Create Teams</h1>

      {/* Team Name Input */}
      <div className={styles.teamNameContainer}>
        <label htmlFor="teamName" className={styles.teamNameLabel}>
          Team Name:
        </label>
        <input
          id="teamName"
          type="text"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          placeholder="Enter your team name..."
          className={styles.teamNameInput}
        />
      </div>

      {/* Available Heroes Grid */}
      <div className={styles.heroesGrid}>
        {availableHeroes.map((hero) => (
          <div
            key={hero.id}
            className={styles.heroCard}
            onClick={() => toggleHero(hero.hero)}
          >
            <img
              src={hero.picture}
              alt={hero.hero}
              className={styles.heroImage}
            />
            <h3>{hero.hero}</h3>
            <p>Role: {hero.role}</p>
            <p>Range: {hero.range}</p>
            <p>Health: {hero.health}</p>
            <p>CC: {hero.cc ? "Yes" : "No"}</p>
          </div>
        ))}
      </div>

      {/* Selected Heroes Section */}
      <h2 className={styles.sectionTitle}>Selected Heroes</h2>
      <div className={styles.selectedHeroesGrid}>
        {selectedHeroes.map((heroName) => {
          const hero = heroesDict[heroName];
          return (
            <div
              key={hero.id}
              className={`${styles.heroCard} ${styles.heroCardSelected}`}
              onClick={() => toggleHero(hero.hero)}
            >
              <img
                src={hero.picture}
                alt={hero.hero}
                className={styles.heroImage}
              />
              <h3>{hero.hero}</h3>
              <p>Role: {hero.role}</p>
              <p>Range: {hero.range}</p>
              <p>Health: {hero.health}</p>
              <p>CC: {hero.cc ? "Yes" : "No"}</p>
            </div>
          );
        })}
      </div>

      {/* Save Button */}
      <button className={styles.teamFormButton} onClick={handleSave}>
        Save Team
      </button>
    </div>
  );
}

export default TeamCreator;
