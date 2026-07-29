import Button from "../ui/Button";

export default function ChatComposer({
  message,
  setMessage,
  onSend,
  onTyping,
  disabled,
}) {
  return (
    <div className="chat-composer">
      <form className="chat-composer-form" onSubmit={onSend}>
        <input
          type="text"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            onTyping();
          }}
          placeholder="Write a message…"
          disabled={disabled}
          autoFocus
        />
        <Button type="submit" variant="primary-dark" disabled={disabled || !message.trim()}>
          Send
        </Button>
      </form>
    </div>
  );
}
