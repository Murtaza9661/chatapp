import { useEffect, useState } from "react";
import "../App.css";
import apiHandler from "../api/http";
import { isEmpty } from "lodash";
import { getJwt } from "../utils/session";
import { formatLastSeen, getFormattedDate } from "../utils/formatters";

const Messages = ({ socket, conversation, getConversations }) => {
 const jwt = getJwt();
 const { _id: conversationId, name, isGroup } = conversation || {};
 const participants = isGroup
  ? conversation?.participants?.map(({ _id }) => _id).filter((id) => id !== jwt._id)
  : [conversation.user._id];
 const [state, setState] = useState({
  isTyping: false,
  typingUserName: "",
  messages: [],
  message: "",
  status: conversation?.user?.status,
  lastSeen: conversation?.user?.lastSeen,
 });

 useEffect(() => {
  if (!conversationId) return;

  socket.emit("join-conversation", conversationId);

  socket.emit("get-user-status", { userId: conversation?.user?._id });

  socket.on("receive-message", (msg) => setState((prev) => ({ ...prev, messages: [...prev.messages, msg] })));

  socket.on("typing", ({ user, conversationId: id }) => {
   if (id !== conversationId) return false;
   setState((prev) => ({ ...prev, isTyping: true, typingUserName: user.name }));
  });

  socket.on("stopped-typing", ({ conversationId: id }) => {
   if (id !== conversationId) return false;
   setState((prev) => ({ ...prev, isTyping: false, typingUserName: "" }));
  });

  return () => {
   socket.off("receive-message");
   socket.off("typing");
   socket.off("stopped-typing");
  };
 }, [conversationId]);

 useEffect(() => {
  socket.on("status-update", ({ userId, status, lastSeen }) => {
   if (userId !== conversation?.user?._id) return;
   setState((prev) => ({ ...prev, status, lastSeen }));
  });

  return () => socket.off("status-update");
 }, [conversationId]);

 const getMessages = async () => {
  try {
   const response = await apiHandler.get(`/messages/${conversationId}`, {
    headers: { Authorization: `Bearer ${jwt?.token || ""}` },
   });

   if (response) {
    setState((prev) => ({ ...prev, messages: response.data.body || [] }));
   } else {
    setState((prev) => ({ ...prev, messages: [] }));
   }
  } catch (error) {
   setState((prev) => ({ ...prev, messages: [] }));

   console.log("error getMessages: ", error);
  }
 };

 useEffect(() => {
  getMessages();
  setState((prev) => ({ ...prev, message: "" }));
 }, [conversationId]);

 const sendMessage = async () => {
  try {
   if (!state.message) return false;
   socket.emit("send-message", { conversationId, text: state.message });
   setState((prev) => ({ ...prev, message: "" }));
   socket.emit("created-conversation", { participants: [...participants, jwt._id] });
  } catch (error) {
   console.log("error: ", error);
  }
 };

 const handleTyping = () => socket.emit("typing-conversation", { participants, user: jwt, conversationId });

 //  useEffect(() => {
 //   socket.on("status-update", ({ userId, status, lastSeen }) => {
 //    if (userId === conversation?.user?._id) setState((prev) => ({ ...prev, status, lastSeen }));
 //    setTimeout(() => {
 //     getConversations();
 //    }, 1000);
 //   });

 //   return () => socket.off("status-update");
 //  }, []);

 return (
  <>
   <br />
   <br />
   <br />
   <div>{name}</div>
   <div>
    {!isGroup ? (state.status === "online" ? "🟢 online" : `last seen ${formatLastSeen(state.lastSeen)}`) : ""}
   </div>
   <br />
   {state.isTyping && <div>{`✏️${state.typingUserName} is typing...`}</div>}
   <div>
    {!isEmpty(state.messages) ? (
     state.messages.map(({ _id, message, createdAt, sender }) => {
      const isOwnMessage = jwt._id === sender?._id;

      return (
       <div key={_id} className={isOwnMessage ? "own-message" : "others-message"}>
        {isGroup ? isOwnMessage ? <div>You</div> : <div>{sender?.name}</div> : null}
        <div>{message}</div>
        <small>{getFormattedDate(createdAt)}</small>
       </div>
      );
     })
    ) : (
     <div>
      <br />
      No messages yet
      <div />
     </div>
    )}
   </div>
   <input
    type="text"
    value={state.message}
    onChange={(event) => {
     setState((prev) => ({ ...prev, message: event.target.value }));
     handleTyping();
    }}
    onBlur={() => socket.emit("stop-typing-conversation", { participants, user: jwt, conversationId })}
    onKeyDown={(event) => {
     if (event.key === "Enter") sendMessage();
    }}
   />
   <button onClick={sendMessage}>send</button>
  </>
 );
};

export default Messages;
