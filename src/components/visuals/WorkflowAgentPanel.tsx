import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Workflow, Code2, GraduationCap, ArrowDown, CheckCircle2 } from 'lucide-react';

interface PillarFlow {
  id: string;
  label: string;
  shortLabel: string;
  code: string;
  icon: React.ReactNode;
  status: string;
  steps: { tag: string; title: string; detail: string; highlight?: boolean }[];
  metricLabel: string;
  metricValue: string;
}

const PILLARS: PillarFlow[] = [
  {
    id: 'agents',
    label: 'AI Agents',
    shortLabel: 'AI Agents',
    code: 'AGT 01',
    icon: <Bot size={15} />,
    status: 'Human-in-the-loop · guardrailed',
    steps: [
      { tag: '01 · Trigger', title: 'Live data & business signals', detail: 'Reads inbox, CRM, docs, or live feeds on schedule' },
      { tag: '02 · Agent', title: 'Autonomous reasoning & drafting', detail: 'Grounded in your brand, rules, and internal knowledge', highlight: true },
      { tag: '03 · Action', title: '1-click approval & execution', detail: 'Routes outputs to Slack, email, or production APIs' },
    ],
    metricLabel: 'Manual effort cut',
    metricValue: 'Up to 80%',
  },
  {
    id: 'automation',
    label: 'Process Automation',
    shortLabel: 'Automation',
    code: 'AUT 02',
    icon: <Workflow size={15} />,
    status: 'Zero-drift pipelines · monitored',
    steps: [
      { tag: '01 · Ingest', title: 'Scattered spreadsheets & tools', detail: 'Connects ERP, CRM, databases, and vendor exports' },
      { tag: '02 · Pipeline', title: 'Validated AI & data workflow', detail: 'Automated checks, extraction, and exception routing', highlight: true },
      { tag: '03 · Output', title: 'On-demand reporting & sync', detail: 'Clean updates delivered automatically every cycle' },
    ],
    metricLabel: 'Turnaround',
    metricValue: 'Days → Mins',
  },
  {
    id: 'apps',
    label: 'App Development',
    shortLabel: 'Apps',
    code: 'APP 03',
    icon: <Code2 size={15} />,
    status: 'Production-grade · maintainable',
    steps: [
      { tag: '01 · Scope', title: 'Real operational bottleneck', detail: 'Designed directly with the people who use it daily' },
      { tag: '02 · Build', title: 'AI-native web, mobile & internal app', detail: 'Clean UI, secure backend, and embedded AI features', highlight: true },
      { tag: '03 · Ship', title: 'Deployed & handed over cleanly', detail: 'Tests, monitoring, and full ownership for your team' },
    ],
    metricLabel: 'Architecture',
    metricValue: 'Enterprise-ready',
  },
  {
    id: 'training',
    label: 'AI Training',
    shortLabel: 'Training',
    code: 'TRN 04',
    icon: <GraduationCap size={15} />,
    status: 'Hands-on · zero hype',
    steps: [
      { tag: '01 · Audit', title: 'Map your team’s real workflows', detail: 'Find quick wins worth automating first' },
      { tag: '02 · Workshop', title: 'Live guided AI build session', detail: 'Teams build real automations step by step', highlight: true },
      { tag: '03 · Enable', title: 'Playbooks & internal confidence', detail: 'Your people run and extend AI without dependency' },
    ],
    metricLabel: 'Format',
    metricValue: 'Live & Practical',
  },
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const WorkflowAgentPanel = () => {
  const [activeId, setActiveId] = useState<string>(PILLARS[0].id);
  const current = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <div
      className="wf-panel"
      role="region"
      aria-label="Interactive GravonLabs AI Workflow & Services overview"
    >
      <div className="wf-panel-head">
        <span className="wf-panel-tag">GravonLabs · AI Workflow Studio</span>
        <span className="wf-panel-ref">{current.code}</span>
      </div>

      <div className="wf-tabs" role="tablist" aria-label="GravonLabs core services">
        {PILLARS.map((pillar) => {
          const isActive = pillar.id === activeId;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`wf-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveId(pillar.id)}
            >
              {pillar.icon}
              <span>{pillar.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="wf-status">
        <span className="wf-status-dot" aria-hidden="true" />
        <span>{current.status}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          className="wf-steps"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {current.steps.map((step, index) => (
            <div key={step.tag} className="wf-step-wrap">
              <div className={`wf-step ${step.highlight ? 'is-highlight' : ''}`}>
                <div className="wf-step-top">
                  <span className="wf-step-tag">{step.tag}</span>
                  {step.highlight && (
                    <span className="wf-step-badge">
                      <CheckCircle2 size={12} />
                      AI Core
                    </span>
                  )}
                </div>
                <div className="wf-step-title">{step.title}</div>
                <div className="wf-step-detail">{step.detail}</div>
              </div>
              {index < current.steps.length - 1 && (
                <div className="wf-connector" aria-hidden="true">
                  <ArrowDown size={13} />
                </div>
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="wf-panel-foot">
        <span className="wf-foot-metric">
          <span className="wf-foot-label">{current.metricLabel}:</span>{' '}
          <strong>{current.metricValue}</strong>
        </span>
        <span>Illustrative flow</span>
      </div>
    </div>
  );
};
