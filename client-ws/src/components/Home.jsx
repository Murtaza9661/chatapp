import { useState } from "react";
import Conversations from "./Conversations";
import Users from "./Users";
import Group from "./Group";

import socket from "../utils/socket";
import AppBar from "./AppBar";

const Home = () => {
 const [state, setState] = useState({
  users: [],
  participants: [],
  isNewChatClicked: false,
  isNewGroupClicked: false,
 });
 const { isNewChatClicked, isNewGroupClicked } = state;
 const updateState = (values) => setState((prev) => ({ ...prev, ...values }));

 return (
  <>
   <AppBar />
   <br />
   <button onClick={() => updateState({ isNewChatClicked: !state.isNewChatClicked, isNewGroupClicked: false })}>
    New Chat
   </button>
   <button onClick={() => updateState({ isNewGroupClicked: !state.isNewGroupClicked, isNewChatClicked: false })}>
    New Group
   </button>
   <br />
   {isNewChatClicked ? (
    <Users updateState={updateState} socket={socket} />
   ) : isNewGroupClicked ? (
    <Group updateState={updateState} socket={socket} />
   ) : (
    <Conversations socket={socket} />
   )}
  </>
 );
};

export default Home;
