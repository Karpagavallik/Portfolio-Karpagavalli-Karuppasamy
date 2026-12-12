import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import {
  TrendingUp,
  Zap,
  Droplets,
  Layers,
  Sliders,
  CheckCircle2,
  Terminal,
  Activity,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECTS } from '../data/portfolioData';

const PROJECT_ICONS = {
  'gdp-co2-regression': TrendingUp,
  'ev-attention-lstm': Zap,
  'automatic-sprinkler': Droplets,
};

// Illustrative curve comparison anchored on Cubic regression curvature & 0.92 test R²
const GDP_CO2_SERIES = [
  { gdp: '1.0x', observed: 18, linear: 22, quadratic: 19, cubic: 18.2 },
  { gdp: '2.0x', observed: 27, linear: 31, quadratic: 28, cubic: 26.8 },
  { gdp: '3.0x', observed: 35, linear: 40, quadratic: 37, cubic: 35.4 },
  { gdp: '4.0x', observed: 49, linear: 49, quadratic: 48, cubic: 48.6 },
  { gdp: '5.0x', observed: 66, linear: 58, quadratic: 63, cubic: 65.8 },
  { gdp: '6.0x', observed: 79, linear: 67, quadratic: 77, cubic: 79.4 },
  { gdp: '7.0x', observed: 86, linear: 76, quadratic: 89, cubic: 86.2 },
];

const EV_FORECAST_SERIES = [
  { step: 'T-6', demand: 42, attention: 18, forecast: null },
  { step: 'T-5', demand: 47, attention: 24, forecast: null },
  { step: 'T-4', demand: 53, attention: 36, forecast: null },
  { step: 'T-3', demand: 61, attention: 52, forecast: null },
  { step: 'T-2', demand: 70, attention: 78, forecast: null },
  { step: 'T-1', demand: 76, attention: 92, forecast: 76 },
  { step: 'T+1', demand: null, attention: 84, forecast: 83 },
  { step: 'T+2', demand: null, attention: 71, forecast: 91 },
];

const MOISTURE_SERIES = [
  { time: '06:00', moisture: 58 },
  { time: '09:00', moisture: 49 },
  { time: '12:00', moisture: 37 },
  { time: '14:00', moisture: 29 },
  { time: '15:00', moisture: 54 },
  { time: '18:00', moisture: 46 },
  { time: '21:00', moisture: 41 },
];

function CustomChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl border border-white/15 bg-[#0B0D18]/95 px-3.5 py-2.5 text-xs shadow-xl backdrop-blur-md">
      <p className="mb-1.5 font-mono text-[11px] font-semibold text-slate-300">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-1.5 text-slate-400">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-semibold text-white">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Project 01 Live Animation + Interactive Regression Visualizer
 */
function RegressionVisualizer() {
  const [degree, setDegree] = useState('cubic');

  return (
    <div className="space-y-4">
      {/* Live animated polynomial curve sweep banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#42E8FF]/20 bg-[#0B0E1B]/90 p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#42E8FF] uppercase">
            <Activity className="h-3 w-3 animate-pulse" />
            LIVE CURVE FIT TELEMETRY
          </span>
          <span className="rounded-full border border-[#42E8FF]/40 bg-[#42E8FF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#42E8FF]">
            CUBIC TEST R² = 0.92
          </span>
        </div>

        <svg viewBox="0 0 320 68" className="h-16 w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="cubicLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9B5CFF" />
              <stop offset="55%" stopColor="#42E8FF" />
              <stop offset="100%" stopColor="#FF77C8" />
            </linearGradient>
          </defs>
          {/* Baseline linear dashed reference */}
          <line
            x1="12"
            y1="56"
            x2="308"
            y2="16"
            stroke="rgba(148,163,184,0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Animated Cubic Path */}
          <motion.path
            d="M 12 58 C 75 54, 115 38, 160 32 C 215 24, 255 10, 308 11"
            fill="none"
            stroke="url(#cubicLineGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0.5, 1, 0.85] }}
            transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.1, ease: 'easeInOut' }}
          />
          {/* Pulsing observation nodes */}
          {[
            [24, 56],
            [72, 49],
            [122, 39],
            [168, 31],
            [220, 21],
            [266, 13],
            [302, 11],
          ].map(([cx, cy], idx) => (
            <motion.circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.2"
              fill="#42E8FF"
              animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.22 }}
            />
          ))}
        </svg>
      </div>

      {/* Interactive Recharts Degree Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
          Polynomial Degree Explorer
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'linear', label: 'Linear' },
            { id: 'quadratic', label: 'Quadratic' },
            { id: 'cubic', label: 'Cubic (R² 0.92)' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDegree(opt.id)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                degree === opt.id
                  ? 'border-[#42E8FF]/60 bg-[#42E8FF]/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={GDP_CO2_SERIES} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="gdp" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomChartTooltip />} />
            <Bar
              dataKey="observed"
              name="Observed Index"
              fill="rgba(255, 119, 200, 0.25)"
              stroke="#FF77C8"
              radius={[6, 6, 0, 0]}
              barSize={18}
            />
            {degree === 'linear' && (
              <Line
                type="linear"
                dataKey="linear"
                name="Linear Fit"
                stroke="#CBD5E1"
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />
            )}
            {degree === 'quadratic' && (
              <Line
                type="monotone"
                dataKey="quadratic"
                name="Quadratic Fit"
                stroke="#9B5CFF"
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />
            )}
            {degree === 'cubic' && (
              <Line
                type="monotone"
                dataKey="cubic"
                name="Cubic Fit (Test R² = 0.92)"
                stroke="#42E8FF"
                strokeWidth={3}
                dot={{ r: 4, fill: '#42E8FF' }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/**
 * Project 02 Live Neural Attention Animation + EV Demand Forecast Chart
 */
function EvLstmVisualizer() {
  const [showAttention, setShowAttention] = useState(true);

  return (
    <div className="space-y-4">
      {/* Live Attention Pulse Architecture Strip */}
      <div className="relative overflow-hidden rounded-2xl border border-[#9B5CFF]/25 bg-[#0B0E1B]/90 p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#9B5CFF] uppercase">
            <Zap className="h-3 w-3 animate-pulse" />
            ATTENTION-ENHANCED LSTM SIGNAL FLOW
          </span>
          <span className="font-mono text-[10px] text-[#FF77C8]">TEMPORAL WEIGHTS</span>
        </div>

        <div className="relative flex items-center justify-between gap-2">
          {/* Flowing light pulse */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-10%', '110%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute top-1/2 left-0 h-[2px] w-16 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#42E8FF] to-transparent"
          />

          {[
            { label: 'Inputs', sub: 'Econ · Policy', color: '#9B5CFF' },
            { label: 'LSTM', sub: 'Hidden States', color: '#42E8FF' },
            { label: 'Attention', sub: 'Salience Focus', color: '#FF77C8' },
            { label: 'Forecast', sub: 'EV Demand', color: '#42E8FF' },
          ].map((node) => (
            <motion.div
              key={node.label}
              animate={{ borderColor: [`${node.color}33`, `${node.color}99`, `${node.color}33`] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="relative z-10 flex-1 rounded-xl border bg-[#080910]/90 px-2 py-2 text-center"
            >
              <p className="font-mono text-[10px] font-semibold text-white">{node.label}</p>
              <p className="mt-0.5 truncate font-mono text-[9px] text-slate-400">{node.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
          Sequence Forecast &amp; Attention Signal
        </span>
        <button
          type="button"
          onClick={() => setShowAttention((prev) => !prev)}
          className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
            showAttention
              ? 'border-[#FF77C8]/60 bg-[#FF77C8]/15 text-white'
              : 'border-white/10 bg-white/[0.03] text-slate-400'
          }`}
        >
          {showAttention ? 'Attention Layer: ON' : 'Attention Layer: OFF'}
        </button>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={EV_FORECAST_SERIES} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="step" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomChartTooltip />} />
            {showAttention && (
              <Bar
                dataKey="attention"
                name="Attention Weight"
                fill="rgba(255, 119, 200, 0.28)"
                stroke="#FF77C8"
                radius={[6, 6, 0, 0]}
                barSize={18}
              />
            )}
            <Line
              type="monotone"
              dataKey="demand"
              name="Historical EV Demand"
              stroke="#9B5CFF"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#9B5CFF' }}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="forecast"
              name="Predicted Trajectory"
              stroke="#42E8FF"
              strokeWidth={3}
              strokeDasharray="6 4"
              dot={{ r: 4, fill: '#42E8FF' }}
              connectNulls
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/**
 * Project 03 Live Sprinkler Droplet Animation + Soil Moisture Simulator
 */
function SprinklerVisualizer() {
  const [threshold, setThreshold] = useState(40);
  const currentMoisture = 29;
  const isIrrigating = currentMoisture < threshold;

  const chartData = useMemo(
    () => MOISTURE_SERIES.map((d) => ({ ...d, threshold })),
    [threshold]
  );

  return (
    <div className="space-y-4">
      {/* Live Animated IoT Sprinkler Actuator Strip */}
      <div className="relative overflow-hidden rounded-2xl border border-[#FF77C8]/25 bg-[#0B0E1B]/90 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#FF77C8] uppercase">
            <Droplets className="h-3.5 w-3.5" />
            ARDUINO SOIL ACTUATOR LIVE VIEW
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
              isIrrigating
                ? 'border-[#42E8FF]/60 bg-[#42E8FF]/15 text-[#42E8FF]'
                : 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isIrrigating ? 'animate-ping bg-[#42E8FF]' : 'bg-emerald-400'
              }`}
            />
            {isIrrigating ? 'WATERING ACTIVE' : 'SOIL OPTIMAL'}
          </span>
        </div>

        {/* Animated spray droplets when irrigating */}
        <div className="relative mt-3 flex h-12 items-end justify-center overflow-hidden rounded-xl border border-white/5 bg-[#080910]/80 px-4 pb-2">
          <div className="absolute top-1.5 left-1/2 h-2 w-8 -translate-x-1/2 rounded-full bg-slate-600" />
          {isIrrigating ? (
            <div className="flex w-44 justify-between">
              {[0, 1, 2, 3, 4, 5, 6].map((drop) => (
                <motion.span
                  key={drop}
                  initial={{ y: -18, opacity: 0 }}
                  animate={{ y: [0, 22], opacity: [0.95, 0] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: drop * 0.12,
                    ease: 'easeIn',
                  }}
                  className="h-2.5 w-1 rounded-full bg-[#42E8FF] shadow-[0_0_8px_#42E8FF]"
                />
              ))}
            </div>
          ) : (
            <span className="font-mono text-[10px] text-emerald-300/80">
              VALVE CLOSED · MONITORING MOISTURE AT 29%
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-[#FF77C8]" />
          <label
            htmlFor="moisture-threshold"
            className="font-mono text-[11px] tracking-wider text-slate-300 uppercase"
          >
            Trigger Threshold: <span className="text-[#42E8FF]">{threshold}%</span>
          </label>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Simulated Reading: <strong className="text-white">29%</strong>
        </span>
      </div>

      <input
        id="moisture-threshold"
        type="range"
        min={20}
        max={65}
        value={threshold}
        onChange={(e) => setThreshold(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-[#FF77C8]"
      />

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="moistureGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF77C8" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#42E8FF" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 80]} stroke="#64748b" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomChartTooltip />} />
            <ReferenceLine
              y={threshold}
              stroke="#42E8FF"
              strokeDasharray="5 5"
              label={{
                value: `Threshold ${threshold}%`,
                fill: '#42E8FF',
                fontSize: 10,
                position: 'insideTopRight',
              }}
            />
            <Area
              type="monotone"
              dataKey="moisture"
              name="Soil Moisture (%)"
              stroke="#FF77C8"
              strokeWidth={2.5}
              fill="url(#moistureGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function ProjectUniverseSection() {
  const [expandedMap, setExpandedMap] = useState({
    'gdp-co2-regression': true,
    'ev-attention-lstm': false,
    'automatic-sprinkler': false,
  });

  const toggleBreakdown = (id) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToProject = (id) => {
    const el = document.getElementById(`project-card-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="projects"
      aria-label="Project Universe"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Project Universe // Animated Labs"
          title="Experiments & Analytical Systems"
          subtitle="All three projects brought to life with real-time animated telemetry, polynomial curve sweeps, neural attention pulses, and interactive sensor simulation."
        />

        {/* Quick Jump Orbital Bar */}
        <div className="mb-10 grid gap-3 md:grid-cols-3">
          {PROJECTS.map((proj) => {
            const Icon = PROJECT_ICONS[proj.id] || Layers;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => scrollToProject(proj.id)}
                className="glass-panel group relative overflow-hidden rounded-2xl border border-white/10 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <div
                  className="absolute inset-x-0 top-0 h-[2px] opacity-75 transition-opacity group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, ${proj.accent}, ${proj.secondaryAccent})`,
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs font-semibold tracking-widest"
                    style={{ color: proj.accent }}
                  >
                    PROJECT {proj.index} · {proj.period}
                  </span>
                  <Icon
                    className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ color: proj.accent }}
                  />
                </div>
                <h3 className="mt-2 line-clamp-1 font-display text-sm font-bold text-white sm:text-base">
                  {proj.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {proj.shortTag}
                </p>
              </button>
            );
          })}
        </div>

        {/* All 3 Animated Project Labs Stacked with Alternating Visuals */}
        <div className="space-y-10">
          {PROJECTS.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.id] || Layers;
            const isReversed = idx % 2 === 1;
            const isExpanded = Boolean(expandedMap[project.id]);

            return (
              <motion.article
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-glow relative overflow-hidden rounded-3xl p-6 sm:p-10"
              >
                {/* Ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 rounded-full blur-3xl"
                  style={{ background: `${project.accent}1A` }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-28 -bottom-28 h-72 w-72 rounded-full blur-3xl"
                  style={{ background: `${project.secondaryAccent}16` }}
                />

                <div className="relative z-10 grid gap-9 lg:grid-cols-12 lg:items-start">
                  {/* Narrative & Specs */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-widest uppercase"
                        style={{
                          borderColor: `${project.accent}55`,
                          backgroundColor: `${project.accent}18`,
                          color: project.accent,
                        }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        PROJECT {project.index}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                        {project.period}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {project.code}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl leading-tight font-bold text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-mono text-xs text-slate-400">
                      {project.domain}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    {/* Metrics Grid */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl border border-white/10 bg-[#080910]/65 p-3.5"
                        >
                          <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                            {metric.label}
                          </p>
                          <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Technology Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Analytical Breakdown Toggle */}
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => toggleBreakdown(project.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-medium text-white transition hover:border-[#42E8FF]/60 hover:bg-[#42E8FF]/10"
                      >
                        <Terminal className="h-3.5 w-3.5 text-[#42E8FF]" />
                        <span>
                          {isExpanded
                            ? 'Hide Analytical Breakdown'
                            : 'Inspect Analytical Breakdown'}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-[#080910]/80 p-4">
                              {project.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0"
                                    style={{ color: project.accent }}
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Interactive Animated Chart & Simulation */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="rounded-2xl border border-white/10 bg-[#080910]/85 p-5 shadow-inner">
                      {project.id === 'gdp-co2-regression' && <RegressionVisualizer />}
                      {project.id === 'ev-attention-lstm' && <EvLstmVisualizer />}
                      {project.id === 'automatic-sprinkler' && <SprinklerVisualizer />}

                      <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed text-slate-500">
                        * {project.chartNote}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
