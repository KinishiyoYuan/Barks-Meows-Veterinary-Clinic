import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const API = "http://localhost:5000/api"

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [pets, setPets] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [newPet, setNewPet] = useState({ name: "", species: "dog", breed: "", birthdate: "", sex: "male" })
  const token = localStorage.getItem("token")

  useEffect(() => {
    if (!token) { navigate("/login"); return }
    const stored = localStorage.getItem("user")
    if (stored) setUser(JSON.parse(stored))
    fetchPets()
  }, [])

  const fetchPets = async () => {
    try {
      const res = await axios.get(`${API}/pets`, { headers: { Authorization: `Bearer ${token}` } })
      setPets(res.data)
    } catch { setError("Failed to load pets") }
    finally { setLoading(false) }
  }

  const handleAddPet = async () => {
    try {
      await axios.post(`${API}/pets`, newPet, { headers: { Authorization: `Bearer ${token}` } })
      setShowModal(false)
      setNewPet({ name: "", species: "dog", breed: "", birthdate: "", sex: "male" })
      fetchPets()
    } catch (err) { setError(err.response?.data?.message || "Failed to add pet") }
  }

  const handleDelete = async (id) => {
    if (!confirm("Remove this pet?")) return
    try {
      await axios.delete(`${API}/pets/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      fetchPets()
    } catch { setError("Failed to delete pet") }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/")
  }

  return (
    <div style={s.page}>
      <div style={s.nav}>
        <span style={s.logo}>?? Barks & Meows</span>
        <div style={s.navRight}>
          <span style={s.welcome}>Hi, {user?.first_name}!</span>
          <button style={s.logoutBtn} onClick={handleLogout}>Log Out</button>
        </div>
      </div>
      <div style={s.content}>
        <div style={s.header}>
          <div>
            <h2 style={s.heading}>My Pets</h2>
            <p style={s.sub}>Manage your furry family members</p>
          </div>
          <button style={s.addBtn} onClick={() => setShowModal(true)}>+ Add Pet</button>
        </div>
        {error && <p style={s.error}>{error}</p>}
        {loading ? (
          <p style={s.empty}>Loading...</p>
        ) : pets.length === 0 ? (
          <div style={s.emptyBox}>
            <div style={{fontSize:48}}>??</div>
            <p style={s.emptyText}>No pets yet — add your first one!</p>
          </div>
        ) : (
          <div style={s.grid}>
            {pets.map(pet => (
              <div key={pet.id} style={s.card}>
                <div style={s.petIcon}>
                  {pet.species==="dog"?"??":pet.species==="cat"?"??":pet.species==="bird"?"??":"??"}
                </div>
                <div style={s.petInfo}>
                  <h3 style={s.petName}>{pet.name}</h3>
                  <p style={s.petDetail}>{pet.breed || pet.species} • {pet.sex}</p>
                  {pet.birthdate && <p style={s.petDetail}>?? {new Date(pet.birthdate).toLocaleDateString()}</p>}
                </div>
                <button style={s.deleteBtn} onClick={() => handleDelete(pet.id)}>?</button>
              </div>
            ))}
          </div>
        )}
      </div>
      {showModal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={s.modalTitle}>Add a Pet ??</h3>
            <input style={s.input} placeholder="Pet Name *" value={newPet.name}
              onChange={e => setNewPet({...newPet, name: e.target.value})} />
            <div style={s.row}>
              <select style={s.input} value={newPet.species}
                onChange={e => setNewPet({...newPet, species: e.target.value})}>
                <option value="dog">Dog ??</option>
                <option value="cat">Cat ??</option>
                <option value="bird">Bird ??</option>
                <option value="other">Other ??</option>
              </select>
              <select style={s.input} value={newPet.sex}
                onChange={e => setNewPet({...newPet, sex: e.target.value})}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <input style={s.input} placeholder="Breed (optional)" value={newPet.breed}
              onChange={e => setNewPet({...newPet, breed: e.target.value})} />
            <input style={s.input} type="date" value={newPet.birthdate}
              onChange={e => setNewPet({...newPet, birthdate: e.target.value})} />
            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              <button style={s.addBtn} onClick={handleAddPet}>Add Pet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const s = {
  page: { minHeight:"100vh", background:"#FAF6EF", fontFamily:"Nunito, sans-serif" },
  nav: { background:"#fff", padding:"16px 32px", display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:"0 2px 8px rgba(0,0,0,.06)" },
  logo: { fontFamily:"Fredoka One, cursive", fontSize:22, color:"#C83232" },
  navRight: { display:"flex", alignItems:"center", gap:16 },
  welcome: { fontSize:14, fontWeight:700, color:"#7C5C3A" },
  logoutBtn: { padding:"8px 16px", background:"none", border:"2px solid #C83232", color:"#C83232", borderRadius:8, fontWeight:800, cursor:"pointer", fontSize:13 },
  content: { maxWidth:800, margin:"0 auto", padding:32 },
  header: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 },
  heading: { fontFamily:"Fredoka One, cursive", fontSize:28, color:"#2B1D0E", margin:0 },
  sub: { color:"#7C5C3A", fontSize:14, margin:"4px 0 0" },
  addBtn: { padding:"12px 20px", background:"#C83232", color:"#fff", border:"none", borderRadius:10, fontWeight:800, fontSize:14, cursor:"pointer" },
  error: { background:"#FFF0F0", border:"1px solid #C83232", color:"#C83232", borderRadius:8, padding:"10px 14px", fontSize:13, fontWeight:700, marginBottom:16 },
  emptyBox: { textAlign:"center", padding:"60px 20px" },
  emptyText: { color:"#7C5C3A", fontSize:16, marginTop:12 },
  empty: { textAlign:"center", color:"#7C5C3A", padding:40 },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:16 },
  card: { background:"#fff", borderRadius:16, padding:20, display:"flex", alignItems:"center", gap:14, boxShadow:"0 4px 16px rgba(0,0,0,.06)", position:"relative" },
  petIcon: { fontSize:36 },
  petInfo: { flex:1 },
  petName: { margin:0, fontFamily:"Fredoka One, cursive", fontSize:18, color:"#2B1D0E" },
  petDetail: { margin:"2px 0 0", fontSize:13, color:"#7C5C3A" },
  deleteBtn: { background:"none", border:"none", color:"#ccc", fontSize:16, cursor:"pointer", padding:4 },
  overlay: { position:"fixed", inset:0, background:"rgba(0,0,0,.4)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100 },
  modal: { background:"#fff", borderRadius:20, padding:32, width:"100%", maxWidth:420, boxShadow:"0 24px 64px rgba(0,0,0,.15)" },
  modalTitle: { fontFamily:"Fredoka One, cursive", fontSize:22, color:"#2B1D0E", margin:"0 0 20px" },
  input: { width:"100%", padding:"12px 14px", border:"2px solid #D9C9A8", borderRadius:10, fontFamily:"Nunito, sans-serif", fontSize:14, color:"#2B1D0E", background:"#FAF6EF", marginBottom:12, boxSizing:"border-box", outline:"none" },
  row: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 },
  modalBtns: { display:"flex", gap:12, marginTop:4 },
  cancelBtn: { flex:1, padding:12, background:"#F5EFE6", color:"#7C5C3A", border:"none", borderRadius:10, fontWeight:800, fontSize:14, cursor:"pointer" },
}
