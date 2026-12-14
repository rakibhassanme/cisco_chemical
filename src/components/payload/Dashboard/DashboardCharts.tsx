"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { 
  TrendingUp, 
  ShoppingBag, 
  BarChart3, 
  DollarSign, 
  Layers,
  FileText,
  Users
} from "lucide-react";

interface ChartDataPoint {
  date: string;
  sales: number;
}

interface StatusDataPoint {
  name: string;
  value: number;
}

interface QuoteDataPoint {
  name: string;
  count: number;
}

interface DashboardChartsProps {
  salesVelocity: ChartDataPoint[];
  orderStatuses: StatusDataPoint[];
  quoteConversion: QuoteDataPoint[];
  stats: {
    totalRevenue: number;
    totalOrders: number;
    pendingQuotes: number;
    conversionRate: number;
    totalProducts: number;
    totalCustomers: number;
  };
}

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#6b7280"];

/**
 * Custom Payload admin dashboard.
 *
 * Styles live in `src/app/(payload)/custom.scss` (`.ccd-*` classes) because
 * Payload's admin does not load the storefront's Tailwind stylesheet.
 */
export default function DashboardCharts({
  salesVelocity,
  orderStatuses,
  quoteConversion,
  stats,
}: DashboardChartsProps) {
  return (
    <div className="ccd-dashboard">
      {/* Dashboard Header */}
      <div className="ccd-header">
        <div>
          <h1 className="ccd-title">Executive Command Center</h1>
          <p className="ccd-subtitle">
            Real-time sales velocity, quotes conversions, and chemical procurement analytics.
          </p>
        </div>
        <div className="ccd-badge">
          <TrendingUp />
          Live Analytics Enabled
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="ccd-metrics">
        {/* Metric 1 */}
        <div className="ccd-card ccd-metric">
          <div className="ccd-metric-top">
            <span className="ccd-metric-label">Total Sales Revenue</span>
            <div className="ccd-metric-icon ccd-metric-icon--emerald">
              <DollarSign />
            </div>
          </div>
          <div>
            <h3 className="ccd-metric-value">${stats.totalRevenue.toLocaleString()}</h3>
            <p className="ccd-metric-hint">Accumulated Order Payments</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="ccd-card ccd-metric">
          <div className="ccd-metric-top">
            <span className="ccd-metric-label">Quote Conversion</span>
            <div className="ccd-metric-icon ccd-metric-icon--blue">
              <BarChart3 />
            </div>
          </div>
          <div>
            <h3 className="ccd-metric-value">{stats.conversionRate}%</h3>
            <p className="ccd-metric-hint">Pending to Approved Quotes</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="ccd-card ccd-metric">
          <div className="ccd-metric-top">
            <span className="ccd-metric-label">Pending Reviews</span>
            <div className="ccd-metric-icon ccd-metric-icon--amber">
              <FileText />
            </div>
          </div>
          <div>
            <h3 className="ccd-metric-value">{stats.pendingQuotes}</h3>
            <p className="ccd-metric-hint">Active Quote Requests Waiting</p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="ccd-card ccd-metric">
          <div className="ccd-metric-top">
            <span className="ccd-metric-label">Active Customers</span>
            <div className="ccd-metric-icon ccd-metric-icon--purple">
              <Users />
            </div>
          </div>
          <div>
            <h3 className="ccd-metric-value">{stats.totalCustomers}</h3>
            <p className="ccd-metric-hint">Registered Enterprise Users</p>
          </div>
        </div>
      </div>

      {/* Visualizations Grid */}
      <div className="ccd-charts">
        
        {/* Chart 1: Sales Velocity */}
        <div className="ccd-card ccd-span-2">
          <div className="ccd-card-head">
            <div>
              <h2 className="ccd-card-title">Sales Velocity</h2>
              <p className="ccd-card-sub">Chronological revenue statistics from paid orders.</p>
            </div>
            <div className="ccd-chip">
              <TrendingUp />
            </div>
          </div>
          <div className="ccd-chart-80">
            {salesVelocity.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesVelocity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '1rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }} 
                    labelStyle={{ fontWeight: 'black', fontSize: 10, textTransform: 'uppercase', color: '#0f172a' }}
                    itemStyle={{ color: '#10b981', fontWeight: 'bold', fontSize: 12 }}
                  />
                  <Area type="monotone" dataKey="sales" name="Sales Revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="ccd-empty">No orders revenue data available yet.</div>
            )}
          </div>
        </div>

        {/* Chart 2: Order Statuses Distribution */}
        <div className="ccd-card ccd-card--pie">
          <div className="ccd-card-head">
            <div>
              <h2 className="ccd-card-title">Order Statuses</h2>
              <p className="ccd-card-sub">Distribution of current active orders.</p>
            </div>
            <div className="ccd-chip">
              <ShoppingBag />
            </div>
          </div>
          <div className="ccd-chart-60">
            {orderStatuses.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatuses}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {orderStatuses.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '1rem' }}
                    itemStyle={{ fontSize: 11, fontWeight: 'bold' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="ccd-empty">No orders registered.</div>
            )}
          </div>
          {orderStatuses.length > 0 && (
            <div className="ccd-legend">
              {orderStatuses.map((entry, index) => (
                <div key={entry.name} className="ccd-legend-item">
                  <div className="ccd-legend-dot" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="ccd-legend-label">
                    {entry.name.toLowerCase()} ({entry.value})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chart 3: Quote Conversions */}
        <div className="ccd-card ccd-span-all">
          <div className="ccd-card-head">
            <div>
              <h2 className="ccd-card-title">Quotes Conversion Funnel</h2>
              <p className="ccd-card-sub">Comparison of procurement quotes processing stages.</p>
            </div>
            <div className="ccd-chip">
              <Layers />
            </div>
          </div>
          <div className="ccd-chart-80">
            {quoteConversion.some(q => q.count > 0) ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quoteConversion} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '1rem' }}
                    labelStyle={{ fontWeight: 'black', fontSize: 10, color: '#0f172a' }}
                    itemStyle={{ color: '#3b82f6', fontWeight: 'bold', fontSize: 12 }}
                  />
                  <Bar dataKey="count" name="Quote Requests" fill="#3b82f6" radius={[8, 8, 0, 0]} maxBarSize={60}>
                    {quoteConversion.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="ccd-empty">No quote conversion data registered.</div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}
