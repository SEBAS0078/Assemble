# Web Development Project 7 - *Assemble*

Submitted by: **Sebastian Cruz**

This web app: **Assemble is an interactive web application that lets users explore, create, and manage teams of Marvel Rivals characters. Users can browse the full roster, view detailed hero stats including role, health, range, and crowd control abilities, and select up to six heroes to form balanced teams. Each team displays calculated attributes like balance and average difficulty, and users can save, edit, or delete their teams. The app features a visually immersive interface inspired by Marvel Rivals, with vibrant yellow and blue highlights, responsive hero cards, and smooth transitions for an engaging user experience.**

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed:


-- [X] **The web app contains a page to create a new Marvel Rivals team**  
  - Users can name their team.  
  - Users can select exactly six heroes for the team.  
  - Selected heroes are highlighted and removed from the available heroes grid.  

- [X] **The web app includes a summary page displaying all created teams**  
  - Teams are listed in descending order of creation date (most recent first).  
  - Each team displays the team name, creation date, team balance, average difficulty, and a grid of heroes with images and stats.  

- [X] **A previously created team can be updated**  
  - Each team has an “Edit” button that allows users to change the team name.  
  - Changes are reflected immediately on the summary page and persist in Supabase.  

- [X] **A previously created team can be deleted**  
  - “Delete” button allows users to remove a team.  
  - Deleted teams are removed from the summary page and from the database.  

- [X] **Each team has a direct, unique URL to a detailed view page**  
  - Clicking a team navigates to a detail page with more information.  
  - Detail page includes hero stats, team balance, average difficulty, and team creation date.  These are not working so well now, I'll fix it in the future

**Optional / Additional features implemented:**  

- [X] Team cards and hero cards are styled with Marvel Rivals-inspired colors (yellow highlights, blue accents, smooth transitions).  
- [X] Heroes show images and stats (role, range, health, CC) in both the selection grid and team summary.  
- [X] Hero stats are computed automatically: team balance and average difficulty.  
- [X] Teams and hero selections persist across reloads via Supabase integration.  


## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='public\Video Walkthrough.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />
GIF created with LICECAP


## Notes

Challenges Encountered:

- Managing hero selection and state: Ensuring that selected heroes were highlighted, removed from the main grid, and added to the selected team dynamically required careful state management with React hooks.

- Persisting data with Supabase: Integrating Supabase for saving, updating, and deleting teams involved understanding policies, handling async functions, and debugging errors like 404s or failed inserts due to RLS or incorrect table access.

- Dynamic team attributes computation: Calculating team balance and average difficulty on the fly required iterating over hero data and handling missing or inconsistent hero entries. As well as handling primary keys and hero searching

- Routing and detailed views: Implementing unique URLs for each team and linking them to detail and edit pages involved careful use of react-router-dom and ensuring proper parameter passing.

-Responsive design and styling: Making hero and team cards smaller, grid layouts flexible, and visually consistent with the Marvel Rivals theme required iterative CSS adjustments, including responsive sizing, hover effects, and color theming.

-Editing and deleting teams: Ensuring edits and deletions reflected both in the UI and persisted in the database without losing state or causing duplicates required handling callbacks and parent-child state updates properly.

## License

    Copyright [2025] [Sebastian Cruz Loaiza]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.