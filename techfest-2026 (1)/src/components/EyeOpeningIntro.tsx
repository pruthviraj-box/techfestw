import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Eye, Command, Zap, Play, Moon, Sun, RefreshCw, Layers } from "lucide-react";

interface EyeOpeningIntroProps {
  onComplete: () => void;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
}

export default function EyeOpeningIntro({ onComplete }: EyeOpeningIntroProps) {
  const [phase, setPhase] = useState<"initial" | "calibrating" | "opening" | "completed">("initial");
  const [activeShape, setActiveShape] = useState<"sphere" | "helix" | "vortex">("sphere");
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.005);
  const [perspective, setPerspective] = useState<number>(360);
  const [enableTrails, setEnableTrails] = useState<boolean>(true);
  
  // Telemetry stats
  const [fps, setFps] = useState<number>(60);
  const [burstCount, setBurstCount] = useState<number>(0);
  const [interactiveMode, setInteractiveMode] = useState<string>("Spring Gravity");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointsRef = useRef<Point3D[]>([]);
  const requestRef = useRef<number | null>(null);
  const targetAngleXRef = useRef<number>(0.3);
  const targetAngleYRef = useRef<number>(0.5);
  const angleXRef = useRef<number>(0.3);
  const angleYRef = useRef<number>(0.5);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Initialize particles once
  useEffect(() => {
    const count = 350;
    const colors = ["#06b6d4", "#a855f7", "#3b82f6", "#22d3ee", "#e9d5ff"];
    const points: Point3D[] = [];
    
    for (let i = 0; i < count; i++) {
      points.push({
        x: (Math.random() - 0.5) * 500,
        y: (Math.random() - 0.5) * 500,
        z: (Math.random() - 0.5) * 500,
        vx: 0,
        vy: 0,
        vz: 0,
        size: Math.random() * 2.5 + 1,
        color: colors[i % colors.length]
      });
    }
    pointsRef.current = points;
  }, []);

  // Handle Resize and 3D Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    let lastTime = performance.now();
    let frameCount = 0;
    let fpsInterval = lastTime;

    const render = (time: number) => {
      if (!canvas || !ctx) return;

      // FPS tracking
      frameCount++;
      if (time - fpsInterval >= 1000) {
        setFps(Math.round((frameCount * 1000) / (time - fpsInterval)));
        frameCount = 0;
        fpsInterval = time;
      }
      
      const width = canvas.width;
      const height = canvas.height;
      const radius = Math.min(width, height) * 0.28;

      // Draw background frame trails or clean slate
      if (enableTrails) {
        ctx.fillStyle = "rgba(4, 5, 12, 0.25)";
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      // Smooth rotate camera angles
      angleXRef.current += (targetAngleXRef.current - angleXRef.current) * 0.1;
      angleYRef.current += (targetAngleYRef.current - angleYRef.current) * 0.1;

      // Add auto passive rotation
      if (!isDraggingRef.current) {
        targetAngleYRef.current += rotationSpeed;
      }

      const points = pointsRef.current;
      const projected: Array<{ sx: number; sy: number; size: number; color: string; z2: number }> = [];

      // Calculate Target Positions based on active shape
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        let tx = 0, ty = 0, tz = 0;

        if (activeShape === "sphere") {
          const phi = Math.acos(-1 + (2 * i) / points.length);
          const theta = Math.sqrt(points.length * Math.PI) * phi;
          tx = radius * Math.sin(phi) * Math.cos(theta);
          ty = radius * Math.sin(phi) * Math.sin(theta);
          tz = radius * Math.cos(phi);
        } else if (activeShape === "helix") {
          const angle = (i / points.length) * Math.PI * 10;
          const r = radius * 0.6;
          const strand = i % 2 === 0 ? 0 : Math.PI;
          tx = r * Math.cos(angle + strand);
          ty = r * Math.sin(angle + strand);
          tz = ((i / points.length) - 0.5) * radius * 2.2;
        } else if (activeShape === "vortex") {
          const cols = Math.floor(Math.sqrt(points.length));
          const rIdx = i % cols;
          const cIdx = Math.floor(i / cols);
          tx = (rIdx / cols - 0.5) * radius * 2.3;
          ty = (cIdx / cols - 0.5) * radius * 2.1;
          const dist = Math.sqrt(tx * tx + ty * ty);
          tz = Math.sin(dist * 0.02 - time * 0.003) * 60;
        }

        // Apply physics velocities (burst/spring forces)
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Apply drag decay
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.vz *= 0.92;

        // Interactive elastic attraction to target coordinates
        p.x += (tx - p.x) * 0.07;
        p.y += (ty - p.y) * 0.07;
        p.z += (tz - p.z) * 0.07;

        // Perform 3D coordinate rotations about Camera Center
        // Rotate about Y axis
        const x1 = p.x * Math.cos(angleYRef.current) - p.z * Math.sin(angleYRef.current);
        const z1 = p.x * Math.sin(angleYRef.current) + p.z * Math.cos(angleYRef.current);

        // Rotate about X axis
        const y2 = p.y * Math.cos(angleXRef.current) - z1 * Math.sin(angleXRef.current);
        const z2 = p.y * Math.sin(angleXRef.current) + z1 * Math.cos(angleXRef.current);

        // Perspective focal scaling
        const distanceVal = perspective;
        const fovFactor = distanceVal / (distanceVal + z2);

        // Don't render points behind camera
        if (z2 > -distanceVal) {
          projected.push({
            sx: x1 * fovFactor + width / 2,
            sy: y2 * fovFactor + height / 2,
            size: p.size * fovFactor * 1.5,
            color: p.color,
            z2: z2
          });
        }
      }

      // Sort points by depth (painters algorithm) to establish perfect occlusion
      projected.sort((a, b) => b.z2 - a.z2);

      // Draw futuristic connecting neural lines between points that are spatially close
      ctx.lineWidth = 0.55;
      const maxDist = 48;
      for (let i = 0; i < projected.length; i += 3) {
        const p1 = projected[i];
        for (let j = i + 1; j < Math.min(i + 8, projected.length); j++) {
          const p2 = projected[j];
          const dx = p1.sx - p2.sx;
          const dy = p1.sy - p2.sy;
          const sqDist = dx * dx + dy * dy;
          
          if (sqDist < maxDist * maxDist) {
            const alpha = (1 - sqDist / (maxDist * maxDist)) * 0.28;
            ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
          }
        }
      }

      // Draw projected rotating points
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(0.5, pt.size), 0, Math.PI * 2);
        ctx.fill();

        // High intensity neon halo/outer glow for closer points
        if (pt.z2 < -100 && pt.size > 2) {
          ctx.strokeStyle = `rgba(168, 85, 247, 0.15)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.size * 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw delicate ambient digital ring frame in center
      ctx.strokeStyle = "rgba(6, 182, 212, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, radius * 1.15, 0, Math.PI * 2);
      ctx.stroke();

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [activeShape, rotationSpeed, perspective, enableTrails]);

  // Click Trigger Shockwave (Detonate Quantum Burst)
  const handleCanvasClick = () => {
    setBurstCount(prev => prev + 1);
    setInteractiveMode("Quantum Elastic Burst");
    
    // Play a lovely local audio frequency click simulation
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.35);
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } catch {
      // Audio context block browser guard
    }

    // Apply custom force explosion vector on points
    pointsRef.current.forEach((p) => {
      const dist = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z) || 1;
      const power = Math.random() * 22 + 10;
      
      // Scatter in organic 3D velocity coordinates
      p.vx = (p.x / dist) * power + (Math.random() - 0.5) * 8;
      p.vy = (p.y / dist) * power + (Math.random() - 0.5) * 8;
      p.vz = (p.z / dist) * power + (Math.random() - 0.5) * 8;
    });

    setTimeout(() => {
      setInteractiveMode("Spring Gravity (Normal)");
    }, 1200);
  };

  // Drag listeners to tilt camera manually
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      
      targetAngleYRef.current += dx * 0.01;
      targetAngleXRef.current += dy * 0.01;
      
      dragStartRef.current = { x: e.clientX, y: e.clientY };
    } else {
      // Soft ambient follow camera
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const mx = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const my = (e.clientY - rect.top - rect.height / 2) / rect.height;
        targetAngleYRef.current += mx * 0.002;
        targetAngleXRef.current += my * 0.002;
      }
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const startIngressProcedure = () => {
    // Stage 1: Calibration simulation with sound
    setPhase("calibrating");
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1100, audioCtx.currentTime + 1.25);
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.25);
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.3);
    } catch {
      // audio guard
    }

    setTimeout(() => {
      setPhase("opening");
    }, 1200);

    setTimeout(() => {
      setPhase("completed");
      onComplete();
    }, 2500);
  };

  if (phase === "completed") return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#04050c] select-none pointer-events-auto flex flex-col justify-between">
      
      {/* High-contrast Header Bar on interactive landing page */}
      <div className="w-full relative z-30 flex items-center justify-between px-6 py-4.5 bg-gradient-to-b from-black/90 to-transparent border-b border-gray-900/30">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-gray-950 font-display text-sm">
            T
          </div>
          <div>
            <h2 className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-400 font-extrabold flex items-center gap-1.5">
              <span>TECHFEST IIT BOMBAY</span>
              <span className="text-[10px] bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded-full text-white/80 lowercase">3d.intro_engine</span>
            </h2>
            <p className="text-[8.5px] font-mono text-gray-500 uppercase tracking-widest leading-none mt-0.5">EST. 1998 // ANNIVERSARY HARDWARE ACCESS GATES</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-gray-950 border border-gray-900 rounded-lg text-[10px] font-mono">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="text-gray-400">MATH PIPELINE: STATUS STABLE</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Interactive Canvas Playground viewport */}
      <div className="relative flex-grow flex flex-col md:flex-row items-center justify-center overflow-hidden w-full h-full">
        
        {/* Holographic Interactive 3D Projection Canvas Component */}
        <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="w-full h-full cursor-grab active:cursor-grabbing pointer-events-auto"
            title="Drag to Tilt-Rotate Camera in 3D. Click to Trigger Quantum Shockwave Force!"
          />
        </div>

        {/* Floating Quick Action Tutorial Help Overlay */}
        <div className="absolute top-18 left-6 z-20 pointer-events-none max-w-xs animate-fadeIn text-left space-y-2">
          <div className="p-3.5 bg-gray-950/80 backdrop-blur-md rounded-xl border border-gray-900 shadow-xl space-y-1">
            <h4 className="text-[10px] font-mono text-cyan-400 tracking-wider uppercase font-extrabold flex items-center gap-1.5 pointer-events-auto">
              <Command className="h-3 w-3 animate-spin" style={{ animationDuration: "12s" }} />
              INTERACTION LAB
            </h4>
            <ul className="text-[10.5px] font-sans text-gray-400 leading-normal list-none space-y-1">
              <li>• <strong className="text-white">Mouse Drag</strong>: Tilt camera angles 3D.</li>
              <li>• <strong className="text-white">Single Click</strong>: Detonate Shockwave.</li>
              <li>• <strong className="text-white">Morph Selectors</strong>: Twirl mesh arrays.</li>
            </ul>
          </div>
        </div>

        {/* Control Box Dashboard Overlay (Full interactive capabilities) */}
        <div className="absolute bottom-6 right-6 z-20 w-80 max-w-full pointer-events-auto">
          <div className="p-4 rounded-2xl bg-gray-950/90 backdrop-blur-md border border-gray-900 shadow-2xl space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-gray-900 pb-2.5">
              <span className="text-[10.5px] font-mono text-gray-400 tracking-widest uppercase font-extrabold flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                MESH DEFORMATION SYSTEM
              </span>
              <span className="text-[9.5px] font-mono text-cyan-500 bg-cyan-950/50 px-2 py-0.5 border border-cyan-900/40 rounded">
                FPS: {fps}
              </span>
            </div>

            {/* Selector Buttons and sliders */}
            <div className="space-y-3">
              <div>
                <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-1.5 font-bold">1. Active Geometry Morph Topology</label>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => setActiveShape("sphere")}
                    className={`py-2 text-[10px] font-mono uppercase rounded-lg font-bold transition-all border ${
                      activeShape === "sphere"
                        ? "bg-cyan-950/50 text-cyan-400 border-cyan-800/60 shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                        : "bg-gray-950/30 text-gray-500 border-gray-900 hover:text-white"
                    }`}
                  >
                    Sphere
                  </button>
                  <button
                    onClick={() => setActiveShape("helix")}
                    className={`py-2 text-[10px] font-mono uppercase rounded-lg font-bold transition-all border ${
                      activeShape === "helix"
                        ? "bg-purple-950/50 text-purple-400 border-purple-800/60 shadow-[0_0_10px_rgba(168,85,247,0.15)]"
                        : "bg-gray-950/30 text-gray-500 border-gray-900 hover:text-white"
                    }`}
                  >
                    Helix
                  </button>
                  <button
                    onClick={() => setActiveShape("vortex")}
                    className={`py-2 text-[10px] font-mono uppercase rounded-lg font-bold transition-all border ${
                      activeShape === "vortex"
                        ? "bg-indigo-950/50 text-indigo-400 border-indigo-800/60 shadow-[0_0_10px_rgba(79,70,229,0.15)]"
                        : "bg-gray-950/30 text-gray-500 border-gray-900 hover:text-white"
                    }`}
                  >
                    Vortex
                  </button>
                </div>
              </div>

              {/* Slider rotationSpeed */}
              <div>
                <div className="flex justify-between text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1 font-bold">
                  <span>2. Core Spin Acceleration</span>
                  <span className="text-white">{(rotationSpeed * 1000).toFixed(0)} rad/s</span>
                </div>
                <input
                  type="range"
                  min="0.001"
                  max="0.02"
                  step="0.001"
                  value={rotationSpeed}
                  onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 bg-gray-900 h-1 rounded-lg cursor-pointer outline-none"
                />
              </div>

              {/* Slider perspective */}
              <div>
                <div className="flex justify-between text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1 font-bold">
                  <span>3. Focal Matrix Depth (Zoom)</span>
                  <span className="text-white">{perspective}px</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="600"
                  step="20"
                  value={perspective}
                  onChange={(e) => setPerspective(parseInt(e.target.value))}
                  className="w-full accent-purple-500 bg-gray-900 h-1 rounded-lg cursor-pointer outline-none"
                />
              </div>

              {/* Switch and statistics readout */}
              <div className="flex items-center justify-between pt-1 border-t border-gray-900">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider font-bold">Particle Echo Trails</span>
                <button
                  onClick={() => setEnableTrails(!enableTrails)}
                  className={`px-3 py-1 text-[9px] font-mono uppercase rounded-lg border font-bold transition-colors ${
                    enableTrails 
                      ? "bg-emerald-950/20 text-emerald-400 border-emerald-900/40" 
                      : "bg-gray-950 text-gray-500 border-gray-900"
                  }`}
                >
                  {enableTrails ? "Enabled" : "Disabled"}
                </button>
              </div>
            </div>

            {/* Readout statistics */}
            <div className="p-2 bg-[#020306] rounded-xl border border-gray-900 space-y-1 text-[9.5px] font-mono">
              <div className="flex justify-between"><span className="text-gray-500">PHYSICS ENGINE:</span><span className="text-cyan-400">{interactiveMode}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">QUANTUM SHOCKWAVES DETONATED:</span><span className="text-purple-400">{burstCount}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">PARTICLE SPACE SPEC:</span><span className="text-white">350 nodes • 116.5 rad count</span></div>
            </div>
          </div>
        </div>

        {/* Central calibration overlay before launching main deck */}
        <div className="absolute z-20 flex flex-col items-center justify-center max-w-sm pointer-events-none p-4 text-center select-none gap-5">
          <div className="space-y-2 pointer-events-none">
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-[0.2em] text-white bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-500 leading-tight">
              NEURAL INGRESS
            </h1>
            <p className="text-[11px] font-mono text-gray-400 uppercase tracking-widest bg-gray-950/65 px-4 py-1.5 rounded-full border border-gray-900 inline-block pointer-events-auto">
              Interactive 3D Sandbox Dashboard Active
            </p>
          </div>

          <button
            onClick={startIngressProcedure}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-[#1e25e1] to-purple-600 text-gray-950 font-bold font-mono tracking-[0.25em] text-xs uppercase cursor-pointer hover:shadow-[0_0_35px_rgba(6,182,212,0.45)] hover:scale-105 transition-all pointer-events-auto flex items-center justify-center gap-2"
          >
            <Play className="h-4 w-4 fill-gray-950 text-gray-950" />
            DECRYPT & COMMENCE ENTRY
          </button>
        </div>

      </div>

      {/* Cyber countdown panel as footer */}
      <div className="w-full relative z-30 flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-black/90 border-t border-gray-900/30 gap-3 text-xs text-gray-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-extrabold uppercase">30 Years of Tech Excellence</span>
          <span className="text-gray-800">|</span>
          <span>SYSTEM MATRIX RESOLUTION: CALIBRATED</span>
        </div>
        <div>
          <span>LAUNCH LATENCY: 0.12ms INGRESS OK</span>
        </div>
      </div>

      {/* Eyelids opening / closing effects overlay */}
      <div 
        className={`fixed top-0 left-0 w-full h-[50vh] bg-black border-b border-cyan-400/30 transition-transform duration-[1250ms] cubic-bezier(0.85, 0, 0.15, 1) z-50 flex items-end justify-center ${
          phase === "opening" ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className={`absolute bottom-0 w-full h-[1.5px] bg-cyan-400 shadow-[0_1px_20px_rgba(6,182,212,0.85)] transition-opacity duration-300 ${
          phase === "opening" ? "opacity-0" : "opacity-100"
        }`}></div>
      </div>

      <div 
        className={`fixed bottom-0 left-0 w-full h-[50vh] bg-black border-t border-cyan-400/30 transition-transform duration-[1250ms] cubic-bezier(0.85, 0, 0.15, 1) z-50 flex items-start justify-center ${
          phase === "opening" ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className={`absolute top-0 w-full h-[1.5px] bg-cyan-400 shadow-[0_-1px_20px_rgba(6,182,212,0.85)] transition-opacity duration-300 ${
          phase === "opening" ? "opacity-0" : "opacity-100"
        }`}></div>
      </div>

    </div>
  );
}
