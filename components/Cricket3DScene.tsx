import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Play, MousePointer2, ShieldCheck, AlertTriangle } from 'lucide-react';

// --- TYPES ---
type FielderDef = { id: string; name: string; x: number; y: number };
type FielderState = FielderDef & { tech: string }; 
type FieldSetup = { id: number; label: string; format: string; style: 'Attacking' | 'Defensive' | 'Balanced'; fielders: FielderDef[] };
type BallState = { active: boolean; x: number; y: number; angle: number; speed: number };
type GameResult = { type: 'IDLE' | 'WICKET' | 'FOUR'; message: string; subMessage?: string };

// --- TECH WORD POOL ---
const TECH_POOL = [
  "Postgres", "Load Balancer", "Read Replica", "Error Log", "Redis",
  "Auth0", "API Gateway", "RabbitMQ", "Worker", "Backup",
  "S3 Bucket", "CloudFront", "Analytics", "Datadog", "Microservice",
  "Kafka", "L1 Cache", "L2 Cache", "WAF", "GraphQL", "Docker",
  "K8s", "Lambda", "Nginx", "Elastic", "Terraform", "CI/CD"
];

// --- DATA: PRESET SETUPS ---
export const FIELD_SETUPS: FieldSetup[] = [
  {
    id: 1, label: "Test – High Availability", format: "TEST", style: "Attacking",
    fielders: [
      { id: 'wk', name: "Wicket Keeper", x: 50, y: 65 }, 
      { id: 'bwl', name: "Bowler", x: 50, y: 35 },
      { id: 's1', name: "1st Slip", x: 53, y: 64 }, 
      { id: 's2', name: "2nd Slip", x: 56, y: 63 },
      { id: 's3', name: "3rd Slip", x: 59, y: 62 }, 
      { id: 'g1', name: "Gully", x: 65, y: 58 }, 
      { id: 'pt', name: "Point", x: 25, y: 55 },
      { id: 'cv', name: "Cover", x: 30, y: 40 }, 
      { id: 'mo', name: "Mid Off", x: 42, y: 32 }, 
      { id: 'mi', name: "Mid On", x: 58, y: 32 },
      { id: 'fl', name: "Fine Leg", x: 80, y: 75 }, 
    ]
  },
  {
    id: 2, label: "T20 – Microservices", format: "T20", style: "Defensive",
    fielders: [
      { id: 'wk', name: "Wicket Keeper", x: 50, y: 68 }, 
      { id: 'bwl', name: "Bowler", x: 50, y: 40 },
      { id: 'dp', name: "Deep Point", x: 5, y: 50 },
      { id: 'dc', name: "Deep Cover", x: 10, y: 30 },
      { id: 'lo', name: "Long Off", x: 35, y: 5 },
      { id: 'ln', name: "Long On", x: 65, y: 5 },
      { id: 'dm', name: "Deep Mid Wkt", x: 90, y: 30 }, 
      { id: 'ds', name: "Deep Sq Leg", x: 95, y: 55 },
      { id: 'fl', name: "Fine Leg", x: 85, y: 85 },
      { id: 'tm', name: "Third Man", x: 15, y: 85 },
      { id: 'mo', name: "Mid Off", x: 45, y: 35 }, 
    ]
  },
  {
    id: 3, label: "ODI – Balanced Stack", format: "ODI", style: "Balanced",
    fielders: [
      { id: 'wk', name: "Wicket Keeper", x: 50, y: 65 }, 
      { id: 'bwl', name: "Bowler", x: 50, y: 35 },
      { id: 'sl', name: "Slip", x: 54, y: 63 }, 
      { id: 'pt', name: "Point", x: 20, y: 52 },
      { id: 'cv', name: "Cover", x: 25, y: 40 }, 
      { id: 'mo', name: "Mid Off", x: 45, y: 28 }, 
      { id: 'mi', name: "Mid On", x: 55, y: 28 },
      { id: 'mw', name: "Mid Wicket", x: 75, y: 45 }, 
      { id: 'sq', name: "Square Leg", x: 80, y: 60 },
      { id: 'tm', name: "Third Man", x: 15, y: 80 }, 
      { id: 'dc', name: "Deep Cover", x: 10, y: 35 }
    ]
  }
];

// Helper: Mix positions with randomized tech terms
const getRandomizedFielders = (setupIndex: number): FielderState[] => {
  const baseFielders = FIELD_SETUPS[setupIndex].fielders;
  const shuffledTech = [...TECH_POOL];
  for (let i = shuffledTech.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledTech[i], shuffledTech[j]] = [shuffledTech[j], shuffledTech[i]];
  }
  return baseFielders.map((f, i) => ({
    ...f,
    tech: shuffledTech[i % shuffledTech.length]
  }));
};

const Cricket3DScene: React.FC = () => {
  const [currentSetupIndex, setCurrentSetupIndex] = useState(0);
  const [fielders, setFielders] = useState<FielderState[]>(() => getRandomizedFielders(0));
  const [ball, setBall] = useState<BallState>({ active: false, x: 50, y: 40, angle: 0, speed: 0 });
  const [result, setResult] = useState<GameResult>({ type: 'IDLE', message: '' });
  const [isDragging, setIsDragging] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);

  // --- MESH VISUALIZATION ---
  // Calculate lines between nearby nodes to create a "System Architecture" look
  const connections = useMemo(() => {
    const lines: { x1: number, y1: number, x2: number, y2: number, key: string }[] = [];
    const threshold = 25; // Max distance to connect
    
    for (let i = 0; i < fielders.length; i++) {
      for (let j = i + 1; j < fielders.length; j++) {
        const f1 = fielders[i];
        const f2 = fielders[j];
        const dist = Math.sqrt(Math.pow(f1.x - f2.x, 2) + Math.pow(f1.y - f2.y, 2));
        
        if (dist < threshold) {
          lines.push({ x1: f1.x, y1: f1.y, x2: f2.x, y2: f2.y, key: `${f1.id}-${f2.id}` });
        }
      }
    }
    return lines;
  }, [fielders]);

  const loadStrategy = () => {
    const nextIndex = (currentSetupIndex + 1) % FIELD_SETUPS.length;
    setCurrentSetupIndex(nextIndex);
    setFielders(getRandomizedFielders(nextIndex)); 
    setResult({ type: 'IDLE', message: '' });
    setBall({ active: false, x: 50, y: 40, angle: 0, speed: 0 });
  };

  const handleDrag = (event: any, info: any, id: string) => {
    if (!fieldRef.current) return;
    const rect = fieldRef.current.getBoundingClientRect();
    const newX = Math.min(100, Math.max(0, ((info.point.x - rect.left) / rect.width) * 100));
    const newY = Math.min(100, Math.max(0, ((info.point.y - rect.top) / rect.height) * 100));
    setFielders(prev => prev.map(f => f.id === id ? { ...f, x: newX, y: newY } : f));
  };

  const runSimulation = () => {
    if (ball.active) return;
    setResult({ type: 'IDLE', message: '' });
    const angleRad = (Math.random() * Math.PI * 2);
    setBall({ active: true, x: 50, y: 50, angle: angleRad, speed: 1.5 });
  };

  useEffect(() => {
    if (!ball.active) return;
    let animationFrameId: number;

    const updateBall = () => {
      setBall(prev => {
        const newX = prev.x + Math.cos(prev.angle) * prev.speed;
        const newY = prev.y + Math.sin(prev.angle) * prev.speed;

        // 1. Collision
        const hitFielder = fielders.find(f => {
          const dist = Math.sqrt(Math.pow(f.x - newX, 2) + Math.pow(f.y - newY, 2));
          return dist < 4;
        });

        if (hitFielder) {
          setResult({ 
            type: 'WICKET', 
            message: `TRAFFIC HANDLED`,
            subMessage: `by ${hitFielder.tech}`
          });
          return { ...prev, active: false };
        }

        // 2. Boundary
        const distFromCenter = Math.sqrt(Math.pow(newX - 50, 2) + Math.pow(newY - 50, 2));
        if (distFromCenter > 48) {
           setResult({ type: 'FOUR', message: 'SYSTEM LEAK', subMessage: 'Request Timed Out' });
           return { ...prev, active: false };
        }

        return { ...prev, x: newX, y: newY };
      });

      if (ball.active && result.type === 'IDLE') {
        animationFrameId = requestAnimationFrame(updateBall);
      }
    };
    animationFrameId = requestAnimationFrame(updateBall);
    return () => cancelAnimationFrame(animationFrameId);
  }, [ball.active, fielders, result]);

  const currentSetup = FIELD_SETUPS[currentSetupIndex];

  return (
    <div className="w-full h-full min-h-[500px] flex flex-col items-center justify-center relative">
      
      {/* Header Info */}
      <div className="absolute top-0 left-0 right-0 z-30 flex justify-between px-4 sm:px-8 py-4 pointer-events-none">
         <div className="flex flex-col">
            <span className="text-[10px] text-[#DC143C] font-bold uppercase tracking-widest">Architect Mode</span>
            <span className="text-white font-mono text-sm opacity-80">
                {isDragging ? "OPTIMIZING LATENCY..." : "SYSTEM STABLE"}
            </span>
         </div>
         <div className="flex flex-col items-end">
             <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Log Output</span>
             <AnimatePresence mode='wait'>
                {result.type === 'WICKET' && (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                        className="text-right"
                    >
                        <span className="text-[#DC143C] font-bold font-mono text-lg block flex items-center justify-end gap-2">
                           {result.message} <ShieldCheck size={16} />
                        </span>
                        <span className="text-white text-xs font-mono">{result.subMessage}</span>
                    </motion.div>
                )}
                {result.type === 'FOUR' && (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                        className="text-right"
                    >
                        <span className="text-[#4185F2] font-bold font-mono text-lg block flex items-center justify-end gap-2">
                           {result.message} <AlertTriangle size={16} />
                        </span>
                        <span className="text-white text-xs font-mono">{result.subMessage}</span>
                    </motion.div>
                )}
                {result.type === 'IDLE' && <span className="text-gray-600 font-mono text-xs">IDLE</span>}
             </AnimatePresence>
         </div>
      </div>

      {/* --- MAIN FIELD CONTAINER --- */}
      <div 
        ref={fieldRef}
        className="relative w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] select-none"
      >
        
        {/* 1. OUTER FIELD - Faded Background */}
        <div className="absolute inset-0 rounded-full bg-[#001B40]/20 backdrop-blur-sm overflow-hidden border border-white/10">
           <div className="absolute inset-0 opacity-5" 
                style={{ 
                   backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
                   backgroundSize: '20px 20px' 
                }} 
           />
        </div>

        {/* 2. SYSTEM MESH LINES (SVG Overlay) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
            {connections.map((line) => (
                <motion.line
                    key={line.key}
                    x1={`${line.x1}%`} y1={`${line.y1}%`}
                    x2={`${line.x2}%`} y2={`${line.y2}%`}
                    stroke="white"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                    strokeDasharray="4 2"
                />
            ))}
        </svg>

        {/* 3. BOUNDARY & PITCH (Subtle) */}
        <div className={`absolute inset-[2%] rounded-full border-[1px] border-dashed transition-colors duration-300 ${result.type === 'FOUR' ? 'border-[#4185F2] shadow-[0_0_30px_#4185F2]' : 'border-white/10'}`} />
        
        {/* Faded Pitch */}
        <div className="absolute top-[37.5%] bottom-[37.5%] left-[48%] right-[48%] bg-white/5 border border-white/5 opacity-50 flex flex-col justify-between py-1 pointer-events-none">
            <div className="w-full h-[1px] bg-white/30 relative" />
            <div className="w-full h-[1px] bg-white/30 relative" />
        </div>

        {/* 4. FIELDING POSITIONS (Tech Nodes) */}
        {fielders.map((fielder) => (
            <motion.div
              drag
              dragMomentum={false}
              dragElastic={0}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={(e, info) => {
                  setIsDragging(false);
                  handleDrag(e, info, fielder.id);
              }}
              dragConstraints={fieldRef} 
              key={fielder.id}
              initial={{ x: 0, y: 0 }} 
              animate={{ 
                left: `${fielder.x}%`,
                top: `${fielder.y}%`,
                x: 0,
                y: 0,
                scale: result.type === 'WICKET' ? 1.1 : 1
              }}
              style={{ position: 'absolute', x: '-50%', y: '-50%' }}
              className="absolute group z-20 cursor-grab active:cursor-grabbing flex flex-col items-center justify-center"
            >
              {/* Collision Ripple */}
              {result.type === 'WICKET' && ball.active === false && (
                   <motion.div 
                     initial={{ scale: 0, opacity: 1 }}
                     animate={{ scale: 2.5, opacity: 0 }}
                     className="absolute w-full h-full bg-[#DC143C] rounded-full"
                   />
              )}

              {/* Node Dot */}
              <div className={`w-3 h-3 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-colors border border-white/30 group-hover:border-white ${result.type === 'WICKET' ? 'bg-[#DC143C]' : 'bg-[#003893]'}`} />
              
              {/* Tech Label (Always Visible, Tiny) */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none">
                  <span className="text-[9px] text-white/70 font-mono tracking-tighter bg-black/40 px-1.5 py-0.5 rounded backdrop-blur-md">
                      {fielder.tech}
                  </span>
              </div>
            </motion.div>
        ))}

        {/* 5. THE TRAFFIC (Ball) */}
        {ball.active && (
            <motion.div 
                className="absolute w-2 h-2 bg-[#DC143C] rounded-full shadow-[0_0_10px_#DC143C] z-40"
                style={{ left: `${ball.x}%`, top: `${ball.y}%`, x: '-50%', y: '-50%' }}
            />
        )}
      </div>

      {/* --- CONTROLS --- */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-3 z-40">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={runSimulation}
          disabled={ball.active}
          title="Simulate Traffic Spike"
          className="w-10 h-10 bg-white/10 text-white rounded-full border border-white/20 flex items-center justify-center hover:bg-[#DC143C] hover:border-[#DC143C] transition-colors disabled:opacity-50"
        >
          <Play size={16} fill="currentColor" className="ml-0.5" />
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={loadStrategy}
          title="Re-Architect Stack"
          className="w-10 h-10 bg-white/10 text-white rounded-full border border-white/20 flex items-center justify-center hover:bg-[#003893] hover:border-[#003893] transition-colors"
        >
          <RefreshCw size={16} />
        </motion.button>
      </div>

      <div className="absolute bottom-4 left-4 pointer-events-none opacity-50">
         <div className="flex items-center gap-2 text-[9px] text-white font-mono uppercase tracking-widest">
            <MousePointer2 size={10} /> Drag to Re-Architect
         </div>
      </div>

    </div>
  );
};

export default Cricket3DScene;