import React, { useContext, useRef, useState } from 'react'
import { AuthContext } from '../AuthContext/AuthProvider'


const optionStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "2px solid #ddd",
  cursor: "pointer",
  fontSize: "1.1rem",
  transition: "0.3s",
  
}
const Quiz = () => {
  const Data = useContext(AuthContext)
  const [index,setindex] = useState(0)
  const [question,setquestion] = useState(Data[index])  
  const [lock,setlock] = useState(true)
  const option1 = useRef(null)
  const option2 = useRef(null)
  const option3 = useRef(null)
  const option4 = useRef(null) // ref ka element .current hota hain 
  const [result,setresult] = useState(false)
  const [correct,setcorrect] = useState(0)
  const [wrong,setwrong] = useState(0)
  const option_array = [option1,option2,option3,option4]
  function checkAns(event,ans){
    if(lock == true){ 
      localStorage.setItem('index',JSON.stringify({id:question.id}))   
      if(ans == question.answer){        
        event.target.classList.add("correct") // .target event object mai hota hain
        setlock(false)
        setcorrect(correct+1)
      }
      else {
        event.target.classList.add("wrong")
        setlock(false)
        option_array[question.answer-1].current.classList.add("correct")
        setwrong(wrong+1)
      }
  }
}
function next(){
  if(question.id == Data.length){
    setresult(true);
  }
  
  setindex(index+1)
  setquestion(Data[index+1])
  setlock(true)
 
  option_array.map((option)=>{
    option.current.classList.remove("correct")
    option.current.classList.remove("wrong")    
  })
   
}
function restart(){
  setindex(0)
  setquestion(Data[0])
  setlock(false)
  setresult(false)
}

  // return (
  //   <div style={{ height: "100vh", width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
  //     <div style={{ height: "500px", width: "500px", border: "2px solid black", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
  //       <h1 style={{ fontSize: "2rem", fontWeight: "600" }}>Quiz</h1>
  //       <hr />
  //       {result == true ?<>
  //           <p>Correct Score : {correct}</p>
  //           <p>Wrong Score : {wrong}</p>
  //           <button onClick={restart}>Restart</button>
  //       </>:<>
  //             <h3 style={{ fontSize: "1.5rem", fontWeight: "600" }}> {question.id}. {question.question} </h3>
  //       <ul style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
  //         <li ref={option1} onClick={(event)=>checkAns(event,1)} style={{ height: "25px", width: "250px", border: "2px solid black", display: "flex", justifyContent: "flex-start", alignItems: "center", paddingLeft: "1rem", fontSize: "1.3rem" }}>{question.option1}</li>
  //         <li ref={option2} onClick={(event)=>checkAns(event,2)} style={{ height: "25px", width: "250px", border: "2px solid black", display: "flex", justifyContent: "flex-start", alignItems: "center", paddingLeft: "1rem", fontSize: "1.3rem" }}>{question.option2}</li>
  //         <li ref={option3} onClick={(event)=>checkAns(event,3)} style={{ height: "25px", width: "250px", border: "2px solid black", display: "flex", justifyContent: "flex-start", alignItems: "center", paddingLeft: "1rem", fontSize: "1.3rem" }}>{question.option3}</li>
  //         <li ref={option4} onClick={(event)=>checkAns(event,4)} style={{ height: "25px", width: "250px", border: "2px solid black", display: "flex", justifyContent: "flex-start", alignItems: "center", paddingLeft: "1rem", fontSize: "1.3rem" }}>{question.option4}</li>
  //       </ul>
  //       <button onClick={next} style={{ paddingTop: "1rem", paddingLeft: "2rem", paddingRight: "2rem", paddingBottom: "1rem", fontSize: "1.3rem" }}>Next</button>
  //       <p style={{ fontSize: "1.5rem", fontWeight: "700" }}>{question.id}of {Data.length} question</p>
  //       </>}
      
  //     </div>
  //   </div>
  // )
  return (
  <div style={{
    height: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  }}>

    <div style={{
      width: "550px",
      minHeight: "550px",
      backgroundColor: "white",
      borderRadius: "20px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      padding: "30px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <h1 style={{
        fontSize: "2.2rem",
        fontWeight: "700",
        marginBottom: "10px",
        color: "#333"
      }}>
        Quiz App
      </h1>

      <hr style={{ width: "80%", marginBottom: "20px" }} />

      {result == true ? (
        <>
          <h2 style={{ marginBottom: "15px", color: "#333" }}>🎉 Result</h2>
          <p style={{ fontSize: "1.3rem", margin: "5px 0" }}>
            ✅ Correct Score : <b>{correct}</b>
          </p>
          <p style={{ fontSize: "1.3rem", margin: "5px 0" }}>
            ❌ Wrong Score : <b>{wrong}</b>
          </p>

          <button
            onClick={restart}
            style={{
              marginTop: "20px",
              padding: "10px 30px",
              fontSize: "1.1rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#667eea",
              color: "white",
              cursor: "pointer",
              transition: "0.3s"
            }}>
            Restart
          </button>
        </>
      ) : (
        <>
          <h3 style={{
            fontSize: "1.4rem",
            marginBottom: "20px",
            textAlign: "center",
            color: "#444"
          }}>
            {question.id}. {question.question}
          </h3>

          <ul style={{
            listStyle: "none",
            padding: "0",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "15px"
          }}>

            <li ref={option1}
              onClick={(event) => checkAns(event, 1)}
              style={optionStyle}>
              {question.option1}
            </li>

            <li ref={option2}
              onClick={(event) => checkAns(event, 2)}
              style={optionStyle}>
              {question.option2}
            </li>

            <li ref={option3}
              onClick={(event) => checkAns(event, 3)}
              style={optionStyle}>
              {question.option3}
            </li>

            <li ref={option4}
              onClick={(event) => checkAns(event, 4)}
              style={optionStyle}>
              {question.option4}
            </li>

          </ul>
          
   <button
            onClick={next}
            
            style={{
              marginTop: "25px",
              padding: "10px 40px",
              fontSize: "1.2rem",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#764ba2",
              color: "white",
              cursor: "pointer",
              transition: "0.3s"
            }}>
            Next
          </button>
               
       

          <p style={{
            marginTop: "15px",
            fontSize: "1rem",
            color: "#666"
          }}>
            {question.id} of {Data.length} questions
          </p>
        </>
      )}
    </div>
  </div>
)
}

export default Quiz