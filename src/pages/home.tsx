import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Box, 
  BarChart3, 
  CheckCircle2, 
  Layers, 
  Shield, 
  Eye, 
  Settings, 
  TrendingUp,
  Zap,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';

const allMemes = [
  { src: '/memes/baseline-confusion-lNBNv.png', alt: 'Baseline confusion', tags: ['baseline'] },
  { src: '/memes/before-after-bmad-Klpm3.png', alt: 'Before and after BMAD', tags: ['general', 'results'] },
  { src: '/memes/building-blocks-bmad-gk8P1.png', alt: 'Building blocks', tags: ['general', 'principles'] },
  { src: '/memes/cat-model-phase-UWsUN.png', alt: 'Cat modeling phase', tags: ['model'] },
  { src: '/memes/clock-phases-bmad-uS9xf.png', alt: 'Clock phases', tags: ['general'] },
  { src: '/memes/coffee-bmad-power-mR2lV.png', alt: 'Coffee power', tags: ['general'] },
  { src: '/memes/compass-bmad-directions-rFJ8m.png', alt: 'Compass directions', tags: ['general', 'getting-started'] },
  { src: '/memes/conspiracy-board-bmad-RlgvN.png', alt: 'Conspiracy board', tags: ['analyze'] },
  { src: '/memes/crystal-ball-prediction-AxX6t.png', alt: 'Crystal ball prediction', tags: ['model'] },
  { src: '/memes/detective-baseline-data-Kl0sy.png', alt: 'Detective finding data', tags: ['baseline'] },
  { src: '/memes/distracted-boyfriend-bmad-6vzxl.png', alt: 'Distracted boyfriend', tags: ['general'] },
  { src: '/memes/dog-computer-learning-9X2g_.png', alt: 'Dog learning', tags: ['model', 'getting-started'] },
  { src: '/memes/drake-bmad-w5VGN.png', alt: 'Drake approves BMAD', tags: ['general', 'why-bmad'] },
  { src: '/memes/drowning-spreadsheets-DHuJT.png', alt: 'Drowning in spreadsheets', tags: ['baseline'] },
  { src: '/memes/evolution-enlightenment-bmad-vkKgE.png', alt: 'Evolution to enlightenment', tags: ['general', 'getting-started'] },
  { src: '/memes/expanding-brain-bmad-lEcQn.png', alt: 'Expanding brain', tags: ['general', 'why-bmad'] },
  { src: '/memes/flowchart-decision-bmad-m2iyK.png', alt: 'Flowchart decision', tags: ['decide', 'in-action'] },
  { src: '/memes/furniture-assembly-bmad-PVgod.png', alt: 'Furniture assembly', tags: ['getting-started'] },
  { src: '/memes/glowing-brain-analysis-Ouy8L.png', alt: 'Glowing brain analysis', tags: ['analyze'] },
  { src: '/memes/gps-recalculating-bmad-rZQAA.png', alt: 'GPS recalculating', tags: ['decide'] },
  { src: '/memes/graduation-bmad-expert-lVrBc.png', alt: 'Graduation expert', tags: ['getting-started'] },
  { src: '/memes/juggling-bmad-KnXuh.png', alt: 'Juggling phases', tags: ['general', 'in-action'] },
  { src: '/memes/ladder-to-success-5ui22.png', alt: 'Ladder to success', tags: ['general'] },
  { src: '/memes/lightbulb-moment-bmad-emeKZ.png', alt: 'Lightbulb moment', tags: ['analyze', 'decide'] },
  { src: '/memes/many-hats-bmad-ZGWF2.png', alt: 'Many hats', tags: ['in-action'] },
  { src: '/memes/maze-clear-path-GznHW.png', alt: 'Maze clear path', tags: ['why-bmad', 'decide'] },
  { src: '/memes/mountain-climb-bmad-ERF2l.png', alt: 'Mountain climb', tags: ['general'] },
  { src: '/memes/orchestra-conductor-bmad-zTOUX.png', alt: 'Orchestra conductor', tags: ['why-bmad'] },
  { src: '/memes/pikachu-surprised-bmad-qRwSI.png', alt: 'Pikachu surprised', tags: ['general'] },
  { src: '/memes/puzzle-pieces-complete--c6Al.png', alt: 'Puzzle pieces complete', tags: ['why-bmad', 'principles'] },
  { src: '/memes/recipe-book-bmad-8W1sE.png', alt: 'Recipe book', tags: ['getting-started'] },
  { src: '/memes/roadmap-bmad-journey-4-t4l.png', alt: 'Roadmap journey', tags: ['general'] },
  { src: '/memes/rocket-launch-bmad-RzEo6.png', alt: 'Rocket launch', tags: ['general', 'results'] },
  { src: '/memes/sacred-texts-bmad-uv73a.png', alt: 'Sacred texts', tags: ['faq'] },
  { src: '/memes/scientist-analyzing-QzFJl.png', alt: 'Scientist analyzing', tags: ['analyze'] },
  { src: '/memes/self-high-five-Ym-ES.png', alt: 'Self high five', tags: ['results'] },
  { src: '/memes/shield-defense-bmad-pnW0n.png', alt: 'Shield defense', tags: ['principles'] },
  { src: '/memes/skeleton-waiting-7KeH5.png', alt: 'Skeleton waiting', tags: ['faq'] },
  { src: '/memes/spreadsheet-cape-hero-ln02Q.png', alt: 'Spreadsheet hero', tags: ['in-action', 'analyze'] },
  { src: '/memes/success-kid-bmad-3U2H1.png', alt: 'Success kid', tags: ['results'] },
  { src: '/memes/superhero-bmad-3U5Tn.png', alt: 'Superhero BMAD', tags: ['general', 'results'] },
  { src: '/memes/toolbox-bmad-tools-0QJgW.png', alt: 'Toolbox', tags: ['principles', 'in-action'] },
  { src: '/memes/treasure-map-bmad-d81nZ.png', alt: 'Treasure map', tags: ['baseline'] },
  { src: '/memes/trophy-winner-bmad-w68wW.png', alt: 'Trophy winner', tags: ['results'] },
  { src: '/memes/two-buttons-struggle-5MY5F.png', alt: 'Two buttons struggle', tags: ['decide'] },
  { src: '/memes/two-paths-woods-3ONjW.png', alt: 'Two paths in woods', tags: ['decide'] },
  { src: '/memes/wizard-bmad-magic-3Uq1-.png', alt: 'Wizard magic', tags: ['model'] },
  { src: '/memes/yoga-zen-bmad-ZQ5E6.png', alt: 'Yoga zen', tags: ['faq', 'principles'] }
];

export default function Home() {
  const [selectedMeme, setSelectedMeme] = useState<typeof allMemes[0] | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const phases = [
    {
      letter: 'B',
      title: 'Baseline',
      icon: Target,
      description: 'Establish where you are now. Collect data, understand the current state, and set your starting point.',
      color: 'from-[#D8FF3E] to-[#B6FF00]',
      memes: allMemes.filter(m => m.tags.includes('baseline')).slice(0, 4)
    },
    {
      letter: 'M',
      title: 'Model',
      icon: Box,
      description: 'Create predictions and scenarios. Build hypotheses about what might happen and design your approach.',
      color: 'from-[#6FD1A3] to-[#4DB890]',
      memes: allMemes.filter(m => m.tags.includes('model')).slice(0, 4)
    },
    {
      letter: 'A',
      title: 'Analyze',
      icon: BarChart3,
      description: 'Compare model to baseline. Examine differences, understand implications, and identify insights.',
      color: 'from-[#E6FF4D] to-[#D8FF3E]',
      memes: allMemes.filter(m => m.tags.includes('analyze')).slice(0, 4)
    },
    {
      letter: 'D',
      title: 'Decide',
      icon: CheckCircle2,
      description: 'Make informed choices based on your analysis. Take action with confidence and clarity.',
      color: 'from-[#B6FF00] to-[#8ACC00]',
      memes: allMemes.filter(m => m.tags.includes('decide')).slice(0, 4)
    }
  ];

  const principles = [
    {
      icon: Eye,
      title: 'Traceability',
      description: 'Every decision has a clear path back to the data',
      meme: allMemes.find(m => m.alt.includes('Detective'))
    },
    {
      icon: Layers,
      title: 'Modularity',
      description: 'Break complex problems into manageable phases',
      meme: allMemes.find(m => m.alt.includes('Building blocks'))
    },
    {
      icon: Shield,
      title: 'Transparency',
      description: 'Make your reasoning visible and defensible',
      meme: allMemes.find(m => m.alt.includes('Shield'))
    },
    {
      icon: Settings,
      title: 'Adaptability',
      description: 'Iterate and refine as new information emerges',
      meme: allMemes.find(m => m.alt.includes('Toolbox'))
    },
    {
      icon: TrendingUp,
      title: 'Rigor',
      description: 'Maintain systematic approach throughout',
      meme: allMemes.find(m => m.alt.includes('Puzzle'))
    }
  ];

  const applications = [
    {
      title: 'Engineering',
      description: 'Design validation, performance optimization, and system architecture',
      icon: Zap,
      memes: [
        allMemes.find(m => m.alt.includes('Spreadsheet hero')),
        allMemes.find(m => m.alt.includes('Juggling'))
      ]
    },
    {
      title: 'Research & Policy',
      description: 'Evidence-based decision making, impact assessment, and scenario planning',
      icon: Lightbulb,
      memes: [
        allMemes.find(m => m.alt.includes('Scientist')),
        allMemes.find(m => m.alt.includes('Many hats'))
      ]
    },
    {
      title: 'Product Design',
      description: 'User experience optimization, feature prioritization, and A/B testing',
      icon: Target,
      memes: [
        allMemes.find(m => m.alt.includes('Flowchart')),
        allMemes.find(m => m.alt.includes('Toolbox'))
      ]
    }
  ];

  const deepDive = [
    {
      phase: 'Baseline',
      description: 'The foundation of BMAD. Without a solid baseline, you\'re building on sand.',
      steps: [
        'Define what you\'re measuring and why',
        'Collect relevant data systematically',
        'Document assumptions and constraints',
        'Validate data quality and completeness',
        'Establish metrics for success'
      ],
      memes: [
        allMemes.find(m => m.alt.includes('Detective')),
        allMemes.find(m => m.alt.includes('Drowning')),
        allMemes.find(m => m.alt.includes('Treasure map')),
        allMemes.find(m => m.alt.includes('confusion')),
        allMemes.find(m => m.alt.includes('Clock phases')),
        allMemes.find(m => m.alt.includes('Coffee'))
      ]
    },
    {
      phase: 'Model',
      description: 'Create your vision of the future. What do you think will happen?',
      steps: [
        'Formulate clear hypotheses',
        'Design scenarios and alternatives',
        'Build predictive models',
        'Consider edge cases and risks',
        'Document your reasoning'
      ],
      memes: [
        allMemes.find(m => m.alt.includes('Cat model')),
        allMemes.find(m => m.alt.includes('Crystal ball')),
        allMemes.find(m => m.alt.includes('Wizard')),
        allMemes.find(m => m.alt.includes('Dog learning')),
        allMemes.find(m => m.alt.includes('Pikachu')),
        allMemes.find(m => m.alt.includes('Distracted'))
      ]
    },
    {
      phase: 'Analyze',
      description: 'Time to dig deep. Compare, contrast, and understand what the differences mean.',
      steps: [
        'Compare model predictions to baseline',
        'Identify significant deviations',
        'Investigate root causes',
        'Quantify impacts and trade-offs',
        'Synthesize insights'
      ],
      memes: [
        allMemes.find(m => m.alt.includes('Glowing brain')),
        allMemes.find(m => m.alt.includes('Conspiracy')),
        allMemes.find(m => m.alt.includes('Scientist')),
        allMemes.find(m => m.alt.includes('Spreadsheet hero')),
        allMemes.find(m => m.alt.includes('Lightbulb moment')),
        allMemes.find(m => m.alt.includes('Mountain'))
      ]
    },
    {
      phase: 'Decide',
      description: 'The moment of truth. Armed with data and analysis, make your call.',
      steps: [
        'Evaluate all options objectively',
        'Consider stakeholder impacts',
        'Assess risks and benefits',
        'Make the decision and document it',
        'Plan for implementation'
      ],
      memes: [
        allMemes.find(m => m.alt.includes('Flowchart')),
        allMemes.find(m => m.alt.includes('GPS')),
        allMemes.find(m => m.alt.includes('Two buttons')),
        allMemes.find(m => m.alt.includes('Two paths')),
        allMemes.find(m => m.alt.includes('Maze')),
        allMemes.find(m => m.alt.includes('Lightbulb'))
      ]
    }
  ];

  const gettingStartedSteps = [
    {
      step: '1. Start Small',
      description: 'Pick a simple problem to practice with. Don\'t try to solve world hunger on day one.',
      meme: allMemes.find(m => m.alt.includes('Compass'))
    },
    {
      step: '2. Document Everything',
      description: 'Write down your baseline, model, and analysis. Future you will thank present you.',
      meme: allMemes.find(m => m.alt.includes('Recipe'))
    },
    {
      step: '3. Iterate Fearlessly',
      description: 'Your first pass won\'t be perfect. That\'s okay! BMAD is designed for iteration.',
      meme: allMemes.find(m => m.alt.includes('Furniture'))
    },
    {
      step: '4. Share Your Work',
      description: 'Get feedback early and often. Fresh eyes catch things you miss.',
      meme: allMemes.find(m => m.alt.includes('Evolution'))
    },
    {
      step: '5. Celebrate Wins',
      description: 'Acknowledge progress at each phase. Building momentum matters.',
      meme: allMemes.find(m => m.alt.includes('Graduation'))
    }
  ];

  const faqs = [
    {
      question: 'How long does BMAD take?',
      answer: 'It depends on the problem complexity. Simple decisions might take hours, complex projects could take weeks or months. The key is maintaining the systematic approach regardless of timeline.',
      meme: allMemes.find(m => m.alt.includes('Skeleton'))
    },
    {
      question: 'Can I skip phases?',
      answer: 'Technically yes, but you shouldn\'t. Each phase builds on the previous one. Skipping baseline means you don\'t know where you started. Skipping analysis means you\'re guessing. The phases exist for a reason!',
      meme: allMemes.find(m => m.alt.includes('Sacred texts'))
    },
    {
      question: 'Is BMAD only for technical problems?',
      answer: 'Not at all! BMAD works for any decision-making scenario - business strategy, personal goals, creative projects. If you can define a baseline and model outcomes, BMAD can help.',
      meme: allMemes.find(m => m.alt.includes('Yoga'))
    }
  ];

  const filteredGalleryMemes = galleryFilter === 'all' 
    ? allMemes 
    : allMemes.filter(m => m.tags.includes(galleryFilter));

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="absolute inset-0 bg-gradient-radial from-[#D8FF3E]/10 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-7xl md:text-9xl font-display font-extrabold gradient-headline mb-6 tracking-tight">
              BMAD
            </h1>
            <p className="text-2xl md:text-4xl text-[#B3B3B8] mb-8 font-display">
              Baseline · Model · Analyze · Decide
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              The systematic framework that transforms chaos into clarity. Make better decisions with confidence, backed by data and humor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#what-is-bmad"
                className="pill px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg hover:scale-105 transition-transform neon-glow"
              >
                Discover BMAD
              </a>
              <a
                href="#humor-gallery"
                className="pill px-8 py-4 bg-secondary text-secondary-foreground border border-border font-semibold text-lg hover:bg-muted transition-colors"
              >
                See the Memes
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {[
              allMemes.find(m => m.alt.includes('Before')),
              allMemes.find(m => m.alt.includes('Drake')),
              allMemes.find(m => m.alt.includes('Superhero')),
              allMemes.find(m => m.alt.includes('Rocket'))
            ].map((meme, idx) => meme && (
              <motion.div
                key={idx}
                variants={fadeIn}
                className="relative group cursor-pointer"
                onClick={() => setSelectedMeme(meme)}
              >
                <div className="rounded-xl overflow-hidden border border-border bg-card hover:border-primary transition-all duration-300">
                  <img 
                    src={meme.src} 
                    alt={meme.alt}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-end p-4">
                  <p className="text-sm font-medium">{meme.alt}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <section id="what-is-bmad" className="py-24 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              What is <span className="text-primary neon-text-glow">BMAD</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A systematic four-phase framework that brings structure to decision-making. No more guessing, no more chaos—just clear, traceable steps from problem to solution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phases.map((phase, idx) => (
              <motion.div
                key={phase.letter}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl font-display font-black text-[#0A0A0A]">{phase.letter}</span>
                </div>
                
                <phase.icon className="w-8 h-8 text-primary mb-4" />
                
                <h3 className="text-2xl font-display font-bold mb-3">{phase.title}</h3>
                <p className="text-muted-foreground mb-6">{phase.description}</p>
                
                <div className="grid grid-cols-2 gap-2">
                  {phase.memes.map((meme, mIdx) => (
                    <div 
                      key={mIdx}
                      className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                      onClick={() => setSelectedMeme(meme)}
                    >
                      <img 
                        src={meme.src} 
                        alt={meme.alt}
                        className="w-full h-24 object-cover"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-bmad" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Why <span className="text-primary neon-text-glow">BMAD</span> Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Five core principles that make BMAD the gold standard for systematic decision-making.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {principles.map((principle, idx) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300"
              >
                <principle.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-display font-bold mb-3">{principle.title}</h3>
                <p className="text-muted-foreground mb-4">{principle.description}</p>
                
                {principle.meme && (
                  <div 
                    className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                    onClick={() => setSelectedMeme(principle.meme!)}
                  >
                    <img 
                      src={principle.meme.src} 
                      alt={principle.meme.alt}
                      className="w-full h-40 object-cover"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              allMemes.find(m => m.alt.includes('Expanding brain')),
              allMemes.find(m => m.alt.includes('Orchestra')),
              allMemes.find(m => m.alt.includes('Maze')),
              allMemes.find(m => m.alt.includes('Drake'))
            ].map((meme, idx) => meme && (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedMeme(meme)}
              >
                <img 
                  src={meme.src} 
                  alt={meme.alt}
                  className="w-full h-32 md:h-40 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="bmad-in-action" className="py-24 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="text-primary neon-text-glow">BMAD</span> in Action
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world applications across industries and disciplines.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {applications.map((app, idx) => (
              <motion.div
                key={app.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <app.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-2xl font-display font-bold mb-3">{app.title}</h3>
                <p className="text-muted-foreground mb-6">{app.description}</p>
                
                <div className="grid grid-cols-2 gap-3">
                  {app.memes.map((meme, mIdx) => meme && (
                    <div 
                      key={mIdx}
                      className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                      onClick={() => setSelectedMeme(meme)}
                    >
                      <img 
                        src={meme.src} 
                        alt={meme.alt}
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              allMemes.find(m => m.alt.includes('Juggling')),
              allMemes.find(m => m.alt.includes('Many hats')),
              allMemes.find(m => m.alt.includes('Flowchart')),
              allMemes.find(m => m.alt.includes('Toolbox'))
            ].map((meme, idx) => meme && (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedMeme(meme)}
              >
                <img 
                  src={meme.src} 
                  alt={meme.alt}
                  className="w-full h-32 md:h-40 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="deep-dive" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              The Four Phases <span className="text-primary neon-text-glow">Deep Dive</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Master each phase with detailed breakdowns and actionable steps.
            </p>
          </motion.div>

          <div className="space-y-12">
            {deepDive.map((phase, idx) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-8 md:p-12"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <h3 className="text-4xl font-display font-bold mb-4">{phase.phase}</h3>
                    <p className="text-lg text-muted-foreground mb-6">{phase.description}</p>
                    
                    <ul className="space-y-3">
                      {phase.steps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs font-bold text-primary">{sIdx + 1}</span>
                          </span>
                          <span className="text-foreground">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:w-1/2">
                    {phase.memes.filter(Boolean).map((meme, mIdx) => (
                      <div 
                        key={mIdx}
                        className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                        onClick={() => setSelectedMeme(meme!)}
                      >
                        <img 
                          src={meme!.src} 
                          alt={meme!.alt}
                          className="w-full h-28 md:h-32 object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="humor-gallery" className="py-24 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="text-primary neon-text-glow">BMAD</span> Humor Gallery
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Because learning should be fun. Explore all 48 memes celebrating the BMAD journey.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              {['all', 'baseline', 'model', 'analyze', 'decide', 'general', 'getting-started', 'why-bmad', 'in-action', 'results', 'faq'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setGalleryFilter(filter)}
                  className={`pill px-6 py-2 font-medium transition-all ${
                    galleryFilter === filter
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground border border-border hover:bg-muted'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {filteredGalleryMemes.map((meme, idx) => (
              <motion.div
                key={idx}
                variants={fadeIn}
                className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-all duration-300 group bg-card"
                onClick={() => setSelectedMeme(meme)}
              >
                <div className="relative">
                  <img 
                    src={meme.src} 
                    alt={meme.alt}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <p className="text-sm font-medium">{meme.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="getting-started" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Getting Started with <span className="text-primary neon-text-glow">BMAD</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your roadmap from BMAD newbie to decision-making master.
            </p>
          </motion.div>

          <div className="space-y-8">
            {gettingStartedSteps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 hover:border-primary transition-all duration-300"
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-display font-bold mb-3">{item.step}</h3>
                  <p className="text-lg text-muted-foreground">{item.description}</p>
                </div>
                
                {item.meme && (
                  <div 
                    className="w-full md:w-64 rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors flex-shrink-0"
                    onClick={() => setSelectedMeme(item.meme!)}
                  >
                    <img 
                      src={item.meme.src} 
                      alt={item.meme.alt}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
            {[
              allMemes.find(m => m.alt.includes('Dog learning')),
              allMemes.find(m => m.alt.includes('Roadmap')),
              allMemes.find(m => m.alt.includes('Ladder'))
            ].map((meme, idx) => meme && (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedMeme(meme)}
              >
                <img 
                  src={meme.src} 
                  alt={meme.alt}
                  className="w-full h-40 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you wanted to know about BMAD but were afraid to ask.
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card border border-border rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="text-xl font-display font-bold pr-4">{faq.question}</span>
                  {expandedFaq === idx ? (
                    <ChevronUp className="w-6 h-6 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                
                {expandedFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-8 pb-6"
                  >
                    <p className="text-muted-foreground mb-4">{faq.answer}</p>
                    {faq.meme && (
                      <div 
                        className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors max-w-md"
                        onClick={() => setSelectedMeme(faq.meme!)}
                      >
                        <img 
                          src={faq.meme.src} 
                          alt={faq.meme.alt}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Ready to <span className="text-primary neon-text-glow">BMAD</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Start making better decisions today. Remember: Baseline, Model, Analyze, Decide—and repeat.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                allMemes.find(m => m.alt.includes('Success kid')),
                allMemes.find(m => m.alt.includes('Trophy')),
                allMemes.find(m => m.alt.includes('Self high five')),
                allMemes.find(m => m.alt.includes('Rocket'))
              ].map((meme, idx) => meme && (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors"
                  onClick={() => setSelectedMeme(meme)}
                >
                  <img 
                    src={meme.src} 
                    alt={meme.alt}
                    className="w-full h-40 object-cover"
                  />
                </motion.div>
              ))}
            </div>

            <a
              href="#what-is-bmad"
              className="pill px-10 py-5 bg-primary text-primary-foreground font-bold text-lg hover:scale-105 transition-transform neon-glow inline-block"
            >
              Start Your BMAD Journey
            </a>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-12 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground mb-4">
            BMAD Method - Baseline · Model · Analyze · Decide
          </p>
          <p className="text-sm text-muted-foreground">
            Making systematic decision-making accessible and entertaining since... now.
          </p>
        </div>
      </footer>

      {selectedMeme && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMeme(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMeme(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <img 
                src={selectedMeme.src} 
                alt={selectedMeme.alt}
                className="w-full max-h-[70vh] object-contain"
              />
              <div className="p-6 border-t border-border">
                <h3 className="text-xl font-display font-bold mb-2">{selectedMeme.alt}</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMeme.tags.map(tag => (
                    <span 
                      key={tag}
                      className="pill px-3 py-1 bg-primary/10 text-primary text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
