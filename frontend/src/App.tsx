import './App.css'
import teamsData from './assets/CollegeBasketballTeams.json'

// Shape of each team record coming from the assignment JSON file.
type Team = {
  tid: number
  school: string
  name: string
  city: string
  state: string
}

type TeamFile = {
  teams: Team[]
}

// Mission requirement #1: heading/intro section.
function HeaderSection({ totalTeams }: { totalTeams: number }) {
  return (
    <header className="page-header">
      <p className="eyebrow">IS 413 Mission 9</p>
      <h1>NCAA College Basketball Teams Directory</h1>
      <p className="intro">
        Browse all teams included in the assignment JSON file. Each card displays the school, mascot, and
        campus location.
      </p>
      <p className="team-count">Total Teams: {totalTeams}</p>
    </header>
  )
}

// Mission requirement #2: single team card.
function TeamCard({ team }: { team: Team }) {
  return (
    <article className="team-card">
      <h2>{team.school}</h2>
      <p>
        <strong>Mascot:</strong> {team.name}
      </p>
      <p>
        <strong>Location:</strong> {team.city}, {team.state}
      </p>
    </article>
  )
}

// Mission requirement #3: list of all team cards.
function TeamList({ teams }: { teams: Team[] }) {
  return (
    <section className="team-grid" aria-label="List of NCAA basketball teams">
      {teams.map((team) => (
        <TeamCard key={team.tid} team={team} />
      ))}
    </section>
  )
}

function App() {
  // Pull teams from the imported JSON instead of hardcoding data.
  const { teams } = teamsData as TeamFile

  return (
    <main className="page">
      <HeaderSection totalTeams={teams.length} />
      <TeamList teams={teams} />
    </main>
  )
}

export default App
