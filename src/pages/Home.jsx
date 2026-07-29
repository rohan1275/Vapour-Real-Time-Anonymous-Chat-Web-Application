import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { motion } from "framer-motion";
import { db } from "../firebase";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/ui/Button";
import LiveDissolvePreview from "../components/home/LiveDissolvePreview";

export default function Home() {
  const [roomCode, setRoomCode] = useState("");
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  const createRoom = async () => {
    if (creating) return;
    setCreating(true);
    try {
      const roomId = uuidv4().slice(0, 6).toUpperCase();
      await setDoc(doc(db, "rooms", roomId), {
        createdAt: serverTimestamp(),
      });
      navigate(`/room/${roomId}`);
    } catch (err) {
      console.error(err);
      setCreating(false);
    }
  };

  const joinRoom = (e) => {
    e?.preventDefault();
    if (!roomCode.trim()) return;
    navigate(`/room/${roomCode.toUpperCase()}`);
  };

  return (
    <div className="page-shell home-page">
      <Navbar />

      <main className="page-content">
        <section className="home-hero container">
          <motion.div
            className="home-hero-copy"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1>Chat that disappears.</h1>
            <p className="home-lead">
              Create a room, share the code, talk. When you&apos;re done, it&apos;s
              gone.
            </p>

            <div className="home-actions">
              <Button
                id="create-room-trigger"
                variant="primary"
                onClick={createRoom}
                disabled={creating}
              >
                {creating ? "Creating…" : "Create a room"}
              </Button>

              <div className="home-join">
                <label htmlFor="room-code" className="home-join-label">
                  Join with code
                </label>
                <form className="home-join-form" onSubmit={joinRoom}>
                  <input
                    id="room-code"
                    className="input-code"
                    placeholder="ABC123"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                    maxLength={6}
                    autoComplete="off"
                  />
                  <Button type="submit" variant="secondary" disabled={!roomCode.trim()}>
                    Enter
                  </Button>
                </form>
              </div>
            </div>

            <p className="home-note">
              Rooms disappear when someone ends the chat. No account required.
            </p>
          </motion.div>

          <motion.div
            className="home-hero-preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <LiveDissolvePreview />
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
