import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiHandler from "../api/http";

const SignUp = () => {
 const navigate = useNavigate();
 const [state, setState] = useState({ name: "", email: "", password: "", errorMessage: "" });

 const handleSubmit = async (event) => {
  try {
   event.preventDefault();
   if (!state.name || !state.email || !state.password) return false;

   const response = await apiHandler.post("/signup", state);
   if (response) {
    navigate("/login");
   }
  } catch (error) {
   console.log("error: ", error);
   setState((prev) => ({ ...prev, errorMessage: error?.response?.data?.message }));
  }
 };

 return (
  <form onSubmit={handleSubmit}>
   <label>Name : </label>
   <input
    type="text"
    value={state.name}
    onChange={(event) => {
     setState((prev) => ({ ...prev, name: event.target.value }));
    }}
   />
   <br />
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
   <button type="submit"> SignUp</button>
   <br />
   Already have an account <a onClick={() => navigate("/login")}>Login</a>
  </form>
 );
};

export default SignUp;
