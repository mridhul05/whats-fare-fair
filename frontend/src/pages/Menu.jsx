import { useEffect, useState } from 'react';
import api from '../api.js';

const empty = { name: '', description: '', price: '', category: 'Main Course', veg: true };
const categories = ['Starter', 'Main Course', 'Dessert', 'Beverage', 'Other'];

export default function Menu() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');
  const loggedIn = !!localStorage.getItem('token');
  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const load = async () => setItems((await api.get('/api/menu')).data);
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/menu', { ...form, price: Number(form.price) });
      setForm(empty); setMsg('Item added'); load();
    } catch (err) { setMsg(err.response?.data?.message || 'Error'); }
  };

  const remove = async (id) => { await api.delete(`/api/menu/${id}`); load(); };

  const scrape = async () => {
    try {
      const { data } = await api.post('/api/scrape', {});
      setMsg(data.message); load();
    } catch (err) { setMsg(err.response?.data?.message || 'Scrape failed'); }
  };

  return (
    <div className="container">
      {loggedIn && (
        <form className="card" onSubmit={add}>
          <h3>Add menu item</h3>
          <input placeholder="Name" value={form.name} onChange={set('name')} required />
          <input placeholder="Description" value={form.description} onChange={set('description')} />
          <input type="number" placeholder="Price" value={form.price} onChange={set('price')} required />
          <select value={form.category} onChange={set('category')}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label><input type="checkbox" checked={form.veg} onChange={set('veg')} /> Veg</label>
          <button type="submit">Add</button>
          <button type="button" onClick={scrape}>Scrape menu from web</button>
        </form>
      )}
      {msg && <p className="msg">{msg}</p>}
      <div className="grid">
        {items.map((i) => (
          <div className="item" key={i._id}>
            <h4>{i.name} <span className={i.veg ? 'veg' : 'nonveg'}>●</span></h4>
            <small>{i.category}</small>
            <p>{i.description}</p>
            <strong>₹{i.price}</strong>
            {loggedIn && <button onClick={() => remove(i._id)}>Delete</button>}
          </div>
        ))}
        {!items.length && <p>No items yet.</p>}
      </div>
    </div>
  );
}
