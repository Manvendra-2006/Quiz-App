import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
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
        width: "500px",
        padding: "50px",
        backgroundColor: "white",
        borderRadius: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        textAlign: "center"
      }}>

        <h1 style={{
          fontSize: "2.8rem",
          marginBottom: "15px",
          color: "#333"
        }}>
          🏠 Home Page
        </h1>

        <p style={{
          fontSize: "1.1rem",
          color: "#666",
          marginBottom: "35px"
        }}>
          Welcome to the Quiz Application.  
          Click below to begin your journey!
        </p>

        <Link
          to="/Welcome"
          style={{
            textDecoration: "none",
            padding: "12px 40px",
            fontSize: "1.2rem",
            borderRadius: "10px",
            backgroundColor: "#764ba2",
            color: "white",
            display: "inline-block",
            transition: "0.3s"
          }}
        >
          Go To Quiz App 🚀
        </Link>

      </div>

    </div>
  )
}

export default Home