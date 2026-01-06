import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import styles from '../styles/Users.module.css'
import Modal from '../components/Modal/Modal'

async function fetchUsers() {
  const res = await fetch('/api/users')
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

async function addUserApi(user) {
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  })
  if (!res.ok) throw new Error('Add failed')
  return res.json()
}

async function deleteUserApi(id) {
  const res = await fetch(`/api/users/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Delete failed')
  return res.json()
}

export default function Users() {
  const queryClient = useQueryClient()
  const { data: users = [], status } = useQuery(['users'], fetchUsers)
  const addMutation = useMutation(addUserApi, {
    onSuccess: () => queryClient.invalidateQueries(['users']),
  })
  const delMutation = useMutation(deleteUserApi, {
    onSuccess: () => queryClient.invalidateQueries(['users']),
  })

  const [form, setForm] = useState({ name: '', email: '', role: 'User' })
  const [confirm, setConfirm] = useState({ open: false, id: null, name: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleAdd(e) {
    e.preventDefault()
    if (!form.name || !form.email) return
    addMutation.mutate({ ...form })
    setForm({ name: '', email: '', role: 'User' })
  }

  function requestDelete(id, name) {
    setConfirm({ open: true, id, name })
  }

  function confirmDelete() {
    delMutation.mutate(confirm.id)
    setConfirm({ open: false, id: null, name: '' })
  }

  return (
    <div className={styles.usersPage}>
      <h1>Users</h1>

      <form className={styles.form} onSubmit={handleAdd}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <select name="role" value={form.role} onChange={handleChange}>
          <option>Admin</option>
          <option>User</option>
        </select>
        <button type="submit" disabled={addMutation.isLoading}>
          {addMutation.isLoading ? 'Adding…' : 'Add user'}
        </button>
      </form>

      {status === 'loading' ? (
        <p>Loading users…</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => requestDelete(u.id, u.name)}
                    aria-label={`Delete ${u.name}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {confirm.open && (
        <Modal title="Confirm delete" onClose={() => setConfirm({ open: false, id: null, name: '' })}>
          <p>
            Are you sure you want to delete <strong>{confirm.name}</strong>?
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={confirmDelete} className={styles.deleteBtn}>
              Yes, delete
            </button>
            <button onClick={() => setConfirm({ open: false, id: null, name: '' })}>Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

