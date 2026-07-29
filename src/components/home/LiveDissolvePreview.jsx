const PREVIEW_MESSAGES = [
  { id: 1, user: "Agent-2910", text: "Are you still there?", side: "other", delay: 0 },
  { id: 2, user: "You", text: "Yes. This deletes soon.", side: "self", delay: 1 },
  { id: 3, user: "Agent-2910", text: "Good. Nothing saved.", side: "other", delay: 2 },
  { id: 4, user: "You", text: "Exactly how it should be.", side: "self", delay: 3 },
  { id: 5, user: "Agent-2910", text: "See you never.", side: "other", delay: 4, fading: true },
];

export default function LiveDissolvePreview() {
  return (
    <div className="dissolve-preview" aria-hidden="true">
      <div className="dissolve-preview-header">
        <span className="dissolve-preview-label">Live preview</span>
        <span className="dissolve-preview-code">Room · K7M2P9</span>
      </div>

      <div className="dissolve-preview-messages">
        {PREVIEW_MESSAGES.map((msg) => (
          <div
            key={msg.id}
            className={`preview-message preview-message-${msg.side} ${
              msg.fading ? "preview-message-fading" : ""
            }`}
            style={{ animationDelay: `${msg.delay * 0.8}s` }}
          >
            <div className="preview-message-meta">
              <span>{msg.user}</span>
            </div>
            <div className="preview-message-bubble">{msg.text}</div>
          </div>
        ))}
      </div>

      <p className="dissolve-preview-caption">
        Messages fade. Rooms dissolve when ended.
      </p>
    </div>
  );
}
