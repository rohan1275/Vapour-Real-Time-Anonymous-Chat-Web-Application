import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { motion } from "framer-motion";
import { db } from "../firebase";
import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import ChatComposer from "../components/chat/ChatComposer";

export default function Room() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const bottomRef = useRef(null);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [username] = useState(
    () => "Agent-" + Math.floor(Math.random() * 9000 + 1000)
  );
  const [typingUser, setTypingUser] = useState(null);
  const [dissolving, setDissolving] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const roomRef = doc(db, "rooms", roomId);

    const checkRoom = async () => {
      const roomSnap = await getDoc(roomRef);
      if (!roomSnap.exists()) {
        alert("This room does not exist or has already been deleted.");
        navigate("/");
      }
    };

    checkRoom();

    const q = query(
      collection(db, "rooms", roomId, "messages"),
      orderBy("createdAt")
    );

    const unsubscribeRoom = onSnapshot(roomRef, (snap) => {
      if (!snap.exists()) {
        navigate("/");
        return;
      }
      const data = snap.data();
      if (data.typing && data.typing !== username) {
        setTypingUser(data.typing);
      } else {
        setTypingUser(null);
      }
    });

    const unsubscribeMessages = onSnapshot(q, (snapshot) => {
      setMessages(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      );
    });

    return () => {
      unsubscribeRoom();
      unsubscribeMessages();
    };
  }, [roomId, navigate, username]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  const handleTyping = async () => {
    const roomRef = doc(db, "rooms", roomId);
    await updateDoc(roomRef, { typing: username }).catch(() => {});

    setTimeout(async () => {
      await updateDoc(roomRef, { typing: null }).catch(() => {});
    }, 2000);
  };

  const sendMessage = async (e) => {
    e?.preventDefault();
    if (!message.trim()) return;

    const msgText = message;
    setMessage("");

    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text: msgText,
      username,
      createdAt: serverTimestamp(),
    });

    await updateDoc(doc(db, "rooms", roomId), { typing: null }).catch(() => {});
  };

  const endChat = async () => {
    setDissolving(true);

    setTimeout(async () => {
      try {
        const messagesRef = collection(db, "rooms", roomId, "messages");
        const snapshot = await getDocs(messagesRef);

        for (const msg of snapshot.docs) {
          await deleteDoc(msg.ref);
        }

        await deleteDoc(doc(db, "rooms", roomId));
      } catch (err) {
        console.error(err);
      } finally {
        navigate("/");
      }
    }, 1200);
  };

  const copyLink = async () => {
    const url = `${window.location.origin}/room/${roomId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp?.toDate) return "";
    return timestamp.toDate().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      className={`room-page ${dissolving ? "room-dissolving" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <ChatHeader
        roomId={roomId}
        username={username}
        onEndRoom={endChat}
        onCopyLink={copyLink}
        copied={copied}
      />

      <main className="chat-main">
        <MessageList
          messages={messages}
          username={username}
          formatTime={formatTime}
          typingUser={typingUser}
          bottomRef={bottomRef}
        />
        <ChatComposer
          message={message}
          setMessage={setMessage}
          onSend={sendMessage}
          onTyping={handleTyping}
          disabled={dissolving}
        />
      </main>
    </motion.div>
  );
}
