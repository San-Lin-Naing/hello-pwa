import React from 'react'

const page1 = () => {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "64px" }}>
        Hello 👋
      </h1>

      <p style={{ color: "#94a3b8",fontSize: "45px" , marginTop:"1rem" }}>
       🗿🗿 Welcome to my first Page.🗿🗿
      </p>
    </div>
  )
}

export default page1