import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav aria-label="Main navigation">
      <NavLink to="/">Homepage</NavLink> {/*default page thus path is "/" only*/}
      <NavLink to="/people-groups">People &amp; Groups</NavLink>
      <NavLink to="/entries">Entries</NavLink>
      <NavLink to="/entry-details">Entry Details</NavLink>
      <NavLink to="/payments">All Payments Record</NavLink>
    </nav>
  )
}