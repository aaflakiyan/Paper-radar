import React, { useState } from 'react';
import { SystematicReviewProject, EvidenceMatrixRow } from '../types';
import { exportEvidenceMatrixToCSV, downloadFile } from '../utils/helpers';
import {
  Table as TableIcon,
  Download,
  Search,
  Filter,
  Eye,
  SlidersHorizontal,
  FileSpreadsheet,
} from 'lucide-react';

interface Phase3Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
  onRunAIPhase: (phase: string) => Promise<void>;
  aiLoading: boolean;
}

export const Phase3EvidenceMatrix: React.FC<Phase3Props> = ({
  project,
  onUpdateProject,
  onRunAIPhase,
  aiLoading,
}) => {
  const { evidenceMatrix } = project;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFamily, setSelectedFamily] = useState('all');
  const [selectedRow, setSelectedRow] = useState<EvidenceMatrixRow | null>(null);

  const methodFamilies = Array.from(new Set(evidenceMatrix.map((r) => r.methodFamily)));

  const filteredRows = evidenceMatrix.filter((row) => {
    const matchesSearch =
      row.paper.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.architecture.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.methodFamily.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.quantitativeFindings.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFamily = selectedFamily === 'all' || row.methodFamily === selectedFamily;
    return matchesSearch && matchesFamily;
  });

  const handleExportCSV = () => {
    const csvContent = exportEvidenceMatrixToCSV(evidenceMatrix);
    downloadFile(`${project.id}-evidence-matrix.csv`, csvContent, 'text/csv;charset=utf-8;');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <TableIcon className="w-4 h-4" />
            <span>Phase 3 — 25-Dimension Evidence Extraction Matrix</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Standardised Cross-Study Evidence Synthesis
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Zero speculation • 25 extraction dimensions per study • Real-world physical vs simulation evidence
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] rounded-full text-xs font-bold shadow-xs">
            {evidenceMatrix.length} Studies Extracted
          </span>
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV Matrix</span>
          </button>
        </div>
      </header>

      {/* Main Table Container (Matching Design HTML) */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl shadow-xs flex flex-col overflow-hidden">
        {/* Sub-header Filter Toolbar */}
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h3 className="text-xs font-bold text-[#475569] uppercase tracking-wide">
              Phase 3: Evidence Matrix
            </h3>
            <span className="text-xs text-[#64748B] hidden sm:inline">
              ({filteredRows.length} studies displayed)
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search architecture, paper, findings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white border border-[#CBD5E1] text-[#0F172A] text-xs rounded pl-8 pr-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#3B82F6] w-52 sm:w-64"
              />
            </div>

            {/* Method Family Filter */}
            <select
              value={selectedFamily}
              onChange={(e) => setSelectedFamily(e.target.value)}
              className="bg-white border border-[#CBD5E1] text-[#0F172A] text-xs rounded px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
            >
              <option value="all">All Method Families</option>
              {methodFamilies.map((f, idx) => (
                <option key={idx} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white border-b-2 border-[#F1F5F9]">
              <tr>
                <th className="p-4 text-[11px] font-bold text-[#94A3B8] uppercase">Study (Year)</th>
                <th className="p-4 text-[11px] font-bold text-[#94A3B8] uppercase">Architecture</th>
                <th className="p-4 text-[11px] font-bold text-[#94A3B8] uppercase">Modality</th>
                <th className="p-4 text-[11px] font-bold text-[#94A3B8] uppercase">Method Family</th>
                <th className="p-4 text-[11px] font-bold text-[#94A3B8] uppercase">Evidence Strength</th>
                <th className="p-4 text-[11px] font-bold text-[#94A3B8] uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredRows.map((row) => (
                <tr key={row.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-sm text-[#0F172A]">{row.paper}</p>
                    <p className="text-xs text-[#64748B]">{row.publicationStatus}</p>
                  </td>
                  <td className="p-4 text-xs sm:text-sm text-[#334155] max-w-xs">{row.architecture}</td>
                  <td className="p-4 text-xs text-[#334155] font-mono uppercase">{row.inputModalities}</td>
                  <td className="p-4 text-xs sm:text-sm text-[#334155]">{row.methodFamily}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase inline-block ${
                        row.evidenceStrength.includes('High')
                          ? 'bg-[#DCFCE7] text-[#166534]'
                          : row.evidenceStrength.includes('Medium') || row.evidenceStrength.includes('Moderate')
                          ? 'bg-[#FEF3C7] text-[#92400E]'
                          : 'bg-[#FEE2E2] text-[#991B1B]'
                      }`}
                    >
                      {row.evidenceStrength.includes('High') ? 'HIGH' : 'MODERATE'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedRow(row)}
                      className="inline-flex items-center gap-1 text-xs bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#3B82F6]" />
                      <span>25-Dim View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal for 25-Dimension Detail Inspection */}
      {selectedRow && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#CBD5E1] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="p-5 bg-[#1E293B] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#93C5FD]">
                  Complete 25-Dimension Study Inspection
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedRow.paper}</h3>
              </div>
              <button
                onClick={() => setSelectedRow(null)}
                className="text-[#94A3B8] hover:text-white text-sm font-bold bg-[#334155] px-2.5 py-1 rounded cursor-pointer"
              >
                ✕ Close
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-xs text-[#334155]">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Architecture:</strong>
                  <span>{selectedRow.architecture}</span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Method Family:</strong>
                  <span>{selectedRow.methodFamily}</span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Action Output Topology:</strong>
                  <span>{selectedRow.actionOutput}</span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Predicted Quantities:</strong>
                  <span>{selectedRow.predictedQuantities}</span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Training Datasets:</strong>
                  <span>{selectedRow.datasets}</span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Benchmarks Evaluated:</strong>
                  <span>{selectedRow.benchmarks}</span>
                </div>
              </div>

              {/* Simulation vs Real-World Evidence Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 rounded-xl">
                  <strong className="text-[#1E3A8A] block mb-1">Simulation Evidence:</strong>
                  <p className="text-[#1E3A8A]">{selectedRow.simulationEvidence}</p>
                </div>
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] p-4 rounded-xl">
                  <strong className="text-[#166534] block mb-1">Real-World Physical Evidence:</strong>
                  <p className="text-[#166534] font-medium">{selectedRow.realWorldEvidence}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Generalisation Bounds:</strong>
                  <p>{selectedRow.generalisation}</p>
                </div>
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
                  <strong className="text-[#0F172A] block mb-1">Deployment Constraints &amp; Latency:</strong>
                  <p>{selectedRow.deploymentConstraints}</p>
                </div>
              </div>

              <div className="bg-[#FEF2F2] border border-[#FECACA] p-4 rounded-xl text-rose-900">
                <strong className="block mb-1 font-bold">Unaddressed Limitations &amp; Failure Modes:</strong>
                <p>{selectedRow.limitations}</p>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl flex items-center justify-between">
                <div>
                  <strong className="text-[#0F172A] block">Code and Data Availability:</strong>
                  <span className="text-[#64748B]">{selectedRow.codeDataAvailability}</span>
                </div>
                <span className="bg-[#DCFCE7] text-[#166534] px-3 py-1 rounded font-bold uppercase text-[11px]">
                  {selectedRow.evidenceStrength}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
