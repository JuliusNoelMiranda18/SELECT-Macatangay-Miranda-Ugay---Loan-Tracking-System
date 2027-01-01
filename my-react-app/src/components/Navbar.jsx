import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav aria-label="Main navigation">
      <NavLink to="/" end>Homepage</NavLink> {/*default page thus path is "/" only*/}
      <NavLink to="/PG">People & Group</NavLink> 
      <NavLink to="/CRUD">CRUD</NavLink>
    </nav>
  )
}