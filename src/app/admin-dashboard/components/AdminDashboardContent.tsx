'use client';
import React, { useState } from 'react';
import AdminKpiCards from './AdminKpiCards';
import AdminCharts from './AdminCharts';
import AdminSubmissionsTable from './AdminSubmissionsTable';

export default function AdminDashboardContent() {
  const [dateFilter, setDateFilter] = useState('today');

  return (
    <div className="max-w-screen-2xl mx-auto space-y-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-700 text-foreground">Overview</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Last updated:{' '}
            {new Date()?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} IST
          </p>
        </div>
        <div className="flex items-center gap-2">
          {['today', 'week', 'month']?.map((f) => (
            <button
              key={`filter-${f}`}
              onClick={() => setDateFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-600 transition-all ${
                dateFilter === f
                  ? 'bg-primary text-white'
                  : 'bg-white border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {f?.charAt(0)?.toUpperCase() + f?.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <AdminKpiCards filter={dateFilter} />
      <AdminCharts />
      <AdminSubmissionsTable />
    </div>
  );
}
