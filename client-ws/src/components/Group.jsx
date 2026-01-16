import { useEffect, useState } from "react";
import "../App.css";
import apiHandler from "../api/http";
import { getJwt } from "../utils/session";
import { isEmpty } from "lodash";

const Group = ({ updateState, socket }) => {
 const jwt = getJwt();

 const [state, setState] = useState({ users: [], participants: [], name: "" });

 const getUsers = async () => {
  try {
   const response = await apiHandler.get("/users/group/" + jwt._id, {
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

 const addParticipant = (id) => setState((prev) => ({ ...prev, participants: [...prev.participants, id] }));
 const removeParticipant = (id) =>
  setState((prev) => ({ ...prev, participants: prev.participants.filter((p) => p !== id) }));

 const createGroup = async () => {
  try {
   if (isEmpty(state.participants) || !state.name) {
    return false;
   }
   const request = {
    name: state.name,
    isGroup: true,
    participants: [...state.participants, jwt._id],
   };
   const response = await apiHandler.post(`/conversation/${jwt._id}`, request, {
    headers: { Authorization: `Bearer ${jwt?.token || ""}` },
   });
   if (response.status === 201) {
    socket.emit("created-conversation", { participants: state.participants });
    updateState({ isNewChatClicked: false, isNewGroupClicked: false });
   }
  } catch (error) {
   console.log("error: ", error);
  }
 };

 const userNames = state.participants.map((id) => {
  return state.users.find((user) => user._id === id).name;
 });

 return (
  <>
   <br />

   <>
    <button onClick={() => updateState({ isNewChatClicked: false, isNewGroupClicked: false })}>Close Group Chat</button>

    <div>Create Group</div>

    {!isEmpty(state.users) ? (
     <div>
      <table>
       <tr className="user-table">
        <th>Name </th>
        <th>Email </th>
        <th>Add </th>
        <th>Remove </th>
       </tr>

       {state.users.map(({ _id, name, email }) => {
        return (
         <tr key={_id} className="user-table">
          <td> {name}</td>
          <td> {email}</td>
          <td>
           <button
            disabled={state.participants.includes(_id)}
            className="chat-button"
            onClick={() => addParticipant(_id)}
           >
            Add User
           </button>
          </td>
          <td>
           <button
            disabled={!state.participants.includes(_id)}
            className="chat-button"
            onClick={() => removeParticipant(_id)}
           >
            Remove User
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
    <br />

    {!isEmpty(userNames) && (
     <>
      <div>Participants</div>
      {userNames.map((name) => (
       <div>{name}</div>
      ))}
     </>
    )}

    <input
     type="text"
     value={state.name}
     onChange={(event) => setState((prev) => ({ ...prev, name: event.target.value }))}
     onKeyDown={(event) => {
      if (event.key === "Enter") {
       createGroup();
      }
     }}
    />
    <br />
    <button onClick={createGroup}>Create Group</button>
   </>
  </>
 );
};

export default Group;
