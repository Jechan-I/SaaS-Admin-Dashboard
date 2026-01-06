import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import styles from '../styles/Dashboard.module.css'

const lineData = [
  { name: 'Jan', users: 40 },
  { name: 'Feb', users: 65 },
  { name: 'Mar', users: 80 },
  { name: 'Apr', users: 55 },
  { name: 'May', users: 90 },
]

const barData = [
  { name: 'Product A', value: 2400 },
  { name: 'Product B', value: 4567 },
  { name: 'Product C', value: 1398 },
]

const pieData = [
  { name: 'Direct', value: 400 },
  { name: 'Referral', value: 300 },
  { name: 'Social', value: 300 },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28']

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2>Users (last 6 months)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className={styles.card}>
          <h2>Revenue by Product</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className={styles.cardSmall}>
          <h2>Traffic</h2>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={50} fill="#8884d8">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  )
}
