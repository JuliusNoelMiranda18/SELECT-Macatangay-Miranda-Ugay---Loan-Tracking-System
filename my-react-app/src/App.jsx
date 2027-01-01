import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import CRUD from './pages/CRUD'
import PG from './pages/PG'

function App() {

  return (
    <BrowserRouter>
      {/* Navigation bar is visible for every page*/}
      <Navbar />

      {/*Link the three webpages*/}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/CRUD" element={<CRUD />} />
        <Route path="/PG" element={<PG />} />
      </Routes>
    </BrowserRouter>    
  )
}

export default App
