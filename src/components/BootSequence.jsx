import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const PHASE = {
    IDLE: "idle", IGNITION: "ignition", LAUNCH: "launch",
    HYPERDRIVE: "hyperdrive", GALAXY: "galaxy",
    SOLAR: "solar", REENTRY: "reentry", SKYDIVE: "skydive",
    FLASH: "flash", DONE: "done",
};

/* ── helpers ── */
const useTick = (ms = 120) => {
    const [t, setT] = useState(0);
    useEffect(() => { const id = setInterval(() => setT(v => v + 1), ms); return () => clearInterval(id); }, [ms]);
    return t;
};
const GlitchText = ({ text }) => {
    const t = useTick(130), C = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#";
    return <span>{text.split("").map((c, i) => c === " " ? c : t % 22 === i % 8 ? C[(t * 11 + i * 7) % C.length] : c).join("")}</span>;
};

/* ── CSS keyframes injected once ── */
const Styles = () => (
    <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.1}}
        @keyframes scan{0%{top:-2px}100%{top:100%}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes flame{0%,100%{transform:scaleY(1) scaleX(1)}50%{transform:scaleY(1.35) scaleX(0.82)}}
        @keyframes ring{0%{transform:translate(-50%,-50%) scale(1);opacity:.9}100%{transform:translate(-50%,-50%) scale(3);opacity:0}}
        @keyframes gSpin{to{transform:rotate(360deg)}}
        @keyframes gFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes orbit{to{transform:rotate(360deg)}}
        @keyframes ePulse{0%{transform:scale(1);opacity:1}100%{transform:scale(2.8);opacity:0}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
    `}</style>
);

/* ── Galaxy shape ── */
const Galaxy = ({ size = 260, color = "#a78bfa", rot = 0 }) => (
    <div style={{ position: "relative", width: size, height: size, transform: `rotate(${rot}deg)` }}>
        <div style={{
            position: "absolute", inset: "30%", borderRadius: "50%",
            background: `radial-gradient(circle,#fff 0%,${color} 30%,transparent 100%)`, filter: "blur(5px)", zIndex: 5
        }} />
        <div style={{
            position: "absolute", inset: "15%", borderRadius: "50%",
            background: `radial-gradient(ellipse,${color}55 0%,${color}22 50%,transparent 75%)`, filter: "blur(6px)"
        }} />
        {[0, 58, 116].map((r, i) => (
            <div key={i} style={{
                position: "absolute", width: "90%", height: "26%", top: "37%", left: "5%",
                background: `linear-gradient(90deg,transparent 5%,${color}${["bb", "99", "66"][i]} 30%,${color}${["ff", "cc", "99"][i]} 50%,${color}${["bb", "99", "66"][i]} 70%,transparent 95%)`,
                borderRadius: "50%", filter: "blur(5px)", transform: `rotate(${r}deg)`, transformOrigin: "center"
            }} />
        ))}
        <div style={{
            position: "absolute", inset: "-15%", borderRadius: "50%",
            background: `radial-gradient(ellipse,${color}22 0%,transparent 70%)`, filter: "blur(12px)"
        }} />
    </div>
);

/* ── Solar system ── */
const PLANETS = [
    { name: "Mercury", r: 50, s: 5, col: "#94a3b8", dur: 4, del: 0 },
    { name: "Venus", r: 73, s: 8, col: "#fbbf24", dur: 7, del: -2 },
    { name: "Earth", r: 100, s: 10, col: "#3b82f6", dur: 10, del: -5, earth: true },
    { name: "Mars", r: 130, s: 7, col: "#ef4444", dur: 14, del: -3 },
    { name: "Jupiter", r: 168, s: 18, col: "#d97706", dur: 20, del: -8 },
    { name: "Saturn", r: 208, s: 13, col: "#f59e0b", dur: 26, del: -12, ring: true },
    { name: "Uranus", r: 244, s: 10, col: "#67e8f9", dur: 33, del: -6 },
    { name: "Neptune", r: 278, s: 10, col: "#818cf8", dur: 38, del: -15 },
];
const SolarSystem = ({ earthGlow }) => (
    <div style={{ position: "relative", width: 620, height: 620 }}>
        {/* Sun */}
        <div style={{
            position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
            width: 42, height: 42, borderRadius: "50%", zIndex: 6,
            background: "radial-gradient(circle,#fff 0%,#fef08a 25%,#f59e0b 65%,#ea580c 100%)",
            boxShadow: "0 0 40px 18px rgba(251,191,36,.55),0 0 100px 50px rgba(251,191,36,.18)"
        }} />
        {PLANETS.map(p => (
            <React.Fragment key={p.name}>
                {/* orbit ring */}
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    width: p.r * 2, height: p.r * 2, marginTop: -p.r, marginLeft: -p.r, borderRadius: "50%",
                    border: p.earth && earthGlow ? "1.5px solid rgba(59,130,246,.55)" : "1px solid rgba(255,255,255,.07)"
                }} />
                {/* rotating container */}
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    width: p.r * 2, height: p.r * 2, marginTop: -p.r, marginLeft: -p.r, borderRadius: "50%",
                    animation: `orbit ${p.dur}s linear infinite`, animationDelay: `${p.del}s`
                }}>
                    {/* planet dot at top */}
                    <div style={{
                        position: "absolute", top: 0, left: "50%",
                        transform: "translate(-50%,-50%)", width: p.s, height: p.s, borderRadius: "50%", zIndex: p.earth ? 8 : 2,
                        background: p.earth ? "radial-gradient(circle at 35% 35%,#93c5fd,#2563eb 60%,#1e3a8a)"
                            : `radial-gradient(circle at 35% 35%,${p.col}ff,${p.col}99)`,
                        boxShadow: p.earth ? "0 0 14px 5px rgba(59,130,246,.85)" : `0 0 5px 2px ${p.col}55`
                    }}>
                        {p.earth && earthGlow && <>
                            <div style={{ position: "absolute", inset: -9, borderRadius: "50%", border: "1.5px solid rgba(59,130,246,.9)", animation: "ePulse 1s ease-out infinite" }} />
                            <div style={{ position: "absolute", inset: -20, borderRadius: "50%", border: "1px solid rgba(59,130,246,.4)", animation: "ePulse 1s ease-out .35s infinite" }} />
                        </>}
                    </div>
                    {p.ring && <div style={{
                        position: "absolute", top: 0, left: "50%",
                        width: p.s * 2.2, height: p.s * 0.55, transform: "translate(-50%,-50%) rotateX(70deg)",
                        border: "2px solid rgba(245,158,11,.5)", borderRadius: "50%"
                    }} />}
                </div>
            </React.Fragment>
        ))}
    </div>
);

/* ── HUD rows ── */
const HR = ({ label, value, accent, blink }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
        <span style={{ color: "#38bdf8", fontSize: "9px", fontWeight: 900, letterSpacing: ".25em", textTransform: "uppercase", minWidth: "68px", fontFamily: "Courier New" }}>{label}</span>
        <span style={{ color: "rgba(255,255,255,.2)", fontSize: 10, margin: "0 6px" }}>│</span>
        <span style={{
            color: accent ? "#fb923c" : "#fff", fontSize: "11px", fontWeight: 900, letterSpacing: ".12em",
            fontFamily: "Courier New", textShadow: accent ? "0 0 10px #fb923c" : "0 0 8px rgba(255,255,255,.4)",
            animation: blink ? "blink .9s step-end infinite" : "none"
        }}>{value}</span>
    </div>
);
const HRR = ({ label, value, accent, blink }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0 }}>
        <span style={{
            color: accent ? "#fb923c" : "#fff", fontSize: "11px", fontWeight: 900, letterSpacing: ".12em",
            fontFamily: "Courier New", textShadow: accent ? "0 0 10px #fb923c" : "0 0 8px rgba(255,255,255,.4)",
            animation: blink ? "blink .9s step-end infinite" : "none"
        }}>{value}</span>
        <span style={{ color: "rgba(255,255,255,.2)", fontSize: 10, margin: "0 6px" }}>│</span>
        <span style={{ color: "#38bdf8", fontSize: "9px", fontWeight: 900, letterSpacing: ".25em", textTransform: "uppercase", minWidth: "68px", textAlign: "right", fontFamily: "Courier New" }}>{label}</span>
    </div>
);

/* ════════════════════ MAIN ════════════════════ */
export default function BootSequence({ onComplete }) {
    const [phase, setPhase] = useState(PHASE.IDLE);
    const [ready, setReady] = useState(false);
    const [status, setStatus] = useState("ALL SYSTEMS NOMINAL");
    const [showBtn, setShowBtn] = useState(true);
    const [cd, setCd] = useState(null);
    const [earthGlow, setEarthGlow] = useState(false);

    const wrap = useRef(); const rocket = useRef(); const flames = useRef();
    const earth = useRef(); const shield = useRef(); const atm = useRef();
    const flash = useRef(); const gWrap = useRef();
    const g1 = useRef(); const g2 = useRef(); const solar = useRef();

    useEffect(() => { initParticlesEngine(async e => { await loadSlim(e); }).then(() => setReady(true)); }, []);

    /* idle float */
    useEffect(() => {
        if (phase !== PHASE.IDLE) return;
        const r = rocket.current;
        gsap.to(r, { y: -14, duration: 2.2, ease: "sine.inOut", repeat: -1, yoyo: true });
        return () => gsap.killTweensOf(r);
    }, [phase]);

    /* countdown → launch */
    const handleLaunch = () => {
        if (phase !== PHASE.IDLE) return;
        setShowBtn(false); setCd(3);
        let n = 3;
        const id = setInterval(() => { n--; if (n <= 0) { clearInterval(id); setCd(null); go(); } else setCd(n); }, 1000);
    };

    const go = () => {
        setPhase(PHASE.IGNITION); setStatus("IGNITION — T-00:00:00");
        gsap.killTweensOf(rocket.current);
        gsap.to(flames.current, { opacity: 1, scaleY: 1, duration: .25, ease: "power2.out" });
        gsap.to(wrap.current, { x: 6, duration: .07, repeat: 10, yoyo: true, ease: "none", onComplete: () => gsap.set(wrap.current, { x: 0 }) });
        setTimeout(() => {
            setStatus("MAX-Q — STRUCTURAL LOAD EXTREME"); setPhase(PHASE.LAUNCH);
            gsap.to(rocket.current, { y: "-200vh", scale: .06, duration: 1.8, ease: "power4.in" });
            gsap.to(flames.current, { scaleY: 4, opacity: .6, duration: 1.6 });
            setTimeout(() => {
                setPhase(PHASE.HYPERDRIVE); setStatus("STAGE SEP — HYPERDRIVE ENGAGED");
                setTimeout(galaxyPhase, 2200);
            }, 1800);
        }, 600);
    };

    /* GALAXY */
    const galaxyPhase = () => {
        setPhase(PHASE.GALAXY); setStatus("GALAXY CLUSTER DETECTED — MILKY WAY + ANDROMEDA");
        gsap.fromTo(gWrap.current, { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" });
        gsap.fromTo(g1.current, { opacity: 0, x: -220 }, { opacity: 1, x: 0, duration: 1.4, ease: "power2.out" });
        gsap.fromTo(g2.current, { opacity: 0, x: 220 }, { opacity: 1, x: 0, duration: 1.4, ease: "power2.out" });
        setTimeout(() => setStatus("ENTERING MILKY WAY — LOCK TRAJECTORY"), 2500);
        setTimeout(() => {
            setStatus("WARP JUMP — TARGET: SOLAR SYSTEM");
            gsap.to(g1.current, { scale: 28, opacity: 0, duration: 1.6, ease: "power3.in" });
            gsap.to(g2.current, { opacity: 0, x: 300, duration: .8, ease: "power2.in" });
            setTimeout(() => { gsap.to(gWrap.current, { opacity: 0, duration: .3 }); setTimeout(solarPhase, 400); }, 1400);
        }, 4200);
    };

    /* SOLAR SYSTEM */
    const solarPhase = () => {
        setPhase(PHASE.SOLAR); setStatus("SOLAR SYSTEM IDENTIFIED — SCANNING PLANETS");
        gsap.fromTo(solar.current, { opacity: 0, scale: .25 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" });
        setTimeout(() => {
            setStatus("▶ EARTH SPOTTED — THIRD ROCK FROM SUN"); setEarthGlow(true);
            setTimeout(reentryPhase, 2500);
        }, 2500);
    };

    /* REENTRY */
    const reentryPhase = () => {
        setPhase(PHASE.REENTRY); setStatus("RE-ENTRY VECTOR LOCKED — HEAT SHIELD ACTIVE");
        gsap.to(solar.current, { opacity: 0, scale: 2, duration: .8, ease: "power2.in" });
        gsap.fromTo(earth.current, { opacity: 0, scale: .05 }, {
            opacity: 1, scale: .42, duration: 1.8, ease: "power2.out",
            onComplete: () => {
                gsap.to(shield.current, { opacity: .9, duration: .4 });
                setTimeout(skydive, 2000);
            }
        });
    };

    /* SKYDIVE / CRASH */
    const skydive = () => {
        setPhase(PHASE.SKYDIVE); setStatus("ATMOSPHERIC ENTRY — BRACE FOR IMPACT");
        gsap.to(shield.current, { opacity: 0, duration: .5 });
        gsap.to(earth.current, {
            scale: 36, duration: 3.2, ease: "power4.in", onComplete: () => {
                setPhase(PHASE.FLASH);
                gsap.to(flash.current, {
                    opacity: 1, duration: .12, ease: "power4.in",
                    onComplete: () => gsap.to(wrap.current, { opacity: 0, duration: .5, delay: .15, onComplete: () => onComplete() })
                });
            }
        });
        gsap.fromTo(atm.current, { opacity: 0 }, { opacity: 1, duration: 1.5, yoyo: true, repeat: 1 });
    };

    const isLaunch = phase === PHASE.LAUNCH || phase === PHASE.IGNITION;
    const isReentry = phase === PHASE.REENTRY || phase === PHASE.SKYDIVE;
    const showRocket = [PHASE.IDLE, PHASE.IGNITION, PHASE.LAUNCH].includes(phase);

    const pOpts = {
        background: { color: { value: "transparent" } }, fpsLimit: 60, particles: {
            number: { value: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase) ? 280 : 140 },
            color: { value: "#ffffff" }, shape: { type: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase) ? "edge" : "circle" },
            opacity: { value: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase) ? 1 : .5 },
            size: { value: { min: .5, max: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase) ? 4 : 2 } },
            move: {
                enable: true, speed: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase) ? 75 : .4,
                direction: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase) ? "top" : "none",
                outModes: { default: "out" }, straight: [PHASE.HYPERDRIVE, PHASE.GALAXY].includes(phase)
            },
        }, detectRetina: true
    };

    const altLabel = phase === PHASE.IDLE ? "408 km" : phase === PHASE.LAUNCH ? "ASCENDING ↑" :
        phase === PHASE.HYPERDRIVE ? "WARP ∞" : phase === PHASE.GALAXY ? "MILKY WAY GALAXY" :
            phase === PHASE.SOLAR ? "SOLAR SYSTEM" : "REENTRY";

    return (
        <div ref={wrap} className="fixed inset-0 overflow-hidden flex items-center justify-center"
            style={{ zIndex: 10000, background: "radial-gradient(ellipse at 50% 60%,#050f24 0%,#020810 55%,#010508 100%)" }}>
            <Styles />

            {/* atmosphere */}
            <div ref={atm} className="absolute inset-0 opacity-0 pointer-events-none" style={{ background: "rgba(80,160,255,.12)", zIndex: 2 }} />

            {/* particles */}
            {ready && <Particles id="tsparticles" className="absolute inset-0" style={{ zIndex: 1 }} options={pOpts} />}

            {/* grid */}
            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: "linear-gradient(rgba(56,189,248,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,.025) 1px,transparent 1px)",
                backgroundSize: "60px 60px", zIndex: 2
            }} />

            {/* corner brackets */}
            {[["top-4 left-4", "border-t-2 border-l-2"], ["top-4 right-4", "border-t-2 border-r-2"],
            ["bottom-4 left-4", "border-b-2 border-l-2"], ["bottom-4 right-4", "border-b-2 border-r-2"]
            ].map(([p, b], i) => <div key={i} className={`absolute ${p} ${b} border-blue-500/25 w-8 h-8 pointer-events-none`} style={{ zIndex: 10 }} />)}

            {/* scan line */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 100 }}>
                <div style={{
                    position: "absolute", left: 0, right: 0, height: "2px",
                    background: "linear-gradient(90deg,transparent,rgba(100,200,255,.14),transparent)",
                    animation: "scan 4s linear infinite"
                }} />
            </div>

            {/* LEFT HUD */}
            <div className="absolute top-8 left-8 z-10 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 mb-2">
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", animation: "blink 1.2s infinite" }} />
                    <span style={{ color: "#34d399", fontSize: "9px", fontWeight: 900, letterSpacing: ".3em", fontFamily: "Courier New" }}>AAKASH-OS v3.0</span>
                </div>
                <div style={{ width: 180, height: 1, background: "linear-gradient(90deg,rgba(56,189,248,.6),transparent)", marginBottom: 6 }} />
                <HR label="MISSION" value="PORTFOLIO-01" />
                <HR label="COORD" value="28.7°N 77.1°E" />
                <HR label="ALT" value={altLabel} accent={isLaunch || phase === PHASE.HYPERDRIVE} blink={phase === PHASE.HYPERDRIVE || phase === PHASE.GALAXY} />
                <HR label="PILOT" value="AAKASH MEDGE" />
                <div style={{ width: 180, height: 1, background: "linear-gradient(90deg,rgba(56,189,248,.6),transparent)", marginTop: 6 }} />
            </div>

            {/* RIGHT HUD */}
            <div className="absolute top-8 right-8 z-10 flex flex-col gap-1.5 items-end">
                <div className="flex items-center gap-2 mb-2">
                    <span style={{ color: "#f87171", fontSize: "9px", fontWeight: 900, letterSpacing: ".3em", fontFamily: "Courier New" }}>SYS STATUS</span>
                    <div style={{
                        width: 6, height: 6, borderRadius: "50%", animation: "blink .8s infinite",
                        background: phase === PHASE.IDLE ? "#34d399" : isLaunch ? "#fb923c" : "#ef4444"
                    }} />
                </div>
                <div style={{ width: 180, height: 1, background: "linear-gradient(270deg,rgba(56,189,248,.6),transparent)", marginBottom: 6 }} />
                <HRR label="STATUS" value={phase.toUpperCase().replace("_", " ")} accent={isLaunch || isReentry} blink={isReentry} />
                <HRR label="FUEL" value={phase === PHASE.IDLE ? "100% ████████" : phase === PHASE.IGNITION ? "98% ███████▌" : "LOW ░░░░░"} accent={phase !== PHASE.IDLE && phase !== PHASE.IGNITION} />
                <HRR label="SHIELD" value={isReentry ? "ACTIVE 🔥" : "STANDBY"} accent={isReentry} blink={isReentry} />
                <HRR label="ENGINE" value={phase === PHASE.IDLE ? "COLD" : isLaunch ? "BURN ▲▲▲" : "OFF"} accent={isLaunch} />
                <div style={{ width: 180, height: 1, background: "linear-gradient(270deg,rgba(56,189,248,.6),transparent)", marginTop: 6 }} />
            </div>

            {/* BOTTOM HUD */}
            <div className="absolute bottom-0 left-0 right-0 z-10 flex justify-between px-8 pb-4">
                <span style={{ color: "rgba(56,189,248,.38)", fontSize: "9px", fontWeight: 700, letterSpacing: ".25em", fontFamily: "Courier New" }}>
                    LAT 28.7°N · LON 77.1°E · VEL {phase === PHASE.HYPERDRIVE ? "299,792 km/s" : phase === PHASE.IDLE ? "0.00 km/s" : "7.8 km/s"}
                </span>
                <span style={{ color: "rgba(56,189,248,.38)", fontSize: "9px", fontWeight: 700, letterSpacing: ".25em", fontFamily: "Courier New" }}>
                    COMMS: NOMINAL · {new Date().toUTCString().slice(0, 25)} UTC
                </span>
            </div>

            {/* ════ EARTH ════ */}
            <div ref={earth} className="absolute" style={{ zIndex: 3, opacity: 0 }}>
                <div ref={shield} className="absolute inset-0 rounded-full opacity-0" style={{
                    background: "radial-gradient(circle,transparent 52%,rgba(255,100,20,.95) 68%,transparent 84%)",
                    transform: "scale(1.35)", filter: "blur(14px)"
                }} />
                <div className="w-72 h-72 rounded-full relative overflow-hidden" style={{
                    boxShadow: "inset -50px -40px 90px rgba(0,0,0,.8),0 0 100px 30px rgba(30,100,220,.55)"
                }}>
                    <img src="/earth.png" alt="Earth" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 28% 20%,rgba(255,255,255,.28) 0%,transparent 44%)" }} />
                    <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 50% 50%,transparent 52%,rgba(0,0,0,.5) 80%,rgba(0,0,0,.92) 100%)" }} />
                </div>
                <div className="absolute inset-0 rounded-full pointer-events-none" style={{
                    background: "radial-gradient(circle,transparent 48%,rgba(70,150,255,.42) 58%,transparent 80%)",
                    transform: "scale(1.26)", filter: "blur(8px)"
                }} />
            </div>

            {/* ════ GALAXY PHASE ════ */}
            <div ref={gWrap} className="absolute inset-0 flex items-center justify-center"
                style={{ zIndex: 8, opacity: 0, gap: 120, pointerEvents: "none" }}>
                {/* Galaxy 1 — Milky Way */}
                <div ref={g1} style={{ opacity: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <div style={{ animation: "gSpin 45s linear infinite,gFloat 5s ease-in-out infinite" }}>
                        <Galaxy size={280} color="#a78bfa" rot={15} />
                    </div>
                    <span style={{ color: "#a78bfa", fontSize: "9px", fontWeight: 900, letterSpacing: ".3em", fontFamily: "Courier New" }}>MILKY WAY — LOCAL GROUP</span>
                </div>
                {/* Galaxy 2 — Andromeda */}
                <div ref={g2} style={{ opacity: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <div style={{ animation: "gSpin 60s linear infinite reverse,gFloat 6s ease-in-out .8s infinite" }}>
                        <Galaxy size={220} color="#38bdf8" rot={-25} />
                    </div>
                    <span style={{ color: "#38bdf8", fontSize: "9px", fontWeight: 900, letterSpacing: ".3em", fontFamily: "Courier New" }}>ANDROMEDA — M31</span>
                </div>
            </div>

            {/* ════ SOLAR SYSTEM ════ */}
            <div ref={solar} className="absolute flex items-center justify-center" style={{ zIndex: 7, opacity: 0 }}>
                <SolarSystem earthGlow={earthGlow} />
                {earthGlow && (
                    <div style={{
                        position: "absolute", top: "8%", left: "50%", transform: "translateX(-50%)",
                        color: "#60a5fa", fontSize: "12px", fontWeight: 900, letterSpacing: ".4em",
                        fontFamily: "Courier New", textShadow: "0 0 18px rgba(59,130,246,.9)",
                        animation: "blink .75s step-end infinite"
                    }}>
                        ▶ EARTH SPOTTED — INITIATING INTERCEPT ◀
                    </div>
                )}
            </div>

            {/* ════ ROCKET ════ */}
            {showRocket && (
                <div className="relative z-10 flex flex-col items-center" style={{ marginTop: "-60px" }}>
                    {phase === PHASE.IGNITION && (
                        <div style={{
                            position: "absolute", width: 200, height: 200, borderRadius: "50%",
                            border: "1px solid rgba(251,146,60,.85)",
                            animation: "ring .8s ease-out infinite",
                            top: "30%", left: "50%"
                        }} />
                    )}
                    <div ref={rocket} className="flex flex-col items-center">
                        <img src="/rocket1.png" alt="Rocket" style={{
                            height: 320, width: "auto", objectFit: "contain", mixBlendMode: "screen",
                            filter: "brightness(1.5) contrast(1.1) drop-shadow(0 0 24px rgba(56,189,248,.65)) drop-shadow(0 0 55px rgba(56,189,248,.3))"
                        }} />
                        {/* flames */}
                        <div ref={flames} className="flex gap-2" style={{ marginTop: -10, opacity: 0, transformOrigin: "top", transform: "scaleY(0)" }}>
                            {[{ w: 14, h: 55, b: 4 }, { w: 26, h: 90, b: 3 }, { w: 14, h: 55, b: 4 }].map((f, i) => (
                                <div key={i} style={{
                                    width: f.w, height: f.h, borderRadius: "55% 55% 40% 40%",
                                    filter: `blur(${f.b}px)`, transformOrigin: "bottom center",
                                    animation: "flame .18s ease-in-out infinite",
                                    background: i === 1
                                        ? "linear-gradient(to top,transparent 0%,#ef4444 20%,#f97316 45%,#fbbf24 72%,#fff 100%)"
                                        : "linear-gradient(to top,transparent 0%,#f97316 35%,#fbbf24 75%,transparent 100%)"
                                }} />
                            ))}
                        </div>
                        <div style={{
                            width: 80, height: 18, background: "radial-gradient(ellipse,rgba(251,146,60,.5) 0%,transparent 80%)",
                            filter: "blur(8px)", marginTop: -6, opacity: phase === PHASE.IGNITION ? 1 : 0, transition: "opacity .3s"
                        }} />
                    </div>
                    {/* name */}
                    <div className="mt-10 text-center" style={{ animation: "fadeUp 1s ease both" }}>
                        <h1 style={{
                            fontSize: "clamp(48px,8vw,78px)", fontWeight: 900, letterSpacing: ".22em",
                            color: "#fff", fontFamily: "'Courier New',monospace", lineHeight: 1,
                            textShadow: "0 0 40px rgba(56,189,248,.6),0 0 80px rgba(56,189,248,.2)"
                        }}>
                            AAKASH<span style={{ color: "#38bdf8" }}>.</span>
                        </h1>
                        <div style={{
                            marginTop: 10, color: "rgba(148,163,184,.8)", fontSize: 11,
                            letterSpacing: ".5em", fontWeight: 700, fontFamily: "Courier New", textTransform: "uppercase"
                        }}>
                            <GlitchText text="DEVELOPER · DESIGNER · ENGINEER" />
                        </div>
                    </div>
                    {/* status + button */}
                    <div className="mt-8 flex flex-col items-center gap-4">
                        <div style={{
                            color: "#38bdf8", fontSize: 10, fontWeight: 700, letterSpacing: ".35em",
                            fontFamily: "Courier New", textTransform: "uppercase", animation: "blink 2s step-end infinite"
                        }}>
                            ▶ {status}
                        </div>
                        {cd !== null && (
                            <div style={{
                                fontSize: 72, fontWeight: 900, color: "#f97316", fontFamily: "Courier New",
                                textShadow: "0 0 30px #f97316,0 0 60px rgba(249,115,22,.5)", lineHeight: 1,
                                animation: "blink .5s step-end infinite"
                            }}>T-{cd}</div>
                        )}
                        {showBtn && (
                            <button onClick={handleLaunch} style={{
                                padding: "14px 48px", background: "transparent", cursor: "pointer",
                                border: "1px solid rgba(56,189,248,.5)", color: "#fff",
                                fontSize: 11, fontWeight: 900, letterSpacing: ".4em",
                                fontFamily: "Courier New", textTransform: "uppercase", transition: "all .3s"
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = "rgba(56,189,248,.12)"; e.currentTarget.style.boxShadow = "0 0 25px rgba(56,189,248,.35)"; }}
                                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.boxShadow = "none"; }}>
                                <span style={{ marginRight: 10, color: "#34d399", animation: "blink 1s infinite" }}>●</span>
                                INITIATE LAUNCH SEQUENCE
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* status text during non-rocket phases */}
            {!showRocket && phase !== PHASE.FLASH && (
                <div style={{
                    position: "absolute", bottom: 80, left: "50%", transform: "translateX(-50%)", zIndex: 20,
                    color: "#38bdf8", fontSize: 11, fontWeight: 700, letterSpacing: ".35em",
                    fontFamily: "Courier New", textTransform: "uppercase", animation: "blink 2s step-end infinite",
                    whiteSpace: "nowrap"
                }}>
                    ▶ {status}
                </div>
            )}

            {/* FLASH */}
            <div ref={flash} className="absolute inset-0 bg-white opacity-0 pointer-events-none" style={{ zIndex: 200 }} />
        </div>
    );
}
