'use client';
import React from 'react';
import { Heart, FileText, Clock, AlertCircle, Globe, TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  filter: string;
}

const kpiData: Record<
  string,
  {
    totalApplications: number;
    pending: number;
    issued: number;
    avgTime: number;
    langBreakdown: { en: number; hi: number; gu: number };
    totalTrend: number;
    pendingAlert: boolean;
  }
> = {
  today: {
    totalApplications: 47,
    pending: 12,
    issued: 31,
    avgTime: 8.4,
    langBreakdown: { en: 22, hi: 11, gu: 14 },
    totalTrend: 12,
    pendingAlert: true,
  },
  week: {
    totalApplications: 312,
    pending: 38,
    issued: 267,
    avgTime: 9.1,
    langBreakdown: { en: 148, hi: 82, gu: 82 },
    totalTrend: -3,
    pendingAlert: false,
  },
  month: {
    totalApplications: 1248,
    pending: 67,
    issued: 1156,
    avgTime: 8.7,
    langBreakdown: { en: 589, hi: 341, gu: 318 },
    totalTrend: 8,
    pendingAlert: false,
  },
};

export default function AdminKpiCards({ filter }: Props) {
  const d = kpiData[filter] || kpiData.today;

  const cards = [
    {
      id: 'total',
      icon: FileText,
      label: 'Total Applications',
      value: d.totalApplications.toString(),
      sub: `${d.totalTrend > 0 ? '+' : ''}${d.totalTrend}% vs previous`,
      trend: d.totalTrend,
      color: 'bg-blue-50 text-blue-700',
      iconBg: 'bg-blue-100',
      span: 'md:col-span-2',
    },
    {
      id: 'pending',
      icon: AlertCircle,
      label: 'Pending Review',
      value: d.pending.toString(),
      sub: d.pendingAlert ? '⚠ Requires immediate attention' : 'Within normal range',
      trend: null,
      color: d.pendingAlert ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700',
      iconBg: d.pendingAlert ? 'bg-red-100' : 'bg-amber-100',
      span: '',
    },
    {
      id: 'issued',
      icon: Heart,
      label: 'Certificates Issued',
      value: d.issued.toString(),
      sub: `${Math.round((d.issued / d.totalApplications) * 100)}% completion rate`,
      trend: 5,
      color: 'bg-green-50 text-green-700',
      iconBg: 'bg-green-100',
      span: '',
    },
    {
      id: 'avgtime',
      icon: Clock,
      label: 'Avg Processing Time',
      value: `${d.avgTime}m`,
      sub: 'Target: under 10 minutes',
      trend: null,
      color: d.avgTime > 10 ? 'bg-red-50 text-red-700' : 'bg-sky-50 text-sky-700',
      iconBg: d.avgTime > 10 ? 'bg-red-100' : 'bg-sky-100',
      span: '',
    },
    {
      id: 'lang',
      icon: Globe,
      label: 'Language Distribution',
      value: null,
      langBreakdown: d.langBreakdown,
      total: d.totalApplications,
      sub: null,
      trend: null,
      color: 'bg-purple-50 text-purple-700',
      iconBg: 'bg-purple-100',
      span: 'md:col-span-2',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {/* Row 1: hero + 2 regular */}
      <div className="md:col-span-2 section-card shadow-card hover:shadow-card-hover transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2.5 rounded-xl ${cards[0].iconBg}`}>
            {React.createElement(cards[0].icon, {
              size: 20,
              className: cards[0].color.split(' ')[1],
            })}
          </div>
          {cards[0].trend !== null && (
            <span
              className={`flex items-center gap-1 text-xs font-600 ${cards[0].trend > 0 ? 'text-success' : 'text-danger'}`}
            >
              {cards[0].trend > 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {cards[0].sub}
            </span>
          )}
        </div>
        <div className="text-4xl font-800 tabular-nums text-foreground mb-1">{cards[0].value}</div>
        <div className="text-sm font-600 text-muted-foreground">{cards[0].label}</div>
      </div>

      {[cards[1], cards[2]].map((card) => (
        <div
          key={`kpi-${card.id}`}
          className={`section-card shadow-card hover:shadow-card-hover transition-shadow ${card.color.split(' ')[0]}`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`p-2.5 rounded-xl ${card.iconBg}`}>
              {React.createElement(card.icon, { size: 18, className: card.color.split(' ')[1] })}
            </div>
          </div>
          <div className="text-3xl font-800 tabular-nums text-foreground mb-1">{card.value}</div>
          <div className="text-sm font-600 text-muted-foreground mb-1">{card.label}</div>
          <div className={`text-xs font-500 ${card.color.split(' ')[1]}`}>{card.sub}</div>
        </div>
      ))}

      {/* Row 2: avg time + lang distribution */}
      <div
        key="kpi-avgtime"
        className={`section-card shadow-card hover:shadow-card-hover transition-shadow ${cards[3].color.split(' ')[0]}`}
      >
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2.5 rounded-xl ${cards[3].iconBg}`}>
            {React.createElement(cards[3].icon, {
              size: 18,
              className: cards[3].color.split(' ')[1],
            })}
          </div>
        </div>
        <div className="text-3xl font-800 tabular-nums text-foreground mb-1">{cards[3].value}</div>
        <div className="text-sm font-600 text-muted-foreground mb-1">{cards[3].label}</div>
        <div className={`text-xs font-500 ${cards[3].color.split(' ')[1]}`}>{cards[3].sub}</div>
      </div>

      <div className="md:col-span-3 section-card shadow-card hover:shadow-card-hover transition-shadow">
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2.5 rounded-xl ${cards[4].iconBg}`}>
            <Globe size={18} className={cards[4].color.split(' ')[1]} />
          </div>
          <span className="text-sm font-700 text-muted-foreground">Language Distribution</span>
        </div>
        <div className="flex flex-col gap-2">
          {[
            { lang: 'English', key: 'en', count: d.langBreakdown.en, color: 'bg-primary' },
            { lang: 'Hindi', key: 'hi', count: d.langBreakdown.hi, color: 'bg-amber-500' },
            { lang: 'Gujarati', key: 'gu', count: d.langBreakdown.gu, color: 'bg-green-500' },
          ].map((item) => {
            const pct = Math.round((item.count / d.totalApplications) * 100);
            return (
              <div key={`lang-${item.key}`} className="flex items-center gap-3">
                <span className="text-xs font-600 text-muted-foreground w-16">{item.lang}</span>
                <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-700 text-foreground tabular-nums w-16 text-right">
                  {item.count} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
