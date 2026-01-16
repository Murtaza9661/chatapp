import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import apiHandler from "../api/http";
import { setJwt } from "../utils/session";

const Login = () => {
 const navigate = useNavigate();
 const [state, setState] = useState({ email: "", password: "", errorMessage: "" });

 const handleSubmit = async (event) => {
  try {
   event.preventDefault();
   if (!state.email || !state.password) return false;
   const response = await apiHandler.post("/login", state);
   console.log("response: ", response);
   if (response) {
    navigate("/");
    setJwt(response.data.body);
   }
  } catch (error) {
   console.log("error: ", error);
   setState((prev) => ({ ...prev, errorMessage: error?.response?.data?.message }));
  }
 };
 return (
  <form onSubmit={handleSubmit}>
   <label>Email : </label>
   <input
    type="text"
    value={state.email}
    onChange={(event) => {
     setState((prev) => ({ ...prev, email: event.target.value }));
    }}
   />
   <br />
   <label>Password : </label>
   <input
    type="password"
    value={state.password}
    onChange={(event) => {
     setState((prev) => ({ ...prev, password: event.target.value }));
    }}
   />
   <br />
   <div style={{ color: "red" }}>{state.errorMessage}</div>
   <button type="submit"> Login</button>
   <br />
   Don't have an account <a onClick={() => navigate("/signup")}>SignUp</a>
  </form>
 );
};

export default Login;
