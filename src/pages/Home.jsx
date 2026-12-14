import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  ArrowRight,
  Clock3,
  Hospital,
  Building2,
  Scissors,
  Stethoscope,
  Smartphone,
  Ticket,
  Bell,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Users,
  TrendingUp
} from "lucide-react";

function Home() {
  const categories = [
    {
      icon: <Hospital size={27} />,
      name: "Hospitals",
      description: "Manage appointments and patient queues."
    },
    {
      icon: <Building2 size={27} />,
      name: "Banks",
      description: "Reduce waiting time at bank counters."
    },
    {
      icon: <Scissors size={27} />,
      name: "Salons",
      description: "Book your slot without standing in line."
    },
    {
      icon: <Stethoscope size={27} />,
      name: "Clinics",
      description: "Make clinic visits easier and faster."
    }
  ];

  const steps = [
    {
      number: "01",
      icon: <Smartphone size={25} />,
      title: "Find a business",
      description: "Choose a nearby hospital, bank, salon or clinic."
    },
    {
      number: "02",
      icon: <Ticket size={25} />,
      title: "Get your token",
      description: "Select a service and book your digital queue token."
    },
    {
      number: "03",
      icon: <Bell size={25} />,
      title: "Track your turn",
      description: "Monitor your queue and get notified when your turn is near."
    }
  ];

  const benefits = [
    {
      icon: <Clock3 size={23} />,
      title: "Save valuable time",
      description: "Spend less time waiting and more time doing what matters."
    },
    {
      icon: <TrendingUp size={23} />,
      title: "Live queue tracking",
      description: "Know your queue position and estimated waiting time."
    },
    {
      icon: <ShieldCheck size={23} />,
      title: "Simple and reliable",
      description: "A convenient and organized way to manage your visits."
    },
    {
      icon: <Zap size={23} />,
      title: "Faster service",
      description: "Help businesses manage customer flow more efficiently."
    }
  ];

  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="pulse-dot"></span>
              SMARTER QUEUES. BETTER EXPERIENCES.
            </div>

            <h1>
              Your time matters.
              <br />
              <span className="gradient-text">Don't wait in line.</span>
            </h1>

            <p className="hero-description">
              Book your queue token online, track your position in real time,
              and visit when your turn is near. Waiting has never been smarter.
            </p>

            <div className="hero-buttons">
              <a href="#businesses" className="btn btn-primary btn-large">
                Explore Businesses <ArrowRight size={19} />
              </a>

              <a href="#how-it-works" className="btn btn-outline btn-large">
                How it works
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <Users size={19} />
              </div>
              <p>One platform. Multiple services. Smarter waiting.</p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-circle"></div>

            <div className="queue-card">
              <div className="queue-card-top">
                <div>
                  <span className="small-label">YOUR QUEUE STATUS</span>
                  <h3>City Care Hospital</h3>
                </div>
                <span className="live-badge">
                  <span className="pulse-dot"></span>
                  LIVE
                </span>
              </div>

              <div className="token-display">
                <span>Your token number</span>
                <h2>A-024</h2>
                <span className="token-status">
                  <CheckCircle2 size={15} /> Booking confirmed
                </span>
              </div>

              <div className="queue-stats">
                <div>
                  <span className="small-label">PEOPLE AHEAD</span>
                  <h3>04</h3>
                </div>
                <div>
                  <span className="small-label">EST. WAIT TIME</span>
                  <h3>12 min</h3>
                </div>
              </div>

              <div className="queue-progress">
                <div className="progress-heading">
                  <span>Queue progress</span>
                  <span>75%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill"></div>
                </div>
              </div>

              <div className="queue-footer">
                <Clock3 size={16} />
                <span>We'll notify you when your turn is near.</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon"><Bell size={17} /></span>
              <div>
                <strong>Turn coming soon!</strong>
                <span>Get ready for your visit</span>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-icon"><Zap size={17} /></span>
              <div>
                <strong>Smart queue</strong>
                <span>Less waiting, more living</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="stats-strip section-container">
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Online access</p>
          </div>
          <div className="stat-item">
            <h3>4+</h3>
            <p>Business categories</p>
          </div>
          <div className="stat-item">
            <h3>Real-time</h3>
            <p>Queue updates</p>
          </div>
          <div className="stat-item">
            <h3>One</h3>
            <p>Simple platform</p>
          </div>
        </section>

        {/* Business Categories */}
        <section className="section-container content-section" id="businesses">
          <div className="section-heading">
            <span className="section-tag">ONE PLATFORM, MANY SERVICES</span>
            <h2>
              Where do you need to <span className="gradient-text">go?</span>
            </h2>
            <p>
              Find a service, book your token and skip the physical queue.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => (
              <div className="category-card" key={index}>
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <a href="#get-started" className="card-link">
                  Explore <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* How it Works */}
        <section className="how-section" id="how-it-works">
          <div className="section-container content-section">
            <div className="section-heading">
              <span className="section-tag">SIMPLE PROCESS</span>
              <h2>
                Three steps. <span className="gradient-text">Zero hassle.</span>
              </h2>
              <p>Getting your queue token is quick and easy.</p>
            </div>

            <div className="steps-grid">
              {steps.map((step, index) => (
                <div className="step-card" key={index}>
                  <div className="step-number">{step.number}</div>
                  <div className="step-icon">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index !== steps.length - 1 && (
                    <div className="step-arrow">
                      <ArrowRight size={20} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="section-container content-section" id="benefits">
          <div className="benefits-layout">
            <div className="benefits-content">
              <span className="section-tag">WHY LIFEQUEUE?</span>
              <h2>
                Make every minute <span className="gradient-text">count.</span>
              </h2>
              <p className="benefits-intro">
                LifeQueue brings customers and businesses together through
                a smarter, more organized queue experience.
              </p>

              <div className="benefit-list">
                {benefits.map((benefit, index) => (
                  <div className="benefit-item" key={index}>
                    <div className="benefit-icon">{benefit.icon}</div>
                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="benefits-visual">
              <div className="benefit-visual-card">
                <div className="visual-top">
                  <span className="visual-indicator"></span>
                  <span>QUEUE OVERVIEW</span>
                </div>

                <h3>Your time, better managed.</h3>
                <p>Track your visit without standing in a physical line.</p>

                <div className="visual-metric">
                  <div className="metric-icon"><Clock3 size={20} /></div>
                  <div>
                    <span>Estimated waiting</span>
                    <strong>12 minutes</strong>
                  </div>
                </div>

                <div className="visual-metric">
                  <div className="metric-icon"><Ticket size={20} /></div>
                  <div>
                    <span>Your token</span>
                    <strong>A-024</strong>
                  </div>
                </div>

                <div className="visual-note">
                  <CheckCircle2 size={17} />
                  Your place in the queue is reserved.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="section-container cta-section" id="get-started">
          <div className="cta-content">
            <span className="section-tag">YOUR TIME STARTS HERE</span>
            <h2>
              Ready to leave <span className="gradient-text">waiting behind?</span>
            </h2>
            <p>
              Experience a smarter way to manage your visits.
              Start with LifeQueue today.
            </p>
            <a href="#businesses" className="btn btn-primary btn-large">
              Get Started <ArrowRight size={19} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;