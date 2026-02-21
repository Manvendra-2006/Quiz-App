import React, {  createContext,  useState } from 'react'
import { data } from "../Data/QuizData";

export const AuthContext = createContext()
const AuthProvider = ({children}) => {    
    const [quizdata,setquizdata] = useState(data)    
  return (
 
        <AuthContext.Provider value={quizdata}>
              {children}
        </AuthContext.Provider>
      

  )
}

export default AuthProvider