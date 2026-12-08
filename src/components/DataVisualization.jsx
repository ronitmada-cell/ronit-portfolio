import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts'

const periods = {
  six: [
    { month: 'Jan', revenue: 16400, orders: 128 },
    { month: 'Feb', revenue: 19200, orders: 146 },
    { month: 'Mar', revenue: 17800, orders: 139 },
    { month: 'Apr', revenue: 23600, orders: 171 },
    { month: 'May', revenue: 21400, orders: 158 },
    { month: 'Jun', revenue: 26800, orders: 196 },
  ],
  twelve: [
    { month: 'Jan', revenue: 16400, orders: 128 },
    { month: 'Feb', revenue: 19200, orders: 146 },
    { month: 'Mar', revenue: 17800, orders: 139 },
    { month: 'Apr', revenue: 23600, orders: 171 },
    { month: 'May', revenue: 21400, orders: 158 },
    { month: 'Jun', revenue: 26800, orders: 196 },
    { month: 'Jul', revenue: 24900, orders: 183 },
    { month: 'Aug', revenue: 29400, orders: 214 },
    { month: 'Sep', revenue: 27300, orders: 201 },
    { month: 'Oct', revenue: 32100, orders: 230 },
    { month: 'Nov', revenue: 30600, orders: 219 },
    { month: 'Dec', revenue: 35800, orders: 257 },
  ],
}

const categories = [
  { name: 'Electronics', sales: 42000 },
  { name: 'Apparel', sales: 31500 },
  { name: 'Home', sales: 24300 },
  { name: 'Other', sales: 15700 },
]
const categoryColors = ['#6e9178', '#95b09a', '#bdcfbf', '#dce7dc']
const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const formatRevenue = (value) => `₹${rupees.format(value)}`

function DataVisualization() {
  const [period, setPeriod] = useState('six')
  const [category, setCategory] = useState('all')
  const monthlyData = periods[period]
  const visibleCategories = useMemo(
    () => category === 'all' ? categories : categories.filter((item) => item.name === category),
    [category],
  )

  return (
    <div className="site-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">A small sample dashboard</span>
          <h2 className="section-heading">Data in Action</h2>
          <p className="section-description">
            A little example of how I turn a sales dataset into something you can explore.
            All figures below are illustrative sample data.
          </p>
        </motion.div>

        <motion.div
          className="visualization-shell"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
        >
          <div className="visualization-topline">
            <div>
              <h3 className="visualization-title">Sales snapshot</h3>
              <p className="visualization-subtitle">A fictional retail business · sample figures in INR</p>
            </div>
            <label>
              <span className="sr-only">Select chart time period</span>
              <select className="chart-select" value={period} onChange={(event) => setPeriod(event.target.value)}>
                <option value="six">Last 6 months</option>
                <option value="twelve">Full year</option>
              </select>
            </label>
          </div>

          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-label">Total revenue</span>
              <strong className="kpi-value">{formatRevenue(monthlyData.reduce((sum, item) => sum + item.revenue, 0))}</strong>
              <span className="kpi-caption">Sample sales data</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Orders</span>
              <strong className="kpi-value">{rupees.format(monthlyData.reduce((sum, item) => sum + item.orders, 0))}</strong>
              <span className="kpi-caption">Sample sales data</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Categories</span>
              <strong className="kpi-value">04</strong>
              <span className="kpi-caption">Illustrative categories</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Reporting period</span>
              <strong className="kpi-value">{period === 'six' ? '6' : '12'} months</strong>
              <span className="kpi-caption">Choose a time range above</span>
            </div>
          </div>

          <div className="charts-grid">
            <div className="chart-panel">
              <h4 className="chart-heading">Monthly sales &amp; revenue</h4>
              <div className="chart-frame">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} margin={{ top: 8, right: 5, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="#eef1ed" strokeDasharray="3 4" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#858c85', fontSize: 10 }} />
                    <YAxis yAxisId="revenue" axisLine={false} tickLine={false} tick={{ fill: '#858c85', fontSize: 9 }} tickFormatter={(value) => `${value / 1000}k`} width={32} />
                    <YAxis yAxisId="orders" orientation="right" hide />
                    <Tooltip
                      cursor={{ fill: '#f5f8f5' }}
                      formatter={(value, name) => [name === 'Revenue' ? formatRevenue(value) : rupees.format(value), name]}
                      contentStyle={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 10, paddingTop: 7 }} />
                    <Bar yAxisId="revenue" dataKey="revenue" name="Revenue" fill="#77957d" radius={[5, 5, 0, 0]} maxBarSize={31} />
                    <Bar yAxisId="orders" dataKey="orders" name="Orders" fill="#c5d5c7" radius={[5, 5, 0, 0]} maxBarSize={31} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="chart-panel">
              <h4 className="chart-heading">Sales by category</h4>
              <label>
                <span className="sr-only">Filter sales chart by category</span>
                <select
                  className="chart-select"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  aria-label="Filter sales chart by category"
                >
                  <option value="all">All categories</option>
                  {categories.map((item) => <option value={item.name} key={item.name}>{item.name}</option>)}
                </select>
              </label>
              <div className="chart-frame chart-frame-small">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={visibleCategories} layout="vertical" margin={{ top: 9, right: 13, left: 5, bottom: 0 }}>
                    <CartesianGrid stroke="#eef1ed" strokeDasharray="3 4" horizontal={false} />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#858c85', fontSize: 9 }} tickFormatter={(value) => `${value / 1000}k`} />
                    <YAxis type="category" dataKey="name" width={76} axisLine={false} tickLine={false} tick={{ fill: '#747d75', fontSize: 9 }} />
                    <Tooltip formatter={(value) => [formatRevenue(value), 'Sample sales']} contentStyle={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11 }} />
                    <Bar dataKey="sales" name="Sample sales" radius={[0, 5, 5, 0]} maxBarSize={21}>
                      {visibleCategories.map((item) => (
                        <Cell key={item.name} fill={categoryColors[categories.indexOf(item)]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <p className="chart-footnote">For demonstration purposes only. This fictional dataset does not represent actual business or project results.</p>
        </motion.div>
    </div>
  )
}

export default DataVisualization
