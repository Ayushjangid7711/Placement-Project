import React, { useState, useRef, useMemo } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import html2canvas from "html2canvas";
import { Download, Filter, BarChart3, Users, CheckCircle2, XCircle } from "lucide-react";
import { placementData } from "./PlacementData";
import { downloadCSV } from "./DownloadCSV";

const COLORS = ["#10b981", "#ef4444"];

const PlacementDashboard = () => {
  const chartRef = useRef();

  const [year, setYear] = useState("All");
  const [branch, setBranch] = useState("All");
  const [department, setDepartment] = useState("All");
  const [downloadYear, setDownloadYear] = useState(2023);

  // Derived Data
  const years = useMemo(() => [...new Set(placementData.map(d => d.year))], []);
  const branches = useMemo(() => ["All", ...new Set(placementData.map(d => d.branch))], []);
  const departments = useMemo(() => ["All", ...new Set(placementData.map(d => d.department))], []);

  const filteredData = useMemo(() => placementData.filter(d =>
    (year === "All" || d.year === year) &&
    (branch === "All" || d.branch === branch) &&
    (department === "All" || d.department === department)
  ), [year, branch, department]);

  const placedCount = filteredData.filter(d => d.placed).length;
  const unplacedCount = filteredData.filter(d => !d.placed).length;
  const totalStudents = filteredData.length;
  const placementRate = totalStudents > 0 ? ((placedCount / totalStudents) * 100).toFixed(1) : 0;

  const chartData = [
    { name: "Placed", value: placedCount },
    { name: "Unplaced", value: unplacedCount },
  ];

  const downloadChart = () => {
    if (!chartRef.current) return;
    html2canvas(chartRef.current, { backgroundColor: "#ffffff", scale: 2 }).then(canvas => {
      const link = document.createElement("a");
      link.download = `placement-chart-${year}.png`;
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* 🔹 Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Placement Analytics</h1>
            <p className="text-slate-500 mt-1">Real-time tracking of student recruitment trends.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={downloadChart}
              className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm"
            >
              <Download size={16} /> Save Chart
            </button>
          </div>
        </header>

        {/* 🔹 Quick Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={totalStudents} icon={<Users className="text-blue-600" />} color="bg-blue-50" />
          <StatCard title="Placed" value={placedCount} icon={<CheckCircle2 className="text-emerald-600" />} color="bg-emerald-50" />
          <StatCard title="Unplaced" value={unplacedCount} icon={<XCircle className="text-red-600" />} color="bg-red-50" />
          <StatCard title="Placement Rate" value={`${placementRate}%`} icon={<BarChart3 className="text-amber-600" />} color="bg-amber-50" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 🔹 Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold">
                <Filter size={18} />
                <h3>Data Filters</h3>
              </div>
              <div className="space-y-4">
                <FilterDropdown label="Academic Year" value={year} onChange={setYear} options={["All", ...years]} />
                <FilterDropdown label="Branch" value={branch} onChange={setBranch} options={branches} />
                <FilterDropdown label="Department" value={department} onChange={setDepartment} options={departments} />
              </div>
            </div>

            {/* 🔹 CSV Download Card */}
            <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
              <h3 className="font-bold mb-2">Export Historical Data</h3>
              <p className="text-slate-400 text-sm mb-4">Download complete student lists for administrative records.</p>
              <div className="flex gap-2">
                <select 
                  className="bg-slate-800 border-none rounded-lg text-sm flex-1 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  value={downloadYear}
                  onChange={e => setDownloadYear(Number(e.target.value))}
                >
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <button 
                  onClick={() => downloadCSV(placementData.filter(d => d.year === downloadYear), `placement-${downloadYear}.csv`)}
                  className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                >
                  Download
                </button>
              </div>
            </div>
          </div>

          {/* 🔹 Visual Analytics Section */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg">Employment Distribution</h3>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded">Live View</span>
            </div>
            
            <div ref={chartRef} className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Helper Components ---

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-transform hover:scale-[1.02]">
    <div className={`p-3 rounded-xl ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

const FilterDropdown = ({ label, value, onChange, options }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-bold text-slate-500 uppercase ml-1">{label}</label>
    <select 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
    >
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export default PlacementDashboard;