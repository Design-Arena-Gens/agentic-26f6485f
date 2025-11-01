import Header from '../components/Header';
import ThreeHero from '../components/ThreeHero';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <nav>
        <div className="container navbar">
          <div className="brand">Your Name</div>
          <div className="menu">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="container section hero">
        <div className="hero-copy">
          <h1>Building delightful experiences with 3D on the web</h1>
          <p>Full?stack developer crafting immersive, high?performance interfaces, visuals, and products.</p>
          <div className="cta">
            <a className="button primary" href="#projects">View Work</a>
            <a className="button" href="#contact">Contact</a>
          </div>
        </div>
        <div className="hero-3d">
          <ThreeHero />
        </div>
      </header>

      <main>
        <Section id="projects" title="Selected Projects">
          <div className="container grid">
            <ProjectCard title="Realtime 3D Configurator" tags={["Next.js", "R3F", "WebGL"]} description="Interactive product customizer with lighting, shadows and smooth camera transitions." />
            <ProjectCard title="Data Visualization Suite" tags={["React", "D3", "Canvas"]} description="High?density charts with GPU?accelerated rendering and cross?filtering." />
            <ProjectCard title="Creative Landing Pages" tags={["Next.js", "Animations"]} description="Marketing sites with cinematic scroll effects and a11y?first patterns." />
          </div>
        </Section>

        <Section id="about" title="About Me">
          <div className="container">
            <div className="card">
              <p>
                I blend engineering and design to ship polished, performant experiences. I enjoy shaping
                systems, building component libraries, and pushing what?s possible in the browser.
              </p>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Get In Touch">
          <div className="container">
            <div className="card">
              <p>Interested in collaborating? I?m available for select projects and full?time roles.</p>
              <div className="cta">
                <a className="button primary" href="mailto:you@example.com">Email Me</a>
                <a className="button" href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
