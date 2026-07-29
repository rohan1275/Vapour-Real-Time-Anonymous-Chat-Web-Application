import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function Contact() {
  return (
    <div className="page-shell contact-page">
      <Navbar showCta={false} />

      <main className="page-content">
        <section className="contact-section container">
          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1>Get in touch</h1>
            <p className="contact-lead">
              Support, feedback, collaboration, or just saying hello — I&apos;m
              open to it.
            </p>

            <div className="contact-email-block">
              <span className="contact-label">Email</span>
              <a href="mailto:misharohan1275@gmail.com" className="contact-email">
                misharohan1275@gmail.com
              </a>
            </div>

            <div className="contact-social">
              <a
                href="https://github.com/rohan1275"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <span className="contact-divider">·</span>
              <a
                href="https://www.linkedin.com/in/rohanmishra12"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <span className="contact-divider">·</span>
              <a
                href="https://instagram.com/rohan_1275"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
