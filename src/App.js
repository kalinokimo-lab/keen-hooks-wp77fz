import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

/* ======================================================================
   1. CONFIGURATION (ENGLISH)
   ====================================================================== */
const CONFIG = {
  brandName: "KALINO TACTICAL",
  whatsappNumber: "+213000000000",
  currency: "DZD",

  products: [
    {
      id: "g1",
      name: "GHOST-01 TACTICAL JACKET",
      desc: "Waterproof. 12 hidden pockets. Kevlar-infused threads.",
      price: 14500,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "g2",
      name: "SURVIVAL CARGO PANTS",
      desc: "Maximum mobility. Tactical drop-down straps.",
      price: 8900,
      image:
        "https://images.unsplash.com/photo-1622519407650-3cb983ce69ce?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "g3",
      name: "COMBAT RIG VEST",
      desc: "Modular attachment system. Bulletproof aesthetic.",
      price: 12000,
      image:
        "https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "g4",
      name: "CYBER-STEP BOOTS",
      desc: "Anti-slip sole. Metallic zip lock. Built for the wasteland.",
      price: 18000,
      image:
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop",
    },
  ],
};

/* ======================================================================
   2. CUSTOM COMPONENTS
   ====================================================================== */

// Custom Crosshair Cursor (PUBG Vibe)
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) =>
      setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 9999,
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
      }}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="16"
          cy="16"
          r="14"
          stroke="#FF003C"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M16 2V8M16 30V24M2 16H8M30 16H24"
          stroke="#FF003C"
          strokeWidth="2"
        />
        <circle cx="16" cy="16" r="2" fill="#FF003C" />
      </svg>
    </motion.div>
  );
};

// Continuous Scrolling Text
const Marquee = ({ text }) => (
  <div
    style={{
      overflow: "hidden",
      whiteSpace: "nowrap",
      background: "#FF003C",
      color: "#000",
      padding: "10px 0",
      borderTop: "1px solid #FFF",
      borderBottom: "1px solid #FFF",
    }}
  >
    <motion.div
      animate={{ x: [0, -1000] }}
      transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
      style={{
        display: "inline-block",
        fontSize: 24,
        fontWeight: 900,
        textTransform: "uppercase",
        letterSpacing: 4,
      }}
    >
      {text}&nbsp;&nbsp;&nbsp;&nbsp;{text}&nbsp;&nbsp;&nbsp;&nbsp;{text}
      &nbsp;&nbsp;&nbsp;&nbsp;{text}
    </motion.div>
  </div>
);

/* ======================================================================
   3. MAIN APPLICATION (THE LABYRINTH)
   ====================================================================== */
export default function KalinoLabyrinth() {
  const [items, setItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Scroll animations
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 15,
    mass: 0.27,
  });
  const heroY = useTransform(smoothProgress, [0, 0.2], ["0%", "40%"]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

  // Loading Sequence
  useEffect(() => {
    setTimeout(() => setLoading(false), 3000);
  }, []);

  // Cart Logic
  const addToCart = (prod) => {
    setItems((prev) => {
      const exist = prev.find((i) => i.id === prod.id);
      if (exist)
        return prev.map((i) =>
          i.id === prod.id ? { ...i, qty: i.qty + 1 } : i
        );
      return [...prev, { ...prod, qty: 1 }];
    });
  };
  const updateQty = (id, num) =>
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + num) } : i
      )
    );
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  const checkoutWhatsApp = () => {
    if (items.length === 0) return;
    let orderList = items
      .map(
        (i) =>
          `[TARGET: ${i.name}] | QTY: ${i.qty} | COST: ${i.price * i.qty} ${
            CONFIG.currency
          }`
      )
      .join("\n");
    let msg = encodeURIComponent(
      `🚨 *NEW DEPLOYMENT REQUIRED* 🚨\n\n${orderList}\n\n*TOTAL THREAT LEVEL:* ${total} ${CONFIG.currency}\n\nAwaiting confirmation.`
    );
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${msg}`,
      "_blank"
    );
  };

  return (
    <div
      style={{
        backgroundColor: "#050505",
        minHeight: "100vh",
        color: "#E0E0E0",
        overflowX: "hidden",
        cursor: "none",
      }}
    >
      <CustomCursor />

      {/* STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Share Tech Mono', monospace; }
        ::-webkit-scrollbar { display: none; }
        
        .glitch { position: relative; color: white; }
        .glitch::before, .glitch::after {
          content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        }
        .glitch::before { left: 2px; text-shadow: -1px 0 red; clip: rect(24px, 550px, 90px, 0); animation: glitch-anim-2 3s infinite linear alternate-reverse; }
        .glitch::after { left: -2px; text-shadow: -1px 0 blue; clip: rect(85px, 550px, 140px, 0); animation: glitch-anim 2.5s infinite linear alternate-reverse; }
        
        @keyframes glitch-anim {
          0% { clip: rect(11px, 9999px, 83px, 0); } 20% { clip: rect(51px, 9999px, 20px, 0); }
          40% { clip: rect(74px, 9999px, 66px, 0); } 60% { clip: rect(100px, 9999px, 24px, 0); }
          80% { clip: rect(2px, 9999px, 80px, 0); } 100% { clip: rect(35px, 9999px, 99px, 0); }
        }

        .brutal-btn {
          background: transparent; color: #FF003C; border: 1px solid #FF003C;
          padding: 15px 30px; font-size: 16px; font-weight: bold; text-transform: uppercase;
          cursor: none; position: relative; overflow: hidden; transition: 0.3s;
        }
        .brutal-btn:hover { background: #FF003C; color: #000; box-shadow: 0 0 20px #FF003C; }
        
        .noise {
          position: fixed; inset: 0; pointer-events: none; z-index: 9999; opacity: 0.05;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="noise" />

      {/* ── LOADER (BOOT SEQUENCE) ── */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              background: "#050505",
              zIndex: 10000,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              color: "#FF003C",
            }}
          >
            <motion.h1
              animate={{ opacity: [0, 1, 0, 1] }}
              transition={{ duration: 0.5, repeat: 3 }}
              style={{ fontSize: 60, fontWeight: "bold" }}
            >
              INITIALIZING...
            </motion.h1>
            <p style={{ marginTop: 20, letterSpacing: 5 }}>
              SYSTEM OVERRIDE BY KALINO
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          padding: "20px 40px",
          zIndex: 100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mixBlendMode: "difference",
        }}
      >
        <h2
          style={{
            fontSize: 24,
            fontWeight: "bold",
            color: "#FFF",
            letterSpacing: 4,
          }}
        >
          KALINO
        </h2>
        <button
          onClick={() => setCartOpen(true)}
          className="brutal-btn"
          style={{ padding: "10px 20px" }}
        >
          [ ARMORY: {items.length} ]
        </button>
      </nav>

      {/* ── HERO SECTION (WEAPON DRAWING & PARALLAX) ── */}
      <motion.section
        style={{
          y: heroY,
          opacity: heroOpacity,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Animated Tactical Rifle SVG */}
        <div
          style={{
            position: "absolute",
            top: "45%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "80vw",
            maxWidth: 800,
            opacity: 0.1,
            zIndex: 0,
          }}
        >
          <svg
            viewBox="0 0 100 40"
            fill="none"
            stroke="#FF003C"
            strokeWidth="0.5"
          >
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, delay: 3, ease: "easeInOut" }}
              d="M10,20 L30,20 L32,15 L45,15 L50,20 L80,20 L82,22 L82,24 L55,24 L50,30 L45,30 L42,24 L30,24 L25,35 L20,35 L22,24 L10,24 Z"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 4 }}
              d="M45,15 L45,10 L50,10 L50,15 M70,20 L75,20"
            />
          </svg>
        </div>

        <h1
          className="glitch"
          data-text="SURVIVE THE STREETS"
          style={{
            fontSize: "clamp(40px, 8vw, 120px)",
            fontWeight: "bold",
            zIndex: 1,
            textAlign: "center",
            lineHeight: 1,
          }}
        >
          SURVIVE THE <br /> STREETS
        </h1>
        <p
          style={{
            marginTop: 20,
            color: "#888",
            fontSize: "clamp(14px, 2vw, 20px)",
            letterSpacing: 4,
            zIndex: 1,
          }}
        >
          TACTICAL GEAR FOR THE MODERN WASTELAND.
        </p>
      </motion.section>

      <Marquee text="DROP 01 // NO MERCY // SECURE YOUR GEAR //" />

      {/* ── THE LABYRINTH (ASYMMETRIC PRODUCT GRID) ── */}
      <section
        style={{ padding: "150px 5vw", position: "relative", zIndex: 10 }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "20px",
          }}
        >
          {CONFIG.products.map((prod, index) => {
            // Complex grid placement logic to make it look like a maze
            const colSpan =
              index === 0
                ? "span 12"
                : index === 1
                ? "span 7"
                : index === 2
                ? "span 5"
                : "span 12";
            const height = index === 0 ? "70vh" : "50vh";

            return (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 100, filter: "blur(20px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                style={{
                  gridColumn: colSpan,
                  height: height,
                  position: "relative",
                  border: "1px solid #333",
                  overflow: "hidden",
                  group: "true",
                }}
              >
                <img
                  src={prod.image}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.6,
                    transition: "0.5s",
                    filter: "grayscale(100%)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.filter = "grayscale(0%)";
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.filter = "grayscale(100%)";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    padding: 30,
                    background: "linear-gradient(transparent, #000)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >
                    <div>
                      <p style={{ color: "#FF003C", letterSpacing: 2 }}>
                        [ ITEM {index + 1} ]
                      </p>
                      <h2
                        style={{
                          fontSize: "clamp(20px, 3vw, 40px)",
                          fontWeight: "bold",
                          textTransform: "uppercase",
                        }}
                      >
                        {prod.name}
                      </h2>
                      <p style={{ color: "#888", marginTop: 10 }}>
                        {prod.desc}
                      </p>
                    </div>
                    <button
                      onClick={() => addToCart(prod)}
                      className="brutal-btn"
                    >
                      ACQUIRE // {prod.price} {CONFIG.currency}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Marquee text="SYSTEM COMPROMISED // STOCK RUNNING LOW //" />

      {/* ── FOOTER ── */}
      <footer
        style={{
          padding: "100px 5vw",
          borderTop: "1px solid #333",
          textAlign: "center",
          position: "relative",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(60px, 15vw, 200px)",
            color: "#111",
            fontWeight: "bold",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            zIndex: 0,
          }}
        >
          KALINO
        </h1>
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ color: "#FF003C", fontSize: 24, marginBottom: 20 }}>
            END OF THE LINE.
          </p>
          <p style={{ color: "#555" }}>
            © 2024 KALINO TACTICAL. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

      {/* ── CART DRAWER (THE ARMORY) ── */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.9)",
                zIndex: 200,
              }}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "tween",
                ease: [0.76, 0, 0.24, 1],
                duration: 0.6,
              }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "min(500px, 100vw)",
                background: "#0A0A0A",
                borderLeft: "2px solid #FF003C",
                zIndex: 201,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  padding: 30,
                  borderBottom: "1px solid #333",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <h2 style={{ fontSize: 30, color: "#FF003C" }}>// ARMORY</h2>
                <button
                  onClick={() => setCartOpen(false)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#FFF",
                    fontSize: 24,
                    cursor: "none",
                  }}
                >
                  [X]
                </button>
              </div>

              <div style={{ flex: 1, overflowY: "auto", padding: 30 }}>
                {items.length === 0 ? (
                  <p
                    style={{
                      color: "#444",
                      textAlign: "center",
                      marginTop: 100,
                      fontSize: 20,
                    }}
                  >
                    NO GEAR SELECTED.
                  </p>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 20,
                    }}
                  >
                    {items.map((item) => (
                      <motion.div
                        layout
                        key={item.id}
                        style={{
                          border: "1px solid #333",
                          padding: 15,
                          display: "flex",
                          gap: 15,
                        }}
                      >
                        <img
                          src={item.image}
                          style={{
                            width: 80,
                            height: 100,
                            objectFit: "cover",
                            filter: "grayscale(100%)",
                          }}
                          alt=""
                        />
                        <div
                          style={{
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                        >
                          <div>
                            <h4 style={{ fontSize: 18 }}>{item.name}</h4>
                            <p style={{ color: "#FF003C" }}>
                              {item.price} {CONFIG.currency}
                            </p>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              gap: 10,
                              alignItems: "center",
                            }}
                          >
                            <button
                              onClick={() =>
                                item.qty > 1
                                  ? updateQty(item.id, -1)
                                  : remove(item.id)
                              }
                              style={{
                                background: "#222",
                                color: "#FFF",
                                border: "none",
                                padding: "5px 10px",
                                cursor: "none",
                              }}
                            >
                              -
                            </button>
                            <span>{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              style={{
                                background: "#222",
                                color: "#FFF",
                                border: "none",
                                padding: "5px 10px",
                                cursor: "none",
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div
                  style={{
                    padding: 30,
                    borderTop: "1px solid #333",
                    background: "#000",
                  }}
                >
                  <h3
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 20,
                    }}
                  >
                    THREAT LEVEL:{" "}
                    <span style={{ color: "#FF003C" }}>
                      {total} {CONFIG.currency}
                    </span>
                  </h3>
                  <button
                    className="brutal-btn"
                    onClick={checkoutWhatsApp}
                    style={{ width: "100%", padding: 20, fontSize: 18 }}
                  >
                    INITIATE DEPLOYMENT (WHATSAPP)
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
