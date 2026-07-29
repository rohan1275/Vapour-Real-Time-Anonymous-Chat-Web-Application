import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";

export default function ChatHeader({
  roomId,
  username,
  onEndRoom,
  onCopyLink,
  copied,
}) {
  const navigate = useNavigate();

  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <button
          type="button"
          className="chat-back-btn"
          onClick={() => navigate("/")}
          aria-label="Back to home"
        >
          ←
        </button>
        <div className="chat-room-info">
          <span className="chat-room-label">Room</span>
          <span className="chat-room-code">{roomId}</span>
        </div>
      </div>

      <div className="chat-header-right">
        <span className="chat-username">{username}</span>
        <Button
          variant="ghost-dark"
          className="chat-copy-btn"
          onClick={onCopyLink}
        >
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button variant="danger" onClick={onEndRoom}>
          End room
        </Button>
      </div>
    </header>
  );
}
