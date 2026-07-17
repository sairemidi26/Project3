import React from "react";
import {
  FiArrowRight,
  FiMail,
  FiPlay,
  FiUsers,
  FiClock,
  FiInstagram,
  FiLinkedin,
  FiFacebook,
} from "react-icons/fi";

const mentors = [
  {
    name: "Sophie Johnson",
    role: "Data Analyst Mentor",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
    views: "20M+",
    followers: "10K+",
  },
  {
    name: "Colin Munro",
    role: "AI/ML Expert Mentor",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    views: "35M+",
    followers: "12K+",
  },
];

function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <div className="logo">
          <span>⚡</span> Sparkly
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About us</a>
          <a href="#courses">Courses⌄</a>
          <a href="#mentors" className="active">
            Mentors
          </a>
          <a href="#blogs">Blogs</a>
          <a href="#contact">Contact us</a>
        </nav>

        <button className="primary-btn">Register now</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-content">
        <span className="tag">Our Mentors</span>

        <h1>
          Elevate your Skills
          <br />
          with our <span>Experts</span>
        </h1>

        <div className="review">
          <div className="avatars">
            <span>👨🏻</span>
            <span>👩🏻</span>
            <span>👩🏻‍🦰</span>
          </div>

          <div>
            <div className="stars">★★★★★</div>
            <small>2.5K Reviews</small>
          </div>
        </div>

        <div className="hero-actions">
          <button className="primary-btn">Explore courses</button>

          <button className="play-btn">
            <FiPlay />
          </button>

          <span>How it works</span>
        </div>
      </div>

      <div className="hero-image">
        <div className="sun">☀️</div>
        <div className="person person-one">👨🏻‍🎓</div>
        <div className="person person-two">👩🏻‍🎓</div>
      </div>
    </section>
  );
}

function Mentors() {
  return (
    <section className="mentors-section" id="mentors">
      <div className="section-heading">
        <span className="tag">Our Team</span>

        <h2>Learn from Industry Experts</h2>

        <p>
          Gain insights from industry experts and master real-world skills for
          career
          <br />
          growth and professional development
        </p>
      </div>

      <div className="mentor-grid">
        {mentors.map((mentor) => (
          <div className="mentor-card" key={mentor.name}>
            <img src={mentor.image} alt={mentor.name} />

            <div className="mentor-info">
              <h3>{mentor.name}</h3>
              <p>{mentor.role}</p>

              <div className="stats">
                <div>
                  <strong>{mentor.views}</strong>
                  <small>
                    <FiClock /> Watch time
                  </small>
                </div>

                <div>
                  <strong>{mentor.followers}</strong>
                  <small>
                    <FiUsers /> Followers
                  </small>
                </div>
              </div>

              <a href="#team">
                View profile <FiArrowRight />
              </a>
            </div>
          </div>
        ))}
      </div>

      <button className="primary-btn see-all">See all</button>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="newsletter container">
      <div className="newsletter-person left-person">👩🏻‍🎓</div>

      <div className="newsletter-content">
        <h2>
          Subscribe to our
          <br />
          newsletter for updates
        </h2>

        <p>
          Stay informed with the latest news, insights, and updates
          <br />
          delivered straight to your inbox
        </p>

        <form>
          <div className="email-box">
            <FiMail />
            <input placeholder="Email address" type="email" />
          </div>

          <button>Submit</button>
        </form>
      </div>

      <div className="newsletter-person right-person">👩🏻‍🎓</div>
    </section>
  );
}

function JoinTeam() {
  return (
    <section className="join container">
      <div className="join-content">
        <span className="tag">Become a Mentor</span>

        <h2>
          Join Our Team —
          <br />
          Inspire Learners Today!
        </h2>

        <p>
          Become a part of our passionate educator community and share your
          expertise with learners worldwide. As an instructor, you'll create
          engaging courses, guide students, and help shape their personal and
          professional success.
        </p>

        <button className="primary-btn">Join our team</button>
      </div>

      <div className="join-image">
        <div className="teacher">👨🏻‍🏫</div>

        <div className="teacher-badge">
          👨🏻‍👩🏻‍👧🏻 <b>250+</b> Experienced Tutors
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-grid container">
        <div>
          <div className="footer-logo">⚡ Sparkly</div>

          <div className="footer-email">
            <FiMail />
            <input placeholder="Email address" />
          </div>

          <button className="footer-submit">Submit</button>
        </div>

        <div>
          <h3>Company</h3>
          <a href="#home">Home</a>
          <a href="#mentors">Mentors</a>
          <a href="#about">About us</a>
          <a href="#contact">Contact us</a>
        </div>

        <div>
          <h3>Courses</h3>
          <a href="#courses">UI/UX Designing</a>
          <a href="#courses">Web Development</a>
          <a href="#courses">Data Visualization</a>
          <a href="#courses">Digital Marketing</a>
          <a href="#courses">AI/ML</a>
        </div>

        <div>
          <h3>Download our app</h3>
          <button className="store-btn"> App store　›</button>
          <button className="store-btn">▶ Play store　›</button>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© Sparkly Inc. All Rights Reserved.</span>

        <div className="socials">
          <FiFacebook />
          <FiInstagram />
          <FiLinkedin />
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mentors />
        <Newsletter />
        <JoinTeam />
      </main>
      <Footer />
    </>
  );
}

export default App;