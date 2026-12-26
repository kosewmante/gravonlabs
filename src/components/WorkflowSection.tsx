import { motion } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    title: 'Scope around real bottlenecks',
    desc: 'We start with your team, your tools, and the workflow slowing you down — not a generic AI hype deck.',
  },
  {
    num: '02',
    title: 'Build it reliable and audit-ready',
    desc: 'Apps, automations, and AI agents ship with guardrails, tests, and clear documentation. Nothing is a fragile black box.',
  },
  {
    num: '03',
    title: 'Ship, train, and hand over',
    desc: 'We deploy to production, set up monitoring, and train your team to run it — so you stay in control, not locked in.',
  },
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const WorkflowSection = () => {
  return (
    <section id="approach" className="section section--paper">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">How we work</div>
          <h2 className="section-title">Senior people, in the room, all the way to production</h2>
          <p className="section-intro">
            No account managers relaying messages to an offshore team. You work directly with the
            people building the thing.
          </p>
        </div>

        <div className="how-grid">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              className="how-step"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            >
              <div className="how-num">{step.num}</div>
              <h3 className="how-title">{step.title}</h3>
              <p className="how-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
