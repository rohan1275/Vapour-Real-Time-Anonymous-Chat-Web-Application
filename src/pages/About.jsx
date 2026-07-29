import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const STEPS = [
  {
    num: "01",
    title: "Create a room",
    text: "You get a 6-character code. No signup, no email, no profile.",
  },
  {
    num: "02",
    title: "Share the code",
    text: "Send the code or link to whoever you want in the conversation.",
  },
  {
    num: "03",
    title: "Talk in real time",
    text: "Messages sync instantly. You'll see when someone is typing.",
  },
  {
    num: "04",
    title: "End it",
    text: "When someone ends the room, every message is deleted. Nothing stays.",
  },
];

export default function About() {
  return (
    <div className="page-shell about-page">
      <Navbar showCta={false} />

      <main className="page-content">
        <section className="about-hero container">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1>Conversations that disappear.</h1>
            <p className="about-lead">
              Vapour is a privacy-first chat platform where rooms exist only
              for as long as you need them.
            </p>
          </motion.div>
        </section>

        <section className="about-steps container">
          {STEPS.map((step, i) => (
            <motion.article
              key={step.num}
              className="about-step"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <span className="about-step-num">{step.num}</span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </div>
            </motion.article>
          ))}
        </section>

        <section className="about-closing container">
          <h2>Privacy isn&apos;t a feature. It&apos;s the foundation.</h2>
        </section>
      </main>

      <Footer />
    </div>
  );
}
