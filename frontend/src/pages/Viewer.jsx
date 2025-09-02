import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function Viewer() {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get(`${API}/api/scans`, {
          headers: { Authorization: 'Bearer ' + token }
        })
        setRows(res.data)
      } catch (e) {
        setError(e.response?.data?.error || 'Failed to load')
      }
    }
    load()
  }, [])

  return (
    <div style={{padding:16}}>
      <h2>Dentist – Scan Viewer</h2>
      {error && <div style={{color:'red'}}>{error}</div>}
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:12}}>
        {rows.map(r => (
          <div key={r.id} style={{border:'1px solid #ddd', borderRadius:8, padding:12}}>
            <img src={r.image_url} alt="thumb" style={{width:'100%', height:160, objectFit:'cover', borderRadius:8}} />
            <div style={{marginTop:8}}>
              <div><b>Patient:</b> {r.patient_name} ({r.patient_id})</div>
              <div><b>Type:</b> {r.scan_type}</div>
              <div><b>Region:</b> {r.region}</div>
              <div><b>Date:</b> {new Date(r.uploaded_at).toLocaleString()}</div>
            </div>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <a href={`${API}/api/scans/${r.id}/image`} target="_blank">View Full Image</a>
              <a href={`${API}/api/scans/${r.id}/report`} target="_blank">PDF Report</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
