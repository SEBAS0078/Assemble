import React, { useState } from "react";
import styles from '../styles/TeamCard.module.css';
import { updateTeam, deleteTeam } from "../lib/db_functions.jsx";
import { Link } from "react-router-dom";

function TeamCard({ team, onTeamUpdated, onTeamDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(team.teamName);

  const handleSave = async () => {
    const updatedTeam = { teamName: editedName };
    const { error } = await updateTeam(team.id, updatedTeam);
    if (error) {
      alert("❌ Error updating team name!");
    } else {
      onTeamUpdated(team.id, editedName);
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete "${team.teamName}"?`)) return;

    const { error } = await deleteTeam(team.id);
    if (error) {
      alert("❌ Error deleting team!");
    } else {
      onTeamDeleted(team.id);
    }
  };

  return (
    <div className={styles.teamCard}>
      <div className={styles.cardHeader}>
        {!isEditing ? (
          <>
             <Link to={`/teams/${team.id}`} className={styles.teamLink}>
            <h2 className={styles.teamName}>{team.teamName}</h2>
            </Link>
            <div className={styles.actions}>
              <button className={styles.editButton} onClick={() => setIsEditing(true)}>
                ✏️
              </button>
              <button className={styles.deleteButton} onClick={handleDelete}>
                🗑️
              </button>
            </div>
          </>
        ) : (
          <>
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              className={styles.editInput}
            />
            <div className={styles.editActions}>
              <button onClick={handleSave} className={styles.saveButton}>💾</button>
              <button onClick={() => setIsEditing(false)} className={styles.cancelButton}>✖</button>
            </div>
          </>
        )}
      </div>

      <p className={styles.teamCreated}>Created: {new Date(team.created_at).toLocaleString()}</p>
      <p>Balance: {team.balance}</p>
      <p>Difficulty: {team.difficulty}</p>

      <div className={styles.heroesGrid}>
        {team.heroes.map((hero, i) => (
          <div key={i} className={styles.heroCard}>
            <h3 className={styles.heroName}>{hero}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamCard;
