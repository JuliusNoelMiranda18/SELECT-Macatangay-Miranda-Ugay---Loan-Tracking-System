import ScrollingBanner from '../components/ScrollingBanner'
import '../stylesheet/Homepage.css'

export default function Homepage() {
  return (
    <main className="page">
      <section className="page-hero">
        <div className="page-hero-grid" />
        <p className="page-hero-label">Your personal finance / Your personal tracker</p>
        <h1 className="page-hero-title">
          <span>LOAN</span>
          <span className="page-hero-title-indent">TRACKING<span className="page-accent"></span></span>
          <span>SYSTEM<span className="page-accent">.</span></span>
        </h1>
        <div className="page-hero-bottom">
          <p className="page-hero-description">
            Say goodbye to messy spreadsheets!
          </p>
        </div>
      </section>

      <ScrollingBanner />
    </main>
  )
}
