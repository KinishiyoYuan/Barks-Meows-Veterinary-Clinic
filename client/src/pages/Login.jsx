import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const API = "http://localhost:5000/api"

export default function Login() {
  const navigate = useNavigate()
  const [tab, setTab] = useState("login")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const [regData, setRegData] = useState({ first_name: "", last_name: "", email: "", phone: "", password: "" })

  const handleLogin = async () => {
    setError(""); setLoading(true)
    try {
      const res = await axios.post(`${API}/auth/login`, loginData)
      localStorage.setItem("token", res.data.token)
      localStorage.setItem("user", JSON.stringify(res.data.user))
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed")
    } finally { setLoading(false) }
  }

  const handleRegister = async () => {
    setError(""); setLoading(true)
    try {
      await axios.post(`${API}/auth/register`, regData)
      setTab("login")
      setError("Registered! Please log in.")
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed")
    } finally { setLoading(false) }
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.icon}>??</div>
        <h2 style={s.title}>Barks & Meows</h2>
        <p style={s.sub}>Pet Owner Portal</p>
        <div style={s.tabs}>
          <button style={{...s.tab, ...(tab==="login" ? s.tabActive : {})}} onClick={() => setTab("login")}>Log In</button>
          <button style={{...s.tab, ...(tab==="signup" ? s.tabActive : {})}} onClick={() => setTab("signup")}>Sign Up</button>
        </div>
        {error && <p style={s.error}>{error}</p>}
        {tab === "login" ? (
          <div>
            <input style={s.input} placeholder="Email" type="email"
              onChange={e => setLoginData({...loginData, email: e.target.value})} />
            <input style={s.input} placeholder="Password" type="password"
              onChange={e => setLoginData({...loginData, password: e.target.value})} />
            <button style={s.btn} onClick={handleLogin} disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>
          </div>
        ) : (
          <div>
            <div style={s.row}>
              <input style={s.input} placeholder="First Name"
                onChange={e => setRegData({...regData, first_name: e.target.value})} />
              <input style={s.input} placeholder="Last Name"
                onChange={e => setRegData({...regData, last_name: e.target.value})} />
            </div>
            <input style={s.input} placeholder="Email" type="email"
              onChange={e => setRegData({...regData, email: e.target.value})} />
            <input style={s.input} placeholder="Phone" type="tel"
              onChange={e => setRegData({...regData, phone: e.target.value})} />
            <input style={s.input} placeholder="Password" type="password"
              onChange={e => setRegData({...regData, password: e.target.value})} />
            <button style={s.btn} onClick={handleRegister} disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </button>
          </div>
        )}
        <p style={{textAlign:"center", marginTop:16, fontSize:13, color:"#7C5C3A"}}>
          <a href="/" style={{color:"#C83232", fontWeight:700}}>? Back to Home</a>
        </p>
      </div>
    </div>
  )
}

const s = {
  page: { minHeight:"100vh", background:"#FAF6EF", display:"flex", alignItems:"center", justifyContent:"center", padding:20, fontFamily:"Nunito, sans-serif" },
  card: { background:"#fff", borderRadius:20, padding:36, width:"100%", maxWidth:440, boxShadow:"0 16px 48px rgba(0,0,0,.1)" },
  icon: { fontSize:40, textAlign:"center", marginBottom:8 },
  title: { fontFamily:"Fredoka One, cursive", fontSize:28, color:"#2B1D0E", textAlign:"center", margin:"0 0 4px" },
  sub: { fontSize:13, color:"#7C5C3A", textAlign:"center", marginBottom:24 },
  tabs: { display:"flex", borderBottom:"2px solid #D9C9A8", marginBottom:20 },
  tab: { flex:1, padding:12, textAlign:"center", fontWeight:800, fontSize:14, color:"#7C5C3A", background:"none", border:"none", borderBottom:"3px solid transparent", marginBottom:-2, cursor:"pointer" },
  tabActive: { color:"#C83232", borderBottomColor:"#C83232" },
  input: { width:"100%", padding:"12px 14px", border:"2px solid #D9C9A8", borderRadius:10, fontFamily:"Nunito,sans-serif", fontSize:14, color:"#2B1D0E", background:"#FAF6EF", marginBottom:12, boxSizing:"border-box", outline:"none" },
  btn: { width:"100%", padding:14, background:"#C83232", color:"#fff", border:"none", borderRadius:10, fontFamily:"Nunito,sans-serif", fontWeight:800, fontSize:15, cursor:"pointer", marginTop:4 },
  row: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 },
  error: { background:"#FFF0F0", border:"1px solid #C83232", color:"#C83232", borderRadius:8, padding:"10px 14px", fontSize:13, fontWeight:700, marginBottom:12 }
}
