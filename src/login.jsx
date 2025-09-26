import React, { useState, useEffect, useRef, useContext } from 'react';
import { AuthContext } from './context/AuthProvider';
import axios from "./api/axios.jsx" ;
const LOGIN_URL= "/auth";

const Login = () => {
  const {setAuth} = useContext(AuthContext)
  const userRef = useRef();
  const errRef = useRef();

  const [user, setUser] = useState("");
  const [psswd, setPsswd] = useState("");
  const [errmssg, setErrorMssg] = useState("");
  const [succes, setSucces] = useState(false);
 

  useEffect(() => {
    userRef.current.focus();
  }, []);

  useEffect(() => {
    setErrorMssg("");
  }, [user, psswd]);

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
   const response = await axios.post(LOGIN_URL , 
    JSON.stringify({user , psswd}), {
headers : {
'Content-Type': 'application/json'


},
withCredentials : true ,

    }

   );
   console.log(JSON.stringify(response?.data));
   const accesToken = response?.data?.accesToken;
   const roles = response?.data?.roles;
   setAuth({user , psswd , roles , accesToken})
      setUser('');
      setPsswd('');
      setSucces(true);
    } catch (error) {
    if (!errRef?.response) {
setErrorMssg("Pas de reponse de serveur")
    } else if (errRef.response?.status === 400 ) {
      setErrorMssg("Username ou Mot de passe manquants");
    }
    else if (errRef.response?.status === 401 ) {
      setErrorMssg("Pas autorisé");
    }
    else {
      setErrorMssg("Login echoué");
    }
    errRef.current.focus();
    }
  };

  return (
    <>
      {succes ? (
        <section>
          <h2>You are logged in</h2>
          <br />
          <p>
            <a href="#">Go to home</a>
          </p>
        </section>
      ) : (
        <section>
          <p
            ref={errRef}
            className={errmssg ? "errmssg" : "offscreen"}
            aria-live="assertive"
          >
            {errmssg}
          </p>
          <h2>Sign In</h2>
          <form onSubmit={handlesubmit}>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              ref={userRef}
              id="username"
              required
              autoComplete="off"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
            <br />

            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              required
              value={psswd}
              onChange={(e) => setPsswd(e.target.value)}
            />
            <br />
            <button>Sign In</button>
          </form>

          <p>
            Need an account? <br />
            <span>
              <a href="#">Sign Up</a>
            </span>
          </p>
        </section>
      )}
    </>
  );
};

export default Login;
