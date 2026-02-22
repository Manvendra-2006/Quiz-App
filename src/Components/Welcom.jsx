import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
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
        width: "450px",
        padding: "40px",
        backgroundColor: "white",
        borderRadius: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        textAlign: "center"
      }}>

        <h1 style={{
          fontSize: "2.5rem",
          marginBottom: "10px",
          color: "#333"
        }}>
          🎯 Welcome
        </h1>

        <p style={{
          fontSize: "1.1rem",
          color: "#666",
          marginBottom: "30px"
        }}>
          Test your knowledge and challenge yourself!
        </p>

        <Link
          to="/Welcome/Quiz"
          style={{
            textDecoration: "none",
            padding: "12px 35px",
            fontSize: "1.2rem",
            borderRadius: "10px",
            backgroundColor: "#667eea",
            color: "white",
            display: "inline-block",
            transition: "0.3s"
          }}
        >
          Start Quiz 🚀
        </Link>

      </div>

    </div>
  )
}

export default Welcome