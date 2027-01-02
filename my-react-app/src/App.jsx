import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import PG from './pages/PeopleGroup'
import Entries from './pages/Entries'
import EntryDetails from './pages/EntryDetails'
import Payments from './pages/Payments'

function App() {

  return (
    <BrowserRouter>
      {/* Navigation bar is visible for every page*/}
      <Navbar />

      {/*Link the three webpages*/}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/people-groups" element={<PG />} />
        <Route path="/entries" element={<Entries />} />
        <Route path="/entry-details" element={<EntryDetails />} />
        <Route path="/payments" element={<Payments />} />
      </Routes>
    </BrowserRouter>    
  )
}

export default App
