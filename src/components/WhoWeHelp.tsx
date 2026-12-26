import { motion } from 'framer-motion';

const AUDIENCES = [
  {
    title: 'Founders & growing businesses',
    desc: 'AI agents, workflow automation, and custom apps that multiply what a lean team can deliver every week.',
  },
  {
    title: 'Operations & enterprise teams',
    desc: 'Practical AI training and production process automation that remove manual bottlenecks without risking downtime.',
  },
  {
    title: 'Banks & regulated industries',
    desc: 'Fraud detection, credit-risk modelling, and compliant AI systems engineered to satisfy auditors and risk committees.',
  },
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];

export const WhoWeHelp = () => {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="who-inner">
          <div>
            <div className="eyebrow">Who we help</div>
            <p className="who-lede">
              We bring 20+ years of <strong>banking and pharma rigor</strong> to modern AI —
              helping ambitious teams move fast with automation and agents they can actually trust
              in production.
            </p>
          </div>

          <div className="who-list">
            {AUDIENCES.map((a, i) => (
              <motion.div
                key={a.title}
                className="who-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
              >
                <h3 className="who-card-title">{a.title}</h3>
                <p className="who-card-desc">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
