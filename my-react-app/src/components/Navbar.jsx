import { NavLink } from 'react-router-dom'
import '../stylesheet/Component.css'

export default function Navbar() {
  return (
    <nav className="navigation" aria-label="Main navigation">
      <NavLink className="navigation-link" to="/">Homepage</NavLink> {/*default page thus path is "/" only*/}
      <NavLink className="navigation-link" to="/people-groups">People &amp; Groups</NavLink>
      <NavLink className="navigation-link" to="/entries">Entries</NavLink>
      <NavLink className="navigation-link" to="/payments">All Payments Record</NavLink>
    </nav>
  )
}
