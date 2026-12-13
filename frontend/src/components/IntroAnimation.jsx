import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const text1 = "Intelligence Beyond Limits";
const text2 = "Where Quantum Computing";
const text3 = "Meets Artificial Intelligence";

const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('initial'); 

  useEffect(() => {
    // 0-0.3s: Show orb
    const t1 = setTimeout(() => setPhase('text'), 300);
    // 0.3-2s: Text is shown and reads out
    const t2 = setTimeout(() => setPhase('expand'), 2000);
    // 2-3s: Orb scales up massively
    const t3 = setTimeout(() => setPhase('fade'), 3000);
    // 3-3.5s: The dark inside of the orb dissolves to reveal the dashboard
    const t4 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <>
      <style>{`
        .intro-container {
          position: fixed;
          top: 0; left: 0;
          width: 100vw;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #a3afba; /* Matches the exact background color of the new uploaded image */
          overflow: hidden;
          z-index: 9999;
          transition: opacity 1s ease;
        }

        .intro-container.fade-out {
          opacity: 0;
        }

        .orb-wrapper {
          position: absolute;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: transform 1s cubic-bezier(0.65, 0, 0.35, 1);
        }

        .orb-wrapper.expand {
          transform: scale(50); /* Massive zoom to go inside the orb */
        }

        .fluid-orb {
          position: relative;
          width: 550px;
          height: 550px;
          background-image: url('/orb-ref.png');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          /* Softly mask out the edges of the image so there is no hard border crop */
          -webkit-mask-image: radial-gradient(circle at center, black 55%, transparent 68%);
          mask-image: radial-gradient(circle at center, black 55%, transparent 68%);
          
          /* Organic morphing animation applied via scale and rotate rather than border-radius to avoid sharp clipping */
          animation: morphAndPulse 8s ease-in-out infinite alternate;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        @keyframes morphAndPulse {
          0% {
            transform: scale(1) rotate(0deg);
          }
          50% {
            transform: scale(1.03) scaleX(0.97) rotate(2deg);
          }
          100% {
            transform: scale(1) scaleY(0.97) rotate(-2deg);
          }
        }

        .text-glow {
          text-shadow: 0px 4px 15px rgba(0, 0, 0, 1), 0px 0px 25px rgba(0,0,0,0.8);
        }
      `}</style>

      <div className={`intro-container ${phase === 'fade' ? 'fade-out' : ''}`}>
        {/* We scale the wrapper, not the container, so we zoom INTO the orb */}
        <div className={`orb-wrapper ${phase === 'expand' || phase === 'fade' ? 'expand' : ''}`}>
          <div className="fluid-orb"></div>
        </div>

        <div className="absolute z-[2] flex flex-col items-center text-center px-6 w-full">
          <AnimatePresence>
            {phase === 'text' && (
              <motion.div
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.1 }}
                transition={{ duration: 0.8 }}
                variants={{
                  hidden: { opacity: 1 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.04 }
                  }
                }}
                className="text-3xl md:text-5xl font-bold text-white text-glow text-center leading-[1.3]"
              >
                <div>
                  {text1.split("").map((char, i) => (
                    <motion.span key={`s1-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                      {char}
                    </motion.span>
                  ))}
                </div>
                <div className="mt-2">
                  {text2.split("").map((char, i) => (
                    <motion.span key={`s2-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                      {char}
                    </motion.span>
                  ))}
                </div>
                <div>
                  {text3.split("").map((char, i) => (
                    <motion.span key={`s3-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                      {char}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default IntroAnimation;
