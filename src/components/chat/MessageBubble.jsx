import { motion } from "framer-motion";

function getMessageOpacity(createdAt) {
  if (!createdAt?.toDate) return 1;
  const ageMs = Date.now() - createdAt.toDate().getTime();
  const fiveMin = 5 * 60 * 1000;
  if (ageMs < fiveMin) return 1;
  const fadeWindow = 10 * 60 * 1000;
  const fadeProgress = Math.min((ageMs - fiveMin) / fadeWindow, 1);
  return 1 - fadeProgress * 0.35;
}

export default function MessageBubble({ msg, isSelf, formatTime }) {
  const opacity = getMessageOpacity(msg.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`message-row ${isSelf ? "message-row-self" : "message-row-other"}`}
      style={{ opacity: Math.min(opacity, 1) }}
    >
      <div className="message-meta">
        <span className="message-author">{isSelf ? "You" : msg.username}</span>
        <span className="message-time">{formatTime(msg.createdAt)}</span>
      </div>
      <div className={`message-bubble ${isSelf ? "message-bubble-self" : "message-bubble-other"}`}>
        {msg.text}
      </div>
    </motion.div>
  );
}
