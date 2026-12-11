import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 32px",
        background: "#f3f3f45e",
        color: "white",
        borderBottom: "1px solid #334155",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{fontWeight:"bold", margin: 0, fontSize: "28px", color: "#0f172a", fontFamily:"emoji🐧🐧🐧" }}>
        Offline_Test🐧🐧🐧
      </h1>

      <nav style={{ display: "flex", gap: "15px", marginRight:"3rem"}}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "#c0b9c7" : "rgba(92, 95, 80, 0.81)",
             fontFamily: "Arial, sans-serif",fontWeight:"bold",background:"#0f172a", padding:"9px", borderRadius:"1rem"
          })}
        >
          Page 1
        </NavLink>
        <NavLink
          to="/page2"
          style={({ isActive }) => ({
            color: isActive ? "#c0b9c7" : "rgba(92, 95, 80, 0.81)",
             fontFamily: "Arial, sans-serif",fontWeight:"bold", background:"#0f172a", padding:"9px", borderRadius:"1rem"
          })}
        >
          Page 2
        </NavLink>
        <NavLink
          to="/page3"
          style={({ isActive }) => ({
            color: isActive ? "#c0b9c7" : "rgba(92, 95, 80, 0.81)",
             fontFamily: "Arial, sans-serif",fontWeight:"bold",background:"#0f172a", padding:"9px", borderRadius:"1rem"
          })}
        >
          Page 3
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;