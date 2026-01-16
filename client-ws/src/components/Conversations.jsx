import { useEffect, useState } from "react";
import "../App.css";
import apiHandler from "../api/http";
import { isEmpty } from "lodash";
import { getJwt } from "../utils/session";
import Messages from "./Messages";
import { getFormattedDate } from "../utils/formatters";

const Conversations = ({ socket }) => {
 const jwt = getJwt();
 const [state, setState] = useState({ conversations: [], conversation: {} });

 const getConversations = async () => {
  try {
   if (jwt?._id) {
    const response = await apiHandler.get(`/conversations/${jwt?._id}`, {
     headers: { Authorization: `Bearer ${jwt?.token || ""}` },
    });
    if (response) {
     setState((prev) => ({ ...prev, conversations: response?.data?.body || [] }));
    }
   }
  } catch (error) {
   setState((prev) => ({ ...prev, conversations: [] }));
  }
 };

 useEffect(() => {
  getConversations();
 }, []);

 useEffect(() => {
  socket.on("fetch-conversations", getConversations);

  return () => {
   socket.off("fetch-conversations");
  };
 }, []);

 return (
  <>
   <section>
    <div>Conversations</div>
    <div>
     {!isEmpty(state.conversations) ? (
      state.conversations.map((conversation = {}) => {
       const { _id, name, lastMessage } = conversation;

       return (
        <div key={_id}>
         <button onClick={() => setState((prev) => ({ ...prev, conversation }))}>{name}</button>
         <div>{lastMessage?.message}</div>
         <small>{lastMessage?.createdAt ? getFormattedDate(lastMessage.createdAt) : ""}</small>
         <br />
        </div>
       );
      })
     ) : (
      <>
       <br />
       No conversation created
      </>
     )}
    </div>
   </section>

   {!isEmpty(state.conversation) && (
    <aside>
     <Messages socket={socket} conversation={state.conversation} getConversations={getConversations} />
    </aside>
   )}
  </>
 );
};

export default Conversations;
