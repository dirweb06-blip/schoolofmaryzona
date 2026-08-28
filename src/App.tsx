import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

type Facility = {
  title: string;
  description: string;
  image: string;
  icon: string;
};

type Activity = {
  title: string;
  description: string;
  icon: string;
};

const facilities: Facility[] = [
  {
    title: "Modern Classrooms",
    description:
      "Bright, comfortable and student-friendly classrooms designed to support focused learning.",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=85",
    icon: "🏫",
  },
  {
    title: "Science Laboratory",
    description:
      "A practical learning environment where students can explore science through experiments.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    icon: "🔬",
  },
  {
    title: "Computer Laboratory",
    description:
      "Technology-focused learning spaces that help students develop modern digital skills.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    icon: "💻",
  },
  {
    title: "School Library",
    description:
      "A peaceful reading environment encouraging curiosity, research and lifelong learning.",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=85",
    icon: "📚",
  },
  {
    title: "Sports Ground",
    description:
      "Open spaces where students can participate in sports, teamwork and physical activities.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85",
    icon: "⚽",
  },
  {
    title: "Creative Learning Spaces",
    description:
      "Flexible spaces designed to encourage creativity, collaboration and student expression.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85",
    icon: "🎨",
  },
];

const activities: Activity[] = [
  {
    title: "Sports",
    description:
      "Students develop teamwork, discipline and confidence through different sporting activities.",
    icon: "⚽",
  },
  {
    title: "Color Days",
    description:
      "Fun school events that allow students to express themselves and enjoy a vibrant school community.",
    icon: "🎨",
  },
  {
    title: "Talent Activities",
    description:
      "Students are encouraged to discover and develop their talents in music, art, performance and more.",
    icon: "🌟",
  },
  {
    title: "Fun Learning",
    description:
      "Interactive activities make learning enjoyable while helping students build practical skills.",
    icon: "🧩",
  },
  {
    title: "Reading Activities",
    description:
      "Reading programs encourage imagination, communication skills and a strong learning culture.",
    icon: "📖",
  },
  {
    title: "Student Clubs",
    description:
      "Clubs give students opportunities to collaborate, lead and explore their interests.",
    icon: "🤝",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "School of Maryzona | KG – Grade 12";

    const handleScroll = () => {
      const navbar = document.querySelector(".navbar");

      if (window.scrollY > 40) {
        navbar?.classList.add("scrolled");
      } else {
        navbar?.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);

    if (id === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitted(true);

    // Reset the form after submission.
    event.currentTarget.reset();

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="app">
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="nav-container">
          <button
            className="brand"
            onClick={() => scrollToSection("home")}
            aria-label="Go to School of Maryzona home page"
          >
            <img src="/logo.png" alt="School of Maryzona logo" />
            <div className="brand-text">
              <span>School of</span>
              <strong>Maryzona</strong>
            </div>
          </button>

          <nav
            className={`nav-links ${menuOpen ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("about")}>About</button>
            <button onClick={() => scrollToSection("education")}>
              Education
            </button>
            <button onClick={() => scrollToSection("facilities")}>
              Facilities
            </button>
            <button onClick={() => scrollToSection("activities")}>
              Activities
            </button>
            <button
              className="nav-contact"
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </button>
          </nav>

          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <main>
        <section id="home" className="hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="hero-badge">
              <span>🎓</span>
              KG – Grade 12
            </div>

            <h1>
              Building Tomorrow's
              <span> Leaders Today</span>
            </h1>

            <p className="hero-amharic">
              የነገን ሀገር ተረካቢ መቅረፅ እና የትምህርት ጥራትን
              ማረጋገጥ ትውልድን ማነፅ
            </p>

            <p className="hero-description">
              Welcome to School of Maryzona, where quality education,
              creativity, character and a passion for learning come together
              to prepare students for a brighter future.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-button"
                onClick={() => scrollToSection("about")}
              >
                Discover Our School
                <span>→</span>
              </button>

              <button
                className="secondary-button"
                onClick={() => scrollToSection("contact")}
              >
                Contact Us
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <strong>KG</strong>
                <span>Kindergarten</span>
              </div>

              <div>
                <strong>1–12</strong>
                <span>Grade Education</span>
              </div>

              <div>
                <strong>Pre-U</strong>
                <span>Preparation</span>
              </div>
            </div>
          </div>

          <button
            className="hero-scroll"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to about section"
          >
            <span></span>
            Scroll to explore
          </button>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="section about-section">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">WELCOME TO MARYZONA</span>
              <h2>Growing Minds, Building Futures</h2>
              <p>
                We believe every student has unique potential. Our goal is to
                create an environment where students can learn, discover their
                abilities and develop the confidence to make a positive
                difference in the world.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85"
                  alt="Students learning together in a classroom"
                />
                <div className="image-card">
                  <span>🎓</span>
                  <div>
                    <strong>Quality Education</strong>
                    <small>For every learner</small>
                  </div>
                </div>
              </div>

              <div className="about-content">
                <span className="small-label">OUR MOTTO</span>

                <blockquote>
                  “የነገን ሀገር ተረካቢ መቅረፅ እና የትምህርት ጥራትን ማረጋገጥ
                  ትውልድን ማነፅ”
                </blockquote>

                <p>
                  School of Maryzona is committed to nurturing responsible,
                  creative and knowledgeable students through quality
                  education and a supportive learning environment.
                </p>

                <div className="feature-list">
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div>
                      <h3>Student-Centered Learning</h3>
                      <p>Supporting each student's individual potential.</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div>
                      <h3>Character Development</h3>
                      <p>Building responsibility, respect and confidence.</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div>
                      <h3>Future Ready</h3>
                      <p>Preparing students for higher education and life.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="section education-section">
          <div className="section-container">
            <div className="section-heading center">
              <span className="eyebrow">EDUCATION</span>
              <h2>A Complete Learning Journey</h2>
              <p>
                From the earliest years of learning to preparation for
                university, we support students throughout their educational
                journey.
              </p>
            </div>

            <div className="education-timeline">
              <div className="education-card">
                <div className="education-number">01</div>
                <div className="education-icon">🧒</div>
                <h3>Kindergarten</h3>
                <p>
                  Building strong foundations through play, exploration,
                  creativity and early academic development.
                </p>
              </div>

              <div className="timeline-line"></div>

              <div className="education-card">
                <div className="education-number">02</div>
                <div className="education-icon">📚</div>
                <h3>Grade 1–8</h3>
                <p>
                  Developing core academic knowledge, communication,
                  collaboration and independent learning skills.
                </p>
              </div>

              <div className="timeline-line"></div>

              <div className="education-card">
                <div className="education-number">03</div>
                <div className="education-icon">🎓</div>
                <h3>Grade 9–12</h3>
                <p>
                  Strengthening academic achievement and preparing students for
                  their next educational and professional goals.
                </p>
              </div>

              <div className="timeline-line"></div>

              <div className="education-card">
                <div className="education-number">04</div>
                <div className="education-icon">🚀</div>
                <h3>Pre-University</h3>
                <p>
                  Supporting students as they prepare for higher education and
                  future opportunities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FACILITIES ================= */}
        <section id="facilities" className="section facilities-section">
          <div className="section-container">
            <div className="section-heading center">
              <span className="eyebrow">OUR FACILITIES</span>
              <h2>Spaces Designed for Learning</h2>
              <p>
                Our learning environment combines academic spaces, technology,
                creativity and physical activities.
              </p>
            </div>

            <div className="facilities-grid">
              {facilities.map((facility) => (
                <article className="facility-card" key={facility.title}>
                  <div className="facility-image">
                    <img src={facility.image} alt={facility.title} />
                    <span className="facility-icon">{facility.icon}</span>
                  </div>

                  <div className="facility-body">
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                    <button
                      onClick={() => scrollToSection("contact")}
                      aria-label={`Learn more about ${facility.title}`}
                    >
                      Learn more <span>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ACTIVITIES ================= */}
        <section id="activities" className="section activities-section">
          <div className="section-container">
            <div className="activities-layout">
              <div className="activities-intro">
                <span className="eyebrow">STUDENT LIFE</span>
                <h2>Learning Beyond the Classroom</h2>
                <p>
                  Education is more than textbooks. Our extracurricular
                  activities give students opportunities to develop teamwork,
                  leadership, creativity and confidence.
                </p>

                <button
                  className="primary-button"
                  onClick={() => scrollToSection("contact")}
                >
                  Learn About Maryzona
                  <span>→</span>
                </button>
              </div>

              <div className="activities-grid">
                {activities.map((activity) => (
                  <article className="activity-card" key={activity.title}>
                    <div className="activity-icon">{activity.icon}</div>
                    <div>
                      <h3>{activity.title}</h3>
                      <p>{activity.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="cta-section">
          <div className="cta-overlay"></div>

          <div className="cta-content">
            <span className="eyebrow light">THE FUTURE STARTS HERE</span>
            <h2>Give Your Child a Strong Foundation</h2>
            <p>
              Join a learning community focused on knowledge, character,
              creativity and future success.
            </p>

            <button
              className="cta-button"
              onClick={() => scrollToSection("contact")}
            >
              Get in Touch <span>→</span>
            </button>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="section contact-section">
          <div className="section-container">
            <div className="contact-grid">
              <div className="contact-info">
                <span className="eyebrow">CONTACT US</span>
                <h2>We Would Love to Hear From You</h2>
                <p>
                  Have questions about School of Maryzona? Contact us for more
                  information about our educational programs and school
                  community.
                </p>

                <div className="contact-items">
                  <a href="tel:0945354883" className="contact-item">
                    <div className="contact-icon">📞</div>
                    <div>
                      <span>Phone</span>
                      <strong>0945354883</strong>
                    </div>
                  </a>

                  <a
                    href="mailto:tewedajtewe@gmail.com"
                    className="contact-item"
                  >
                    <div className="contact-icon">✉️</div>
                    <div>
                      <span>Email</span>
                      <strong>tewedajtewe@gmail.com</strong>
                    </div>
                  </a>

                  <div className="contact-item">
                    <div className="contact-icon">📍</div>
                    <div>
                      <span>Location</span>
                      <strong>ቦሌ አራብሳ, Addis Ababa, Ethiopia</strong>
                    </div>
                  </div>
                </div>

                <div className="social-links">
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="School of Maryzona on Facebook"
                  >
                    f
                  </a>

                  <a
                    href="https://www.instagram.com/schoolofmaryzona/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="School of Maryzona on Instagram"
                  >
                    ◎
                  </a>
                </div>
              </div>

              <div className="contact-form-wrapper">
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-header">
                    <span>✦</span>
                    <h3>Send Us a Message</h3>
                    <p>We will be happy to hear from you.</p>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        required
                        autoComplete="name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Your phone number"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="How can we help you?"
                      required
                    ></textarea>
                  </div>

                  <button className="submit-button" type="submit">
                    Send Message <span>→</span>
                  </button>

                  {submitted && (
                    <div className="success-message" role="status">
                      ✓ Thank you! Your message has been submitted.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img src="/logo.png" alt="School of Maryzona logo" />
            <div>
              <strong>School of Maryzona</strong>
              <span>KG – Grade 12</span>
            </div>
          </div>

          <div className="footer-links">
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("about")}>About</button>
            <button onClick={() => scrollToSection("education")}>
              Education
            </button>
            <button onClick={() => scrollToSection("facilities")}>
              Facilities
            </button>
            <button onClick={() => scrollToSection("activities")}>
              Activities
            </button>
            <button onClick={() => scrollToSection("contact")}>
              Contact
            </button>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} School of Maryzona. All rights
              reserved.
            </p>

            <p className="footer-location">
              📍 ቦሌ አራብሳ, Addis Ababa, Ethiopia
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <button
        className="back-to-top"
        onClick={() => scrollToSection("home")}
        aria-label="Back to top"
      >
        ↑
      </button>
    </div>
  );
}

export default App;