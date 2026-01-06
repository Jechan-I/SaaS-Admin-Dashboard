import { rest } from 'msw'

// in-memory users store for dev
let users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
]

export const handlers = [
  rest.get('/api/users', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(users))
  }),

  rest.post('/api/users', async (req, res, ctx) => {
    const body = await req.json()
    const next = { id: Date.now(), ...body }
    users = [next, ...users]
    return res(ctx.status(201), ctx.json(next))
  }),

  rest.delete('/api/users/:id', (req, res, ctx) => {
    const { id } = req.params
    users = users.filter(u => String(u.id) !== String(id))
    return res(ctx.status(200), ctx.json({ success: true }))
  }),
]
