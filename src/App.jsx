
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>LOUISE<span>.</span></h2>
        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#education">EDUCATION</a>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="tag">WELCOME TO MY PERSONAL WEBSITE</p>
            <h1>Hi, I'm<br /><span>Louise Andrei.</span></h1>
            <h3>FIRST-YEAR BSIT STUDENT</h3>
            <p>
              I'm an Information Technology student interested in
              programming, computers, and digital creativity.
              Welcome to my personal space.
            </p>
            <a href="#about" className="button">DISCOVER MORE ↗</a>
          </div>

          <div className="profile">
            <div className="profile-circle">LA</div>
            <p>ASPIRING IT PROFESSIONAL</p>
          </div>
        </section>

        <section id="education">
          <p className="tag">01 / MY BACKGROUND</p>
          <h2>Educational Background</h2>
          <div className="card">
            <h3>Adamson University</h3>
            <p>Bachelor of Science in Information Technology</p>
            <p>First-Year College Student</p>
          </div>
        </section>

        <section id="about">
          <p className="tag">02 / GET TO KNOW ME</p>
          <h2>About Me</h2>
          <p>
            My name is Louise Andrei. I am a first-year BSIT student
            who enjoys learning about computers, software, and
            technology. Outside academics, I enjoy playing video
            games, drawing, digital art, and exploring creative
            projects.
          </p>
        </section>

        <section id="skills">
          <p className="tag">03 / WHAT I'M LEARNING</p>
          <h2>My Skills</h2>
          <div className="skills">
            {["HTML", "CSS", "C#", "Python", "ReactJS", "Visual Studio", "VS Code", "GitHub"].map(skill => (
              <div className="skill" key={skill}>{skill}</div>
            ))}
          </div>
        </section>

        <section id="contact">
          <p className="tag">04 / GET IN TOUCH</p>
          <h2>Contact Me</h2>
          <p>Feel free to reach out through my email or social media.</p>
          <div className="contact-links">
            <a href="mailto:YOUR_EMAIL@gmail.com">EMAIL ↗</a>
            <a href="https://github.com/YOUR_USERNAME">GITHUB ↗</a>
            <a href="https://linkedin.com/in/YOUR_USERNAME">LINKEDIN ↗</a>
          </div>
        </section>
      </main>

      <footer>© 2026 LOUISE ANDREI. ALL RIGHTS RESERVED.</footer>
    </div>
  );
}

export default App;
