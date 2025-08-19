import React, { createContext ,useState, useContext} from 'react'
import { useNavigate } from 'react-router'
export const UserContext=createContext(null)

export const ContextProvider=({children})=>{
    const navigate=useNavigate()
    const [name,setName]=useState("")
    const [number,setNumber]=useState('')

    const [companyName,setCompanyName]=useState("")
    const [error,setError]=useState("")
    const [email, setEmail] =useState('')
    const [pass, setPass]=useState('')


 const handleLogin=()=>{
    if(!email.trim() || !pass.trim()){
      setError("Please fill in both fields");
      return;

    }
    setError("");
    navigate("/account");

  }

  const handleSignUp=()=>{
     if(!email.trim() || !pass.trim() || !number.trim() || !name.trim()  ){
      setError("Please fill the required fields");
      return;

    }
    setError("");
    navigate("/account");
  }

  return(
    <UserContext.Provider
        value={{
          email,
          setEmail,
          pass,
          setPass,
          error,
          setError,
          name,
          setName,
          number,
          setNumber,
          companyName,
          setCompanyName,
          handleLogin,
          handleSignUp
        }}
    >
        {children}
    </UserContext.Provider>
    )
}



