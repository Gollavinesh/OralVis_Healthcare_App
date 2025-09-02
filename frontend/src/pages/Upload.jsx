import React, { useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function Upload() {
  const [form, setForm] = useState({
    patientName: '',
    patientId: '',
    scanType: 'RGB',
    region: 'Frontal'
  })
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState('')

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMsg('')
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (file) fd.append('image', file)
      const token = localStorage.getItem('token')
      const res = await axios.post(`${API}/api/scans`, fd, {
        headers: { Authorization: 'Bearer ' + token }
      })
      setMsg('Uploaded successfully. ID: ' + res.data.id)
      setForm({ patientName: '', patientId: '', scanType: 'RGB', region: 'Frontal' })
      setFile(null)
    } catch (e) {
      setMsg(e.response?.data?.error || 'Upload failed')
    }
  }

  return (
    <div style={{padding:16, maxWidth:560}}>
      <h2>Technician – Upload Scan</h2>
      <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:10}}>
        <label>Patient Name
          <input name="patientName" value={form.patientName} onChange={updateField} required />
        </label>
        <label>Patient ID
          <input name="patientId" value={form.patientId} onChange={updateField} required />
        </label>
        <label>Scan Type
          <select name="scanType" value={form.scanType} onChange={updateField}>
            <option>RGB</option>
          </select>
        </label>
        <label>Region
          <select name="region" value={form.region} onChange={updateField}>
            <option>Frontal</option>
            <option>Upper Arch</option>
            <option>Lower Arch</option>
          </select>
        </label>
        <label>Scan Image (JPG/PNG)
          <input type="file" accept="image/png,image/jpeg" onChange={e=>setFile(e.target.files?.[0] || null)} required />
        </label>
        <button type="submit">Upload</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  )
}
