import './App.css'

const tinyAvatars = ['M', 'K', 'Y', 'R', 'P', 'S']

const storyRows = [
  {
    title: 'Everyone can be heard',
    description:
      'Small groups and guided sessions make collaboration feel natural and less intimidating.',
    reverse: false,
  },
  {
    title: 'See how we can help your journey',
    description:
      'Structured support, focused mentorship and practical projects are built into every stage.',
    reverse: true,
  },
  {
    title: 'Find your fit',
    description:
      'Discover pathways tailored to your goals with a strong peer network and real outcomes.',
    reverse: false,
  },
]

function BubbleCluster() {
  return (
    <div className="bubble-cluster" aria-hidden="true">
      <div className="bubble bubble-main">V R</div>
      <div className="bubble bubble-top">M</div>
      <div className="bubble bubble-right">Y</div>
      <div className="bubble bubble-left">R</div>
      <div className="bubble bubble-bottom">P</div>
    </div>
  )
}

function StoryRow({ title, description, reverse }) {
  return (
    <article className={`story-row ${reverse ? 'reverse' : ''}`}>
      <div className="story-media">
        <BubbleCluster />
      </div>
      <div className="story-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

function App() {
  return (
    <div className="assignment-shell">
      <main className="phone-page">
        <section className="hero-section">
          <h1>
            The numbers and
            <br />
            doors are changing
            <br />
            how we learn
          </h1>
          <BubbleCluster />
          <div className="avatar-strip">
            {tinyAvatars.map((avatar) => (
              <span key={avatar}>{avatar}</span>
            ))}
          </div>
        </section>

        <section className="stories-section">
          {storyRows.map((row) => (
            <StoryRow key={row.title} {...row} />
          ))}
        </section>

        <section className="offer-section">
          <h2>What we can offer you</h2>
          <div className="offer-card">
            <p>Flexible plans designed around your goals.</p>
            <button type="button">WATCH OUR VIDEO</button>
          </div>
        </section>

        <section className="newsletter">
          <h2>
            Subscribe to
            <br />
            our newsletter
          </h2>
          <div className="newsletter-form">
            <input type="email" placeholder="Email address" />
            <button type="button">Join</button>
          </div>
        </section>

        <footer className="footer-grid">
          <div>
            <h4>Home</h4>
            <p>Overview</p>
            <p>Highlights</p>
          </div>
          <div>
            <h4>About</h4>
            <p>Story</p>
            <p>Mentors</p>
          </div>
          <div>
            <h4>Help</h4>
            <p>Support</p>
            <p>Contact</p>
          </div>
          <div>
            <h4>Social</h4>
            <p>Instagram</p>
            <p>LinkedIn</p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
