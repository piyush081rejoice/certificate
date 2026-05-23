'use client';
import React, { useState, useMemo, useCallback } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  FileText,
  MoreHorizontal,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'sonner';

type Status = 'submitted' | 'review' | 'approved' | 'issued' | 'rejected';
type CertType = 'birth' | 'death';

interface Submission {
  id: string;
  appNo: string;
  type: CertType;
  applicantName: string;
  ward: string;
  submittedAt: string;
  language: 'en' | 'hi' | 'gu';
  status: Status;
  processingTime: string;
  registrar: string;
}

const MOCK_DATA: Submission[] = [
  {
    id: 'sub-001',
    appNo: 'BNP/B/2026/004721',
    type: 'birth',
    applicantName: 'Priya Mehta',
    ward: 'Ward 7',
    submittedAt: '22 May 2026, 09:14',
    language: 'gu',
    status: 'submitted',
    processingTime: '—',
    registrar: 'Rajesh Patel',
  },
  {
    id: 'sub-002',
    appNo: 'BNP/D/2026/004720',
    type: 'death',
    applicantName: 'Haresh Desai',
    ward: 'Ward 12',
    submittedAt: '22 May 2026, 08:52',
    language: 'hi',
    status: 'review',
    processingTime: '22m',
    registrar: 'Anita Shah',
  },
  {
    id: 'sub-003',
    appNo: 'BNP/B/2026/004719',
    type: 'birth',
    applicantName: 'Kavita Patel',
    ward: 'Ward 3',
    submittedAt: '22 May 2026, 08:31',
    language: 'en',
    status: 'approved',
    processingTime: '8m',
    registrar: 'Rajesh Patel',
  },
  {
    id: 'sub-004',
    appNo: 'BNP/D/2026/004718',
    type: 'death',
    applicantName: 'Ramesh Trivedi',
    ward: 'Ward 19',
    submittedAt: '22 May 2026, 07:45',
    language: 'gu',
    status: 'issued',
    processingTime: '6m',
    registrar: 'Manish Joshi',
  },
  {
    id: 'sub-005',
    appNo: 'BNP/B/2026/004717',
    type: 'birth',
    applicantName: 'Sunita Sharma',
    ward: 'Ward 5',
    submittedAt: '21 May 2026, 17:22',
    language: 'hi',
    status: 'issued',
    processingTime: '9m',
    registrar: 'Anita Shah',
  },
  {
    id: 'sub-006',
    appNo: 'BNP/B/2026/004716',
    type: 'birth',
    applicantName: 'Dipak Chauhan',
    ward: 'Ward 8',
    submittedAt: '21 May 2026, 16:44',
    language: 'en',
    status: 'rejected',
    processingTime: '14m',
    registrar: 'Rajesh Patel',
  },
  {
    id: 'sub-007',
    appNo: 'BNP/D/2026/004715',
    type: 'death',
    applicantName: 'Bhavna Joshi',
    ward: 'Ward 2',
    submittedAt: '21 May 2026, 15:30',
    language: 'gu',
    status: 'approved',
    processingTime: '7m',
    registrar: 'Manish Joshi',
  },
  {
    id: 'sub-008',
    appNo: 'BNP/B/2026/004714',
    type: 'birth',
    applicantName: 'Nilesh Rao',
    ward: 'Ward 14',
    submittedAt: '21 May 2026, 14:11',
    language: 'en',
    status: 'submitted',
    processingTime: '—',
    registrar: 'Anita Shah',
  },
  {
    id: 'sub-009',
    appNo: 'BNP/D/2026/004713',
    type: 'death',
    applicantName: 'Geeta Kapoor',
    ward: 'Ward 6',
    submittedAt: '21 May 2026, 13:05',
    language: 'hi',
    status: 'issued',
    processingTime: '5m',
    registrar: 'Rajesh Patel',
  },
  {
    id: 'sub-010',
    appNo: 'BNP/B/2026/004712',
    type: 'birth',
    applicantName: 'Arjun Nair',
    ward: 'Ward 11',
    submittedAt: '21 May 2026, 11:48',
    language: 'gu',
    status: 'review',
    processingTime: '18m',
    registrar: 'Manish Joshi',
  },
  {
    id: 'sub-011',
    appNo: 'BNP/D/2026/004711',
    type: 'death',
    applicantName: 'Rekha Verma',
    ward: 'Ward 1',
    submittedAt: '21 May 2026, 10:22',
    language: 'en',
    status: 'approved',
    processingTime: '11m',
    registrar: 'Anita Shah',
  },
  {
    id: 'sub-012',
    appNo: 'BNP/B/2026/004710',
    type: 'birth',
    applicantName: 'Vikram Singh',
    ward: 'Ward 17',
    submittedAt: '20 May 2026, 16:55',
    language: 'hi',
    status: 'issued',
    processingTime: '8m',
    registrar: 'Rajesh Patel',
  },
];

const STATUS_CONFIG: Record<Status, { label: string; className: string }> = {
  submitted: { label: 'Submitted', className: 'status-submitted' },
  review: { label: 'Under Review', className: 'status-review' },
  approved: { label: 'Approved', className: 'status-approved' },
  issued: { label: 'Issued', className: 'status-issued' },
  rejected: { label: 'Rejected', className: 'status-rejected' },
};

const LANG_LABELS: Record<string, string> = { en: 'English', hi: 'Hindi', gu: 'Gujarati' };

type SortField = keyof Submission;
type SortDir = 'asc' | 'desc';

const PAGE_SIZE_OPTIONS = [5, 10, 25];

export default function AdminSubmissionsTable() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<CertType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all');
  const [langFilter, setLangFilter] = useState<'all' | 'en' | 'hi' | 'gu'>('all');
  const [sortField, setSortField] = useState<SortField>('submittedAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [statusMap, setStatusMap] = useState<Record<string, Status>>({});
  const [showFilters, setShowFilters] = useState(false);

  const getStatus = (row: Submission): Status => statusMap[row.id] || row.status;

  const filtered = useMemo(() => {
    let rows = MOCK_DATA.map((r) => ({ ...r, status: statusMap[r.id] || r.status }));
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.applicantName.toLowerCase().includes(q) ||
          r.appNo.toLowerCase().includes(q) ||
          r.ward.toLowerCase().includes(q)
      );
    }
    if (typeFilter !== 'all') rows = rows.filter((r) => r.type === typeFilter);
    if (statusFilter !== 'all') rows = rows.filter((r) => r.status === statusFilter);
    if (langFilter !== 'all') rows = rows.filter((r) => r.language === langFilter);

    rows.sort((a, b) => {
      const av = a[sortField] as string;
      const bv = b[sortField] as string;
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
    });
    return rows;
  }, [search, typeFilter, statusFilter, langFilter, sortField, sortDir, statusMap]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const allPageSelected = paginated.length > 0 && paginated.every((r) => selected.has(r.id));

  const handleSort = useCallback(
    (field: SortField) => {
      if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
      else {
        setSortField(field);
        setSortDir('asc');
      }
    },
    [sortField]
  );

  const toggleSelect = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    if (allPageSelected) {
      setSelected((prev) => {
        const next = new Set(prev);
        paginated.forEach((r) => next.delete(r.id));
        return next;
      });
    } else {
      setSelected((prev) => {
        const next = new Set(prev);
        paginated.forEach((r) => next.add(r.id));
        return next;
      });
    }
  }, [allPageSelected, paginated]);

  const handleStatusChange = useCallback((id: string, newStatus: Status) => {
    setStatusMap((prev) => ({ ...prev, [id]: newStatus }));
    toast.success(`Status updated to "${STATUS_CONFIG[newStatus].label}"`);
  }, []);

  const handleBulkApprove = useCallback(() => {
    const ids = Array.from(selected);
    setStatusMap((prev) => {
      const next = { ...prev };
      ids.forEach((id) => {
        next[id] = 'approved';
      });
      return next;
    });
    setSelected(new Set());
    toast.success(`${ids.length} application${ids.length > 1 ? 's' : ''} approved successfully.`);
  }, [selected]);

  const handleBulkReject = useCallback(() => {
    const ids = Array.from(selected);
    setStatusMap((prev) => {
      const next = { ...prev };
      ids.forEach((id) => {
        next[id] = 'rejected';
      });
      return next;
    });
    setSelected(new Set());
    toast.error(`${ids.length} application${ids.length > 1 ? 's' : ''} rejected.`);
  }, [selected]);

  const handleExport = useCallback(() => {
    // Backend integration point: call /api/admin/export-csv with current filters
    toast.success('CSV export started. File will download shortly.');
  }, []);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field)
      return <ChevronUp size={12} className="text-muted-foreground opacity-30" />;
    return sortDir === 'asc' ? (
      <ChevronUp size={12} className="text-primary" />
    ) : (
      <ChevronDown size={12} className="text-primary" />
    );
  };

  const ColHeader = ({ field, label }: { field: SortField; label: string }) => (
    <th
      className="px-3 py-3 text-left text-xs font-700 text-muted-foreground uppercase tracking-wider cursor-pointer select-none hover:text-foreground transition-colors whitespace-nowrap"
      onClick={() => handleSort(field)}
    >
      <span className="flex items-center gap-1">
        {label}
        <SortIcon field={field} />
      </span>
    </th>
  );

  return (
    <div className="section-card shadow-card">
      {/* Table header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-700 text-foreground">Submissions</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} total records</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary text-xs py-2 px-3 gap-1 ${showFilters ? 'bg-secondary text-primary' : ''}`}
          >
            <Filter size={13} />
            Filters
          </button>
          <button onClick={handleExport} className="btn-secondary text-xs py-2 px-3 gap-1">
            <Download size={13} />
            Export CSV
          </button>
          <button
            onClick={() => {
              setStatusMap({});
              toast.info('Data refreshed.');
            }}
            className="btn-secondary text-xs py-2 px-3 gap-1"
          >
            <RefreshCw size={13} />
            Refresh
          </button>
        </div>
      </div>

      {/* Search + filters */}
      <div className="space-y-3 mb-4">
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search by name, application number, or ward..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="form-input pl-9 text-sm"
          />
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-muted rounded-lg animate-fade-in">
            <div className="field-group">
              <label className="form-label">Certificate Type</label>
              <select
                className="form-input text-sm"
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value as CertType | 'all');
                  setPage(1);
                }}
              >
                <option value="all">All Types</option>
                <option value="birth">Birth</option>
                <option value="death">Death</option>
              </select>
            </div>
            <div className="field-group">
              <label className="form-label">Status</label>
              <select
                className="form-input text-sm"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as Status | 'all');
                  setPage(1);
                }}
              >
                <option value="all">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="review">Under Review</option>
                <option value="approved">Approved</option>
                <option value="issued">Issued</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="field-group">
              <label className="form-label">Language</label>
              <select
                className="form-input text-sm"
                value={langFilter}
                onChange={(e) => {
                  setLangFilter(e.target.value as 'all' | 'en' | 'hi' | 'gu');
                  setPage(1);
                }}
              >
                <option value="all">All Languages</option>
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="gu">Gujarati</option>
              </select>
            </div>
            <div className="field-group">
              <label className="form-label">&nbsp;</label>
              <button
                onClick={() => {
                  setTypeFilter('all');
                  setStatusFilter('all');
                  setLangFilter('all');
                  setSearch('');
                  setPage(1);
                }}
                className="btn-secondary text-xs py-2 w-full"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-primary/10 border border-primary/20 rounded-lg mb-3 animate-slide-up">
          <span className="text-sm font-600 text-primary">{selected.size} selected</span>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handleBulkApprove}
              className="btn-primary text-xs py-1.5 px-3 gap-1 bg-success hover:bg-green-700"
            >
              <CheckCircle size={13} />
              Approve All
            </button>
            <button
              onClick={handleBulkReject}
              className="btn-primary text-xs py-1.5 px-3 gap-1 bg-danger hover:bg-red-700"
            >
              <XCircle size={13} />
              Reject All
            </button>
            <button
              onClick={() => setSelected(new Set())}
              className="btn-secondary text-xs py-1.5 px-3"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto scrollbar-thin rounded-lg border border-border">
        <table className="w-full min-w-[900px] border-collapse">
          <thead className="bg-muted">
            <tr>
              <th className="px-3 py-3 w-10">
                <input
                  type="checkbox"
                  checked={allPageSelected}
                  onChange={toggleAll}
                  className="w-4 h-4 accent-primary"
                  aria-label="Select all on page"
                />
              </th>
              <ColHeader field="appNo" label="App No." />
              <ColHeader field="type" label="Type" />
              <ColHeader field="applicantName" label="Applicant" />
              <ColHeader field="ward" label="Ward" />
              <ColHeader field="submittedAt" label="Submitted" />
              <ColHeader field="language" label="Language" />
              <th className="px-3 py-3 text-left text-xs font-700 text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                Status
              </th>
              <ColHeader field="processingTime" label="Proc. Time" />
              <ColHeader field="registrar" label="Registrar" />
              <th className="px-3 py-3 text-left text-xs font-700 text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={11} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2">
                    <Search size={32} className="text-muted-foreground opacity-30" />
                    <p className="text-sm font-600 text-muted-foreground">No submissions found</p>
                    <p className="text-xs text-muted-foreground">
                      Try adjusting your search or filter criteria
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((row, idx) => {
                const rowStatus = getStatus(row);
                const statusCfg = STATUS_CONFIG[rowStatus];
                return (
                  <tr
                    key={`row-${row.id}`}
                    className={`border-t border-border transition-colors hover:bg-muted/50 ${idx % 2 === 0 ? '' : 'bg-muted/20'} ${selected.has(row.id) ? 'bg-secondary/50' : ''}`}
                  >
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        checked={selected.has(row.id)}
                        onChange={() => toggleSelect(row.id)}
                        className="w-4 h-4 accent-primary"
                        aria-label={`Select ${row.appNo}`}
                      />
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs font-700 text-primary font-mono">{row.appNo}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`status-badge ${row.type === 'birth' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-700'}`}
                      >
                        {row.type === 'birth' ? <Heart size={10} /> : <FileText size={10} />}
                        {row.type === 'birth' ? 'Birth' : 'Death'}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-sm font-600 text-foreground">{row.applicantName}</span>
                    </td>
                    <td className="px-3 py-3 text-sm text-muted-foreground">{row.ward}</td>
                    <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">
                      {row.submittedAt}
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-xs font-500 text-muted-foreground">
                        {LANG_LABELS[row.language]}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <select
                        value={rowStatus}
                        onChange={(e) => handleStatusChange(row.id, e.target.value as Status)}
                        className={`status-badge border-0 cursor-pointer text-xs font-600 outline-none bg-transparent ${statusCfg.className}`}
                        aria-label={`Change status for ${row.appNo}`}
                      >
                        {Object.entries(STATUS_CONFIG).map(([val, cfg]) => (
                          <option key={`status-opt-${val}`} value={val}>
                            {cfg.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-3 text-xs text-muted-foreground tabular-nums">
                      {row.processingTime}
                    </td>
                    <td className="px-3 py-3 text-xs text-muted-foreground">{row.registrar}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => toast.info(`Viewing application ${row.appNo}`)}
                          className="p-1.5 rounded-lg hover:bg-secondary hover:text-primary transition-colors text-muted-foreground"
                          title={`View details for ${row.appNo}`}
                          aria-label={`View ${row.appNo}`}
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => toast.success(`Certificate downloaded for ${row.appNo}`)}
                          className="p-1.5 rounded-lg hover:bg-secondary hover:text-primary transition-colors text-muted-foreground"
                          title={`Download certificate for ${row.appNo}`}
                          aria-label={`Download ${row.appNo}`}
                        >
                          <Download size={14} />
                        </button>
                        <button
                          className="p-1.5 rounded-lg hover:bg-secondary hover:text-primary transition-colors text-muted-foreground"
                          title="More actions"
                          aria-label="More actions"
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                      {/* Always-visible fallback for non-hover */}
                      <div className="flex items-center gap-1 md:hidden">
                        <button
                          onClick={() => toast.info(`Viewing ${row.appNo}`)}
                          className="p-1.5 rounded-lg bg-secondary text-primary text-xs font-600"
                        >
                          <Eye size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="form-input text-sm py-1 px-2 w-16"
          >
            {PAGE_SIZE_OPTIONS.map((s) => (
              <option key={`ps-${s}`} value={s}>
                {s}
              </option>
            ))}
          </select>
          <span>
            of <strong className="text-foreground tabular-nums">{filtered.length}</strong> records
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(1)}
            disabled={page === 1}
            className="px-2 py-1.5 rounded-lg border border-border text-xs font-600 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="First page"
          >
            «
          </button>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-2 py-1.5 rounded-lg border border-border text-xs font-600 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft size={14} />
          </button>

          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum: number;
            if (totalPages <= 5) pageNum = i + 1;
            else if (page <= 3) pageNum = i + 1;
            else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
            else pageNum = page - 2 + i;
            return (
              <button
                key={`page-${pageNum}`}
                onClick={() => setPage(pageNum)}
                className={`w-8 h-8 rounded-lg text-xs font-700 transition-colors ${
                  page === pageNum
                    ? 'bg-primary text-white'
                    : 'border border-border hover:bg-muted text-muted-foreground'
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-2 py-1.5 rounded-lg border border-border text-xs font-600 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight size={14} />
          </button>
          <button
            onClick={() => setPage(totalPages)}
            disabled={page === totalPages}
            className="px-2 py-1.5 rounded-lg border border-border text-xs font-600 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Last page"
          >
            »
          </button>
        </div>
      </div>
    </div>
  );
}
