import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteItem, listAll, saveItem, uploadMedia } from '../../lib/portfolioApi'
import { supabase } from '../../lib/supabaseClient'

const configs = {
  projects: { label: 'Projects', bucket: 'project-images', media: 'image_path', fields: [['title', 'Title'], ['description', 'Description'], ['badge', 'Badge'], ['number', 'Number'], ['github_url', 'GitHub URL'], ['demo_url', 'Demo URL'], ['tech_tags', 'Tech tags, comma separated']] },
  certificates: { label: 'Certificates', bucket: 'certificate-files', media: 'image_path', fields: [['title', 'Title'], ['issuer', 'Issuer'], ['description', 'Description']] },
  internships: { label: 'Internships', bucket: 'internship-files', media: null, fields: [['organization', 'Organization'], ['role', 'Role'], ['duration', 'Duration'], ['description', 'Description'], ['skills', 'Skills, comma separated'], ['technologies', 'Technologies, comma separated']] },
}

const blank = (type) => Object.fromEntries(configs[type].fields.map(([key]) => [key, '']))
const required = ['title', 'description', 'organization', 'role', 'issuer']

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [type, setType] = useState('projects')
  const [items, setItems] = useState([])
  const [form, setForm] = useState(blank('projects'))
  const [editing, setEditing] = useState(null)
  const [file, setFile] = useState(null)
  const [state, setState] = useState({ loading: true, saving: false, error: '' })
  const config = configs[type]

  const load = async () => {
    setState((current) => ({ ...current, loading: true, error: '' }))
    try { setItems(await listAll(type)) } catch (error) { setState((current) => ({ ...current, error: error.message || 'Unable to load records.' })) } finally { setState((current) => ({ ...current, loading: false })) }
  }
  useEffect(() => { setForm(blank(type)); setEditing(null); setFile(null); load() }, [type])

  const edit = (item) => { setEditing(item.id); setForm(Object.fromEntries(config.fields.map(([key]) => [key, Array.isArray(item[key]) ? item[key].join(', ') : item[key] || '']))); setFile(null) }
  const submit = async (event) => {
    event.preventDefault()
    if (config.fields.some(([key]) => required.includes(key) && !String(form[key]).trim())) { setState((current) => ({ ...current, error: 'Complete all required fields.' })); return }
    setState((current) => ({ ...current, saving: true, error: '' }))
    try {
      const values = { ...form, is_published: Boolean(form.is_published), sort_order: Number(form.sort_order || 0) }
      for (const key of ['tech_tags', 'skills', 'technologies']) if (key in values) values[key] = form[key].split(',').map((value) => value.trim()).filter(Boolean)
      if (file) {
        if (!['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type) || file.size > 10 * 1024 * 1024) throw new Error('Use a JPG, PNG, WebP, or PDF file up to 10 MB.')
        const { data } = await supabase.auth.getUser()
        const mediaField = file.type === 'application/pdf' ? 'document_path' : (config.media || 'image_path')
        values[mediaField] = await uploadMedia(config.bucket, file, data.user.id, editing)
      }
      await saveItem(type, values, editing); setForm(blank(type)); setEditing(null); setFile(null); await load()
    } catch (error) { setState((current) => ({ ...current, error: error.message || 'Unable to save record.' })) } finally { setState((current) => ({ ...current, saving: false })) }
  }
  const remove = async (item) => { if (!window.confirm('Delete this item? This cannot be undone.')) return; try { await deleteItem(type, item.id); await load() } catch (error) { setState((current) => ({ ...current, error: error.message || 'Unable to delete record.' })) } }
  const logout = async () => { await supabase?.auth.signOut(); navigate('/', { replace: true }) }

  return <main className="min-h-screen bg-black text-white p-6 md:p-12"><div className="max-w-6xl mx-auto">
    <header className="flex flex-wrap justify-between gap-4 mb-10"><div><p className="text-xs tracking-[0.3em] text-[#bfeaf7] uppercase mb-3">Portfolio CMS</p><h1 className="text-4xl font-black">Admin Dashboard</h1></div><button onClick={logout} className="border border-white/40 px-4 py-2 font-semibold">Log out</button></header>
    <div className="flex flex-wrap gap-2 mb-8">{Object.entries(configs).map(([key, value]) => <button key={key} onClick={() => setType(key)} className={`px-4 py-2 border ${type === key ? 'bg-[#bfeaf7] text-[#063b57]' : 'border-white/30'}`}>{value.label}</button>)}</div>
    {state.error && <p role="alert" className="border border-red-400/60 text-red-200 p-3 mb-6">{state.error}</p>}
    <form onSubmit={submit} className="border border-white/20 p-6 mb-10 grid gap-4 md:grid-cols-2">{config.fields.map(([key, label]) => <label key={key} className="flex flex-col gap-2 text-sm"><span>{label}</span><input required={required.includes(key)} value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="bg-transparent border border-white/30 p-3" /></label>)}<label className="flex items-center gap-3"><input type="checkbox" checked={form.is_published === true} onChange={(event) => setForm({ ...form, is_published: event.target.checked })} /> Published</label><label className="flex flex-col gap-2 text-sm"><span>Image or PDF</span><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} /></label><div className="flex gap-3 md:col-span-2"><button disabled={state.saving} className="bg-[#bfeaf7] text-[#063b57] px-5 py-3 font-bold">{state.saving ? 'Saving...' : editing ? 'Update' : 'Add'}</button>{editing && <button type="button" onClick={() => { setEditing(null); setForm(blank(type)) }} className="border border-white/40 px-5">Cancel</button>}</div></form>
    {state.loading ? <p>Loading...</p> : <div className="grid gap-3">{items.map((item) => <div key={item.id} className="border border-white/20 p-4 flex justify-between gap-4"><span>{item.title || item.organization} <small className="text-white/60">{item.is_published ? 'Published' : 'Draft'}</small></span><span className="flex gap-2"><button onClick={() => edit(item)} className="border border-white/30 px-3 py-1">Edit</button><button onClick={() => remove(item)} className="border border-red-300/60 text-red-200 px-3 py-1">Delete</button></span></div>)}</div>}
  </div></main>
}

export default AdminDashboard
