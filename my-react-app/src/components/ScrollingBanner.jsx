import '../stylesheet/Component.css'

// scrolling banner below
// loop through all messages
export default function ScrollingBanner() {
  return (
    <div className="scrolling-banner">
      <div className="scrolling-banner-grid">
        {[0, 1, 2, 3].map((copy) => (
          <span className="scrolling-banner-item" key={copy}>
            {['Create', 'Read', 'Update', 'Delete'].map((action) => (
              <span className="scrolling-banner-action" key={action}>
                {action}<i />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
