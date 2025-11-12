import { supabase } from "./supabase_client";


export async function fetchTeams() {
  const { error, data } = await supabase
  .from("Teams").
  select("*");

  if (error) {
    alert("Error fetching Teams:");
    return { error, data: [] };
  }

  return { error: null, data: data ?? [] };
}

export async function fetchAllHeroes() {
  const { error, data } = await supabase
  .from("Heroes")
  .select("*");

  if (error) {
    alert("Error fetching Heroes:");
    return { error, data: [] };
  }

  return { error: null, data: data ?? [] };
}

// Save a single team to Supabase
export async function saveTeam(team) {
  try {
    const { teamName, heroes } = team;

    const { data, error } = await supabase
      .from("Teams") // your table name in Supabase
      .insert([
        {
          teamName: teamName,
          heroes: heroes, // array of strings
        },
      ]);

    if (error) throw error;
    console.log("✅ Team saved successfully:", data);
    return data;
  } catch (error) {
    console.error("❌ Error saving team:", error.message);
    return null;
  }
}

export async function updateTeam(teamId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("Teams")
      .update(updatedFields)
      .eq("id", teamId)
      .select();

    return { data, error };
  } catch (err) {
    console.error("Error updating team:", err.message);
    return { data: null, error: err };
  }
}


export async function deleteTeam(teamId) {
  const { data, error } = await supabase
    .from("Teams") // ✅ Use exact table name (Teams or teams)
    .delete()
    .eq("id", teamId);

  return { data, error };
}