import { useEffect } from "react";
import { getJwt } from "../utils/session";
import { isEmpty } from "lodash";
import { useNavigate } from "react-router-dom";

const AppBar = () => {
 const jwt = getJwt();
 const navigate = useNavigate();
 useEffect(() => {
  if (isEmpty(jwt)) {
   navigate("/login");
  }
 }, []);

 return (
  <>
   <div>{jwt?.name}</div>
   <button
    onClick={() => {
     sessionStorage.clear();
     navigate("/login");
    }}
   >
    Sign Out
   </button>
   <br />
  </>
 );
};

export default AppBar;
