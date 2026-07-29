import MessageBubble from "./MessageBubble";

export default function MessageList({ messages, username, formatTime, typingUser, bottomRef }) {
  return (
    <div className="chat-messages">
      {messages.length === 0 && (
        <div className="chat-empty">
          <p>Nothing here yet.</p>
          <span>Like it should be.</span>
        </div>
      )}

      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          msg={msg}
          isSelf={msg.username === username}
          formatTime={formatTime}
        />
      ))}

      {typingUser && (
        <div className="typing-row">
          <span className="typing-text">{typingUser} is typing</span>
        </div>
      )}

      <div ref={bottomRef} className="chat-scroll-anchor" />
    </div>
  );
}
