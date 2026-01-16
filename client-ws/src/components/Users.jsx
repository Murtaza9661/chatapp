import { useEffect, useState } from "react";
import "../App.css";
import apiHandler from "../api/http";
import { getJwt } from "../utils/session";
import { isEmpty } from "lodash";

const Users = ({ updateState, socket }) => {
 const jwt = getJwt();
 const [state, setState] = useState({
  users: [],
  participants: [],
  isCreatingGroup: false,
 });

 const getUsers = async () => {
  try {
   const response = await apiHandler.get("/users/" + jwt._id, {
    headers: { Authorization: `Bearer ${jwt?.token || ""}` },
   });
   if (response) {
    const filteredUsers = (response?.data?.body || []).filter(({ _id }) => _id !== jwt._id);
    setState((prev) => ({ ...prev, users: filteredUsers || [] }));
   }
  } catch (error) {}
 };

 useEffect(() => {
  getUsers();
 }, []);

 const createConversation = async (_id) => {
  try {
   const participants = [_id, jwt._id];
   const request = { participants };
   const response = await apiHandler.post(`/conversation/${jwt._id}`, request, {
    headers: { Authorization: `Bearer ${jwt?.token || ""}` },
   });
   if (response.status === 201) {
    socket.emit("created-conversation", { participants });
    updateState({ isNewChatClicked: false, isNewGroupClicked: false });
   }
  } catch (error) {
   console.log("error: ", error);
  }
 };

 return (
  <>
   <button onClick={() => updateState({ isNewChatClicked: false, isNewGroupClicked: false })}>Close Chat</button>
   <div>Users</div>
   <br />
   {!isEmpty(state.users) ? (
    <div>
     <table>
      <tr className="user-table">
       <th>Name </th>
       <th>Email </th>
       <th>Chat </th>
      </tr>

      {state.users.map(({ _id, name, email }) => {
       return (
        <tr key={_id} className="user-table">
         <td> {name}</td>
         <td> {email}</td>
         <td>
          <button className="chat-button" onClick={() => createConversation(_id)}>
           chat
          </button>
         </td>
        </tr>
       );
      })}
     </table>
    </div>
   ) : (
    <div>Users list not found</div>
   )}
  </>
 );
};

export default Users;
