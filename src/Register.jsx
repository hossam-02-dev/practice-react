import React , {useRef , useState , useEffect} from 'react';
import {faCheck , faTimes , faInfoCircle} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from './api/axios';

const USER_REGEX = /^[a-zA-Z][a-zA-Z0-9-_]{3,23}$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;
const REGISTER_URL= '/register';


const Register = () => {
    const userRef = useRef();
    const errRef = useRef();
    const [user , setUser] = useState('');
    const [validname , setValidName] = useState(false);
    const [userfocus , setUserFocus] = useState(false);

    const [psswd , setPsswd] = useState('');
    const [validpsswd , setValidPsswd] = useState(false);
    const [psswdfocus , setPsswdFocus] = useState(false);

    const [matchpsswd , setMatchPasswd] = useState('');
    const [validmatch , setValidMatch] = useState(false);
    const [matchfocus , setMatchFocus] = useState(false);

    const [errmssg , setErrMssg] = useState('');
    const [succes , setSucces] = useState(false);

    useEffect(()=> {
userRef.current.focus();

    } , [])

    useEffect(()=> {
const result = USER_REGEX.test(user);
console.log(result);
console.log(user);
setValidName(result);

    } , [user])

    useEffect(()=> {
const result = PWD_REGEX.test(psswd);
console.log(result);
console.log(psswd);
setValidPsswd(result);
const match = psswd === matchpsswd ;
setValidMatch(match);

    } , [psswd , matchpsswd]);

    useEffect(()=> {
setErrMssg('');

    } ,[user,psswd , matchpsswd]);

 const  Handlesubmit = async (e)  => {
e.preventDefault();
const v1 = USER_REGEX.test(user);
const v2 = PWD_REGEX.test(psswd);
if (!v1 || !v2) {
setErrMssg("infos invalides");
return;
}

try {
const res = await axios.post(REGISTER_URL , 
    JSON.stringify({user , psswd}), {
        headers : {"Content-Type" :"application/json"},
        withCredentials : true ,
 }
)
console.log(res.data);
console.log(res.accesToken);
console.log(JSON.stringify(res));
setSucces(true);

} catch(err) {
if (!err?.res) {
setErrMssg("Pas de reponse de serveur");

}
if (err.res?.status === 409) {
    setErrMssg("Nom déjà existant");
}
errRef.current.focus();
}




 }  
  return (
<>
{succes ? (
    <section>
<h1>succes !</h1>
<p>
<a href="#">Sign In</a>
</p>
</section>
) : (
    
    <section>
      <p ref={errRef} className= {errmssg ? "errmssg" : "offscreen"} aria-live='assertive'>{errmssg}  </p>
      <h1>Register</h1>

      <form onSubmit={Handlesubmit}>
<label htmlFor="username">Username :
<span className= {validname && user ? "valid" : "hide" }>
   

   <FontAwesomeIcon  icon={faCheck} />
</span>

<span className = {validname || !user ? "hide" : "invalid" }>
<FontAwesomeIcon icon={faTimes} />

</span>



</label>
<input
 type="text"
 ref={userRef}
 required
 onChange={(e)=> setUser(e.target.value)}
 id="username"
 autoComplete='off'
 aria-invalid = {validname ? "false" : "true"}
aria-describedby='uidnote'
onFocus={()=>setUserFocus(true)}
onBlur={()=> setUserFocus(false)}
 
 />

 <p id='uidnote' className= {userfocus && user && !validname ? "instructions" : "offscreen"}>
 <FontAwesomeIcon icon={faInfoCircle} />
de 4 à 24 caractères <br />
doit commencer avec une lettre <br />

 </p>
<label htmlFor="password">
Password : 
<span className= {validpsswd && psswd ? "valid" : "hide"}>
   <FontAwesomeIcon  icon={faCheck} />
</span>

<span className= {validpsswd || !psswd ? "hide" : "invalid"}>
    <FontAwesomeIcon icon={faTimes} />

</span>

</label>
<input type="password"
 id='password'
  required
 
   onChange={(e)=>setPsswd(e.target.value)}
   aria-invalid  = {validpsswd ? "false" : "true"}
   aria-describedby='pwdnote'
   onFocus={(e)=> setPsswdFocus(true)}
   onBlur = {(e)=> setMatchPasswd(false)}
   />
   <p id='pwdnote' className= {psswdfocus && !validpsswd ? "instructions" : "offscreen"}>

     <FontAwesomeIcon icon={faInfoCircle} />
de 8 à 24 caractéres <br />
doit inclure une miniscule , une majiscule , un nombre et un caractére special <br />
   </p>
   <label htmlFor="confirmpsswd">Confirmer :

<span className= {validmatch && matchpsswd ? "valid" : "hide"}>
<FontAwesomeIcon icon={faCheck} />
</span>

<span className= {validmatch || !matchpsswd ? "hide" : "invalid"}>
<FontAwesomeIcon icon={faTimes} />

</span>

   </label>
   <input type="password"
   required
   id="confirmpsswd"
    aria-describedby='confirmnote'
      aria-invalid  = {validmatch ? "false" : "true"}
   onFocus={(e)=> setMatchFocus(true)}
   onBlur={(e)=> setMatchFocus(false)}
   />
    <p id='confirmnote' className= {matchpsswd && !validmatch ? "instructions" : "offscreen"}>

     <FontAwesomeIcon icon={faInfoCircle} />
de 8 à 24 caractéres <br />
doit inclure une miniscule , une majiscule , un nombre et un caractére special <br />
   </p>

<button disabled = {!validname || !validmatch || !validpsswd ? true : false }>Sign Up</button>
      </form>
      <p>
already registred ? <br />

<span className="line">

<a href="#"> Sign In  </a>

</span>
      </p>
    </section>
)}
    </>
)
  

}

export default Register
