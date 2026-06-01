import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate, useAnimation } from 'motion/react';
import { ArrowUp, Menu, Edit, User, MoreHorizontal, Signal, Wifi, BatteryFull } from 'lucide-react';

// --- INTRO STAGE CONSTANTS & COMPONENT (Grafting Stage 1) ---
const characterVideo = "./assets/local/host-tablet.mp4";
const heroProductVideo = "./assets/local/hero-product-video.mp4";
const topOneVideo = "./assets/local/top1-video.mp4";
const recommendationVideos = [
  "./assets/local/recommend-01.mp4",
  "./assets/local/recommend-02.mp4",
  "./assets/local/recommend-03.mp4",
  "./assets/local/recommend-04.mp4",
  "./assets/local/recommend-05.mp4"
];
const EASE_OUT = [0.16, 1, 0.3, 1];
const EASE_SOFT = [0.22, 1, 0.36, 1];
const EASE_IN_OUT = [0.65, 0, 0.35, 1];
const FOREGROUND_SHIFT_Y = 0;
const introIcons = [
  { id: 1, src: "https://imghosting.in/host/kt2atk", left: "6%", top: "45%", delay: 0 },
  { id: 2, src: "https://imghosting.in/host/jek2zd", left: "14%", top: "68%", delay: 0.15 },
  { id: 3, src: "https://imghosting.in/host/ratkc7", left: "84%", top: "52%", delay: 0.3 },
  { id: 4, src: "https://imghosting.in/host/jbmeu8", left: "17%", top: "18%", delay: 0.45 },
  { id: 5, src: "https://imghosting.in/host/z17ywi", left: "75%", top: "22%", delay: 0.6 },
];
const TABLET_LEFT = "55%";
const TABLET_TOP = "60%";

const IntroStage: React.FC = () => {
  const controls = useAnimation();
  const sceneControls = useAnimation();

  useEffect(() => {
    let isMounted = true;
    const runAnimation = async () => {
      if (!isMounted) return;
      
      await controls.start((icon: any) => {
        const totalDuration = 4.0; 
        const actionStartTime = 2.8 + (Math.random() * 0.2); 
        const jumpDuration = 0.2;
        const flyDuration = 0.45;
        
        const tStartAction = actionStartTime / totalDuration;
        const tJump = (actionStartTime + jumpDuration) / totalDuration;
        const tEnd = (actionStartTime + jumpDuration + flyDuration) / totalDuration;

        const randomJumpHeight = -25 - (Math.random() * 35); 

        return {
          scale: [0, 1.2, 1, 1, 1.1, 0],
          opacity: [0, 1, 1, 1, 1, 0],
          left: [icon.left, icon.left, icon.left, icon.left, icon.left, TABLET_LEFT],
          top: [icon.top, icon.top, icon.top, icon.top, icon.top, TABLET_TOP],
          y: [0, 0, 0, 0, randomJumpHeight, 60],
          rotate: [0, 0, 0, 0, -15, 30],
          transition: {
            duration: totalDuration,
            times: [0, 0.05, 0.15, tStartAction, tJump, tEnd],
            ease: ["easeOut", "easeOut", "linear", "easeInOut", "easeIn", "easeIn"]
          }
        };
      });
    };
    runAnimation();
    return () => { isMounted = false; };
  }, [controls]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-gradient-to-b from-[#e1edf9] via-[#ecf3fa] to-white flex flex-col items-center justify-center py-6 font-sans overflow-hidden"
    >
      <motion.div animate={sceneControls} className="w-full flex-col flex items-center justify-center">
        <div className="relative w-full max-w-[1000px] aspect-video flex items-center justify-center mb-0 md:mb-4 shrink-0 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[60%] bg-white rounded-full blur-[80px] opacity-60 pointer-events-none" />
          <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-[30%] h-[50%] bg-orange-50/30 rounded-full blur-[60px] opacity-40 pointer-events-none" />
          {introIcons.map((icon) => (
            <motion.img
              key={icon.id}
              src={icon.src}
              custom={icon}
              animate={controls}
              initial={{ left: icon.left, top: icon.top, scale: 0, opacity: 0 }}
              className="absolute w-12 h-12 md:w-20 md:h-20 rounded-full bg-white object-cover z-20 pointer-events-none border border-gray-100/50 shadow-[0_4px_15px_rgba(0,0,0,0.06)]"
            />
          ))}
          <div className="absolute inset-x-0 top-0 bottom-0 w-full h-full z-10 pointer-events-none" style={{ mixBlendMode: 'multiply' }}>
            <video 
              src={characterVideo} 
              autoPlay loop muted playsInline
              className="w-full h-full block object-cover object-center scale-[1.3] md:scale-[1.08]"
              style={{
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 66%, rgba(0,0,0,0.36) 80%, transparent 95%), radial-gradient(ellipse 34% 76% at center 47%, black 42%, rgba(0,0,0,0.66) 58%, transparent 80%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 66%, rgba(0,0,0,0.36) 80%, transparent 95%), radial-gradient(ellipse 34% 76% at center 47%, black 42%, rgba(0,0,0,0.66) 58%, transparent 80%)',
                WebkitMaskComposite: 'destination-in',
                maskComposite: 'intersect'
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- EXISTING HERO ANIMATION STAGE (Stage 2) ---
// Fisheye Lens Effect Component
function FisheyeCard({ scrollY, className, delay, isMorphTarget, size = 'md', rank, imageUrl, videoUrl, word: customWord, isResetting, colIndex = 2, cropVideoToTop = false }: { scrollY: any, className: string, delay?: number, isMorphTarget?: boolean, size?: 'sm' | 'md' | 'lg', rank?: string, key?: string, imageUrl?: string, videoUrl?: string, word?: string, isResetting?: boolean, colIndex?: number, cropVideoToTop?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [baseY, setBaseY] = useState(0);
  const [height, setHeight] = useState(0);

  // Generate a random word once or use provided word
  const word = React.useMemo(() => {
     if (customWord) return customWord;
     const words = ['人气', '热卖', '功能', '户外', '居家', '防晒', '经典', '潮流', '舒适', '必入', '爆款', '网红', '抢购', '极简', '推荐', '优选'];
     return words[Math.floor(Math.random() * words.length)];
  }, [customWord]);

  // Variations for image display focusing on top-alignment
  const imageStyles = React.useMemo(() => {
     const scales = ['scale-100', 'scale-105', 'scale-110'];
     return {
        pos: 'object-top',
        scale: scales[Math.floor(Math.random() * scales.length)]
     };
  }, []);

  useEffect(() => {
    if (ref.current) {
      setBaseY(ref.current.offsetTop);
      setHeight(ref.current.offsetHeight);
    }
  }, []);

  const scale = useTransform(scrollY, (y: number) => {
    const activeY = baseY + y + height / 2; 
    const distance = Math.abs(activeY - 230); // Center on container half-height (460/2)
    // Sharper lens formula for silkier focus shifts
    const normalizedDistance = Math.min(1, distance / 600);
    return 1 - (Math.pow(normalizedDistance, 2.2) * 0.4);
  });

  const translateY = useTransform(scrollY, (y: number) => {
    const activeY = baseY + y + height / 2;
    const distanceToCenter = activeY - 230; 
    return y - (distanceToCenter * 0.15); 
  });

  // Calculate scatter positions for a true "inflationary" radial explosion effect
  const scatterParams = React.useMemo(() => {
    // Determine the general direction based on column index
    // 0: FarLeft, 1: InnerLeft, 2: Center, 3: InnerRight, 4: FarRight
    // Angles in degrees (0 is horizontal right, 90 is down, 180 is left, 270 is up)
    const columnBaseAngles = [180, 225, 270, 315, 360];
    const baseAngle = columnBaseAngles[colIndex];
    
    // Add jitter for a more organic, "scattered" look
    const jitter = (Math.random() - 0.5) * 45; 
    const angle = ((baseAngle + jitter) * Math.PI) / 180;
    
    // Large distance to ensure items clear the screen completely
    const dist = 1800 + Math.random() * 600;
    
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      rotate: (Math.random() - 0.5) * 90,
    };
  }, [colIndex]);

  // Determine text size classes based on card size
  const textSizeClass = {
     sm: 'text-[9px] md:text-[11px] bottom-1.5 left-2 md:bottom-2 md:left-2.5',
     md: 'text-[11px] md:text-[13px] bottom-2 left-2.5 md:bottom-2.5 md:left-3',
     lg: 'text-[14px] md:text-[16px] bottom-3 left-3 md:bottom-4 md:left-4'
  }[size];

  const rankSizeClass = {
     sm: 'text-[9px] md:text-[11px] bottom-1.5 right-2 md:bottom-2 md:right-2.5',
     md: 'text-[11px] md:text-[13px] bottom-2 right-2.5 md:bottom-2.5 md:right-3',
     lg: 'text-[14px] md:text-[16px] bottom-3 right-3 md:bottom-4 md:right-4'
  }[size];

  const rankColor = rank === 'TOP 1' ? 'text-[#FFD700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]' : 'text-white/90';

  // Omit the parent overflow-hidden to prevent 150 instances of GPU clip masks. 
  // Trust the children to be correctly sized and rounded instead.
  if (isMorphTarget) {
      return (
          <motion.div 
            ref={ref as React.RefObject<HTMLDivElement>} 
            style={{ scale, y: translateY, transformOrigin: "center", willChange: "transform", zIndex: 10 }} 
            animate={isResetting ? { 
              x: scatterParams.x, 
              y: scatterParams.y, 
              rotate: scatterParams.rotate,
              opacity: 0, 
              scale: 5.5,
              filter: "blur(15px)" 
            } : {}}
            transition={{ duration: 1.1, ease: EASE_SOFT }}
            className="w-full shrink-0 relative flex"
          >
              <motion.div 
                layoutId="phone-module" 
                className={`${className} relative overflow-hidden bg-[#f0f0f2]/60`} 
	                style={{ 
	                  transform: "translateZ(0)",
	                  borderRadius: "32px"
	                }}
              >
                  <video 
                    key="top1-fixed-video"
                    src={videoUrl || topOneVideo} 
                    autoPlay loop muted playsInline 
                    className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none rounded-[inherit]"
                    style={{ 
                      opacity: 1, 
                      visibility: 'visible'
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none rounded-b-[inherit]" />
                  <span className={`absolute font-bold text-white tracking-wide z-10 ${textSizeClass}`}>{word}</span>
                  {rank && <span className={`absolute font-black tracking-wide italic z-10 ${rankColor} ${rankSizeClass}`}>{rank}</span>}
              </motion.div>
          </motion.div>
      );
  }

  return (
      <motion.div
           ref={ref as React.RefObject<HTMLDivElement>}
           initial={{ opacity: 0 }}
           animate={isResetting ? { 
              x: scatterParams.x, 
              y: scatterParams.y, 
              rotate: scatterParams.rotate,
              opacity: 0, 
              scale: 5.5,
              filter: "blur(15px)" 
           } : { opacity: 1 }}
           transition={isResetting ? { duration: 0.9, ease: "easeIn" } : { duration: 0.8, delay, ease: EASE_SOFT }}
           style={{ 
             scale, 
             y: translateY, 
             transformOrigin: "center", 
             willChange: "transform", 
             transform: "translateZ(0)"
           }}
           className={`${className} relative overflow-hidden`}
      >
          {videoUrl ? (
            <video 
              src={videoUrl.endsWith('.mp4') ? videoUrl : `${videoUrl}.mp4`} 
              autoPlay loop muted playsInline 
              className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 pointer-events-none rounded-[inherit] ${cropVideoToTop ? '' : imageStyles.scale}`}
              style={cropVideoToTop ? { transform: 'scale(1.46)', transformOrigin: 'top center', objectPosition: 'top center' } : undefined}
            />
          ) : imageUrl && (
            <motion.img 
              src={imageUrl} 
              alt="recommendation" 
              className={`absolute inset-0 w-full h-full object-cover rounded-[inherit] ${imageStyles.pos} ${imageStyles.scale} pointer-events-none`} 
            />
          )}
          <div className="absolute inset-x-[-1px] bottom-[-1px] h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none rounded-b-[inherit]" />
          <span className={`absolute font-bold text-white tracking-wide ${textSizeClass}`}>{word}</span>
          {rank && <span className={`absolute font-black tracking-wide italic z-10 ${rankColor} ${rankSizeClass}`}>{rank}</span>}
      </motion.div>
  );
}

  // Share higher-quality physics configuration
  const transitionConfig = {
    type: "spring",
    stiffness: 220, 
    damping: 30,    
    mass: 0.95       
  };

export const AppContent: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  const GRID_IMAGES = [
    "https://imghosting.in/host/fgh33v",
    "https://imghosting.in/host/rz469g",
    "https://imghosting.in/host/9uwe6e",
    "https://imghosting.in/host/3m4fdz",
    "https://imghosting.in/host/g86hus",
    "https://imghosting.in/host/p41cze",
    "https://imghosting.in/host/9i3xmv",
    "https://imghosting.in/host/hq9iuo",
    "https://imghosting.in/host/7w0738",
    "https://imghosting.in/host/ddjcrx",
    "https://imghosting.in/host/2if5s8",
    "https://imghosting.in/host/zzidyt",
    "https://imghosting.in/host/qyddt5",
    "https://imghosting.in/host/46w9ly",
    "https://imghosting.in/host/7018zp"
  ];

  const columnPools = React.useMemo(() => {
    return Array.from({length: 5}).map((_, colIndex) => {
      return Array.from({length: 35}).map((_, itemIndex) => {
        const offset = itemIndex + colIndex * 6;
        return GRID_IMAGES[offset % GRID_IMAGES.length];
      });
    });
  }, []);

  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isSent, setIsSent] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [showPanels, setShowPanels] = useState(false);
  const [isPhoneFading, setIsPhoneFading] = useState(false);
  const [isGridView, setIsGridView] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const fullText = '我想买一件适合夏季户外穿的T恤';
  const scrollY = useMotionValue(0);

  useEffect(() => {
    if (isSent) {
      const panelTimer = setTimeout(() => {
        setShowPanels(true);
      }, 1450);
      return () => clearTimeout(panelTimer);
    }
  }, [isSent]);

  useEffect(() => {
    if (showPanels) {
      const fadeTimer = setTimeout(() => {
        setIsPhoneFading(true);
      }, 2150); 

      const gridTimer = setTimeout(() => {
        setIsGridView(true);
        setIsScrolling(true);
      }, 2850); 

      return () => { clearTimeout(fadeTimer); clearTimeout(gridTimer); };
    }
  }, [showPanels]);

  // isScrolling is now controlled directly by the gridTimer to remove any visual pause.
  useEffect(() => {
    // Left empty since we merged the state update above, 
    // but kept the hook shape to minimize git diffs if needed.
  }, [isGridView]);

  useEffect(() => {
    const startDelay = setTimeout(() => {
      let currentIndex = 0;
      const typeNext = () => {
        if (currentIndex <= fullText.length) {
          setTypedText(fullText.slice(0, currentIndex));
          currentIndex++;
          const variance = Math.random() * 28 - 14;
          setTimeout(typeNext, 62 + variance);
        } else {
          setIsTyping(false);
          setTimeout(() => {
            setIsButtonHovered(true);
            setTimeout(() => {
              setIsButtonHovered(false);
              setIsSent(true);
            }, 260);
          }, 520);
        }
      };
      typeNext();
    }, 900);

    return () => clearTimeout(startDelay);
  }, []);

  // Add state for reset animation
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (isGridView) {
      const resetTriggerTimer = setTimeout(() => {
        setIsResetting(true);
      }, 4300);
      
      const resetDispatchTimer = setTimeout(() => {
        onReset();
      }, 5650);
      
      return () => { clearTimeout(resetTriggerTimer); clearTimeout(resetDispatchTimer); };
    }
  }, [isGridView, onReset]);

  useEffect(() => {
    if (isScrolling) {
      scrollY.set(0);
      const controls = animate(scrollY, -110, {
        duration: 1.65,
        ease: EASE_SOFT
      });

      return () => controls.stop();
    }
  }, [isScrolling, scrollY]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans tracking-wide overflow-x-hidden pb-10">
      <div className="w-full flex flex-col items-center justify-center" style={{ transform: `translateY(${FOREGROUND_SHIFT_Y}px)` }}>
      
      {/* Top Section with Hero / Phone Transition */}
      <AnimatePresence mode="popLayout">
        {!isSent ? (
          <motion.div 
            key="hero-view"
            className="relative mb-20 mt-10 flex justify-center w-full"
          >
            {/* Square Media Module */}
            <motion.div
              layoutId="media-module"
              layout
              initial={{ opacity: 0, y: 140, x: -16, scale: 0.85, rotate: -4, borderRadius: 24 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, borderRadius: 24 }}
              transition={{ ...transitionConfig, duration: 1.45, ease: EASE_SOFT }}
              style={{ overflow: "hidden", transform: "translateZ(0)" }}
              className="w-[280px] h-[360px] md:w-[320px] md:h-[400px] bg-[#f4f4f5] origin-center z-0"
            >
              <video 
                src={heroProductVideo}
                autoPlay loop muted playsInline
                className="w-full h-full object-cover object-top scale-[1.05]"
              />
            </motion.div>

            {/* Input Box Module */}
            <motion.div
              layoutId="input-module"
              layout
              initial={{ opacity: 0, y: 100, x: "-43%", scale: 0.85, rotate: 3, borderRadius: 100, borderTopRightRadius: 100 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                x: "-50%", 
                scale: 1, 
                rotate: 0,
                borderRadius: 100,
                borderTopRightRadius: 100,
                boxShadow: isTyping 
                  ? "0 4px 12px rgba(0,0,0,0.05), 0 0 30px rgba(96,165,250,0.5)"
                  : "0 12px 40px rgba(0,0,0,0.12)"
              }}
              transition={{ ...transitionConfig, delay: 0.18 }}
              style={{ overflow: "hidden", transform: "translateZ(0)" }}
              className="absolute bottom-[172px] origin-bottom left-1/2 w-[90%] md:w-[360px] bg-white py-3.5 px-6 flex items-center justify-between border border-gray-50/50 z-10"
            >
              <div className="flex items-center text-gray-800 font-medium text-base h-6">
                {typedText}
                {isTyping && (
                  <span className="inline-block w-[2px] h-[18px] bg-gray-400 ml-1 animate-pulse align-middle"></span>
                )}
              </div>
              <button 
                onClick={() => {
                  setIsSent(true);
                  setTypedText(fullText);
                  setIsTyping(false);
                  setIsButtonHovered(false);
                }}
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
                className={`relative w-[32px] h-[32px] flex items-center justify-center flex-shrink-0 transition-all duration-300 cursor-pointer ${isButtonHovered ? 'bg-black scale-110 shadow-lg' : 'bg-[#1a1a1a] scale-100'} rounded-full`}
                style={{ zIndex: 50 }}
              >
                {/* Intense glowing pulse ring during typing */}
                {isTyping && (
                   <span className="absolute inset-0 rounded-full bg-blue-500 opacity-20 animate-ping" style={{ animationDuration: '1.2s' }}></span>
                )}
                {/* Secondary pulse for more intensity */}
                {isTyping && (
                   <span className="absolute inset-0 rounded-full border-2 border-blue-400 opacity-30 animate-pulse"></span>
                )}
                <ArrowUp className="w-4 h-4 text-white relative z-10" strokeWidth={3} />
              </button>
            </motion.div>
          </motion.div>
        ) : !isGridView ? (
          <motion.div
            key="phone-container"
            initial={{ opacity: 0, filter: "blur(24px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.45, ease: EASE_SOFT }}
            className="relative z-20 flex flex-col items-center mt-[20px]"
          >
              <motion.div
                className="relative z-20"
                initial={{ y: 96, scale: 0.96, opacity: 1 }}
                animate={{ 
                  opacity: isPhoneFading ? 0 : 1,
                  y: showPanels ? 18 : 58,
                  scale: showPanels ? 0.9 : 1,
                  filter: isPhoneFading ? "blur(18px)" : "blur(0px)"
                }}
                exit={{ opacity: 0, scale: 0.78, filter: "blur(28px)" }}
                transition={isPhoneFading ? { duration: 0.72, ease: EASE_SOFT } : (!showPanels ? { duration: 1.45, ease: EASE_SOFT } : { ...transitionConfig, ease: EASE_SOFT })}
                style={{ transformOrigin: "center" }}
              >
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 1, filter: "blur(0px)" }}
                  animate={{
                    opacity: isPhoneFading ? 0 : 1,
                    filter: isPhoneFading ? "blur(18px)" : "blur(0px)"
                  }}
                  exit={{ opacity: 0, filter: "blur(28px)" }}
                  transition={isPhoneFading ? { duration: 0.72, ease: EASE_SOFT } : (!showPanels ? { duration: 1.45, ease: EASE_SOFT } : { ...transitionConfig, ease: EASE_SOFT })}
                  className="absolute inset-0 z-0 pointer-events-none"
                >
                  <div className="absolute left-[-5px] top-[130px] h-[48px] w-[5px] rounded-l-full bg-gradient-to-b from-[#686b72] via-[#17181b] to-[#3e4147] shadow-[inset_1px_0_1px_rgba(255,255,255,0.22),-1px_0_2px_rgba(0,0,0,0.22)]" />
                  <div className="absolute left-[-5px] top-[198px] h-[74px] w-[5px] rounded-l-full bg-gradient-to-b from-[#686b72] via-[#17181b] to-[#3e4147] shadow-[inset_1px_0_1px_rgba(255,255,255,0.22),-1px_0_2px_rgba(0,0,0,0.22)]" />
                  <div className="absolute right-[-5px] top-[180px] h-[94px] w-[5px] rounded-r-full bg-gradient-to-b from-[#74777d] via-[#161719] to-[#42454b] shadow-[inset_-1px_0_1px_rgba(255,255,255,0.24),1px_0_2px_rgba(0,0,0,0.22)]" />
                </motion.div>
                <motion.div
                  layoutId="phone-module"
                  key="phone-view"
                  initial={{ opacity: 1, filter: "blur(0px)", borderColor: 'transparent', borderWidth: 12, borderRadius: 66 }}
                  animate={{ 
                    opacity: isPhoneFading ? 0 : 1,
                    filter: isPhoneFading ? "blur(18px)" : "blur(0px)",
                    borderColor: 'transparent',
                    borderWidth: isPhoneFading ? 0 : 12,
                    borderRadius: isPhoneFading ? 32 : 66
                  }}
                exit={{ 
                  opacity: 0,
                  filter: "blur(28px)",
                  borderWidth: 0,
                  borderRadius: 32
                }}
                transition={isPhoneFading ? { duration: 0.72, ease: EASE_SOFT } : (!showPanels ? { duration: 1.45, ease: EASE_SOFT } : { ...transitionConfig, ease: EASE_SOFT })}
                style={{
                  borderStyle: "solid",
                  background: isPhoneFading
                    ? "#ffffff"
                    : "linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(145deg, #2b2d31 0%, #060607 16%, #31343a 29%, #09090a 47%, #191a1d 70%, #5b5f66 86%, #101113 100%) border-box",
                  boxShadow: isPhoneFading
                    ? "0 18px 42px rgba(0,0,0,0.08)"
                    : "0 34px 88px rgba(0,0,0,0.20), 0 12px 26px rgba(0,0,0,0.14), inset 0 0 0 1px rgba(255,255,255,0.34), inset 0 0 0 2px rgba(0,0,0,0.68), inset 0 0 18px rgba(0,0,0,0.18)",
                  outline: isPhoneFading ? "0 solid transparent" : "1px solid rgba(255,255,255,0.32)",
                  outlineOffset: "-2px",
                  WebkitMaskImage: isPhoneFading ? 'none' : (showPanels 
                    ? 'linear-gradient(to bottom, black 68%, transparent 88%)' 
                    : 'linear-gradient(to bottom, black 57%, transparent 77%)'),
                  maskImage: isPhoneFading ? 'none' : (showPanels 
                    ? 'linear-gradient(to bottom, black 68%, transparent 88%)' 
                    : 'linear-gradient(to bottom, black 57%, transparent 77%)'),
                  transition: 'mask-image 0.55s cubic-bezier(0.22, 1, 0.36, 1), -webkit-mask-image 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: '0s'
                }}
                className="w-[360px] h-[660px] bg-white overflow-hidden flex flex-col relative shrink-0"
              >
              <div className="absolute inset-0 rounded-[52px] pointer-events-none z-[120] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.48),inset_0_0_0_2px_rgba(0,0,0,0.10),inset_0_18px_26px_rgba(255,255,255,0.16),inset_0_-20px_32px_rgba(0,0,0,0.10)]" />
              <div className="absolute inset-[1px] rounded-[51px] pointer-events-none z-[119] bg-[linear-gradient(110deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_18%,rgba(255,255,255,0)_45%)]" />
              {/* Overlay Panel to crossfade into the Morph Target image before shrinking */}
              <motion.div 
                className="absolute inset-x-0 bottom-0 z-[100] bg-transparent pointer-events-none overflow-hidden origin-bottom"
                initial={{ opacity: 0, height: "100%" }}
                animate={{ opacity: isPhoneFading ? 1 : 0 }}
                transition={{ duration: 0.62, ease: EASE_SOFT }}
              >
                  <video 
                    src={topOneVideo}
                    autoPlay loop muted playsInline 
                    className="absolute inset-0 w-full h-full object-cover object-top rounded-[inherit]" 
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  <span className="absolute bottom-6 right-6 font-black tracking-wide italic z-10 text-[#FFD700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] text-[24px]">TOP 1</span>
              </motion.div>
              {/* Overlay Panels */}
              <AnimatePresence>
                {showPanels && (
                  <>
                    {/* Layer 1 (Back Panel) */}
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: "38%" }}
                      exit={{ y: "100%" }}
                      transition={{ ...transitionConfig, stiffness: 195, damping: 34, ease: EASE_SOFT }}
                      className="absolute inset-0 bg-[#eaeaec] rounded-t-[32px] z-[45] overflow-hidden"
                    >
                      <img 
                        src="https://imghosting.in/host/r8cwln" 
                        alt="Panel Background" 
                        className="w-full h-full object-cover opacity-90"
                        style={{ transform: "translateY(-44px)" }}
                      />
                    </motion.div>
                    
                    {/* Layer 2 (Front/Top Panel) */}
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: "44%" }}
                      exit={{ y: "100%" }}
                      transition={{ ...transitionConfig, stiffness: 200, damping: 32, delay: 0.55, ease: EASE_SOFT }}
                      className="absolute inset-0 bg-white rounded-t-[32px] z-[46] overflow-hidden"
                    >
                      <img 
                         src="https://imghosting.in/host/wzc0aa" 
                         className="w-full h-full object-cover object-top"
                         alt="Main Content"
                      />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
              {/* Hardware Details (Dynamic Island) */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[106px] h-[28px] bg-black rounded-full z-50 flex items-center justify-end px-3 shadow-[inset_0_1px_2px_rgba(255,255,255,0.16),inset_0_-1px_3px_rgba(0,0,0,0.65),0_1px_2px_rgba(255,255,255,0.12)]">
                 <div className="w-3 h-3 rounded-full bg-[#172236] shadow-[inset_0_1px_2px_rgba(115,150,210,0.55),0_0_8px_rgba(38,68,120,0.45)]"></div>
              </div>
              
              {/* Status Bar */}
              <div className="flex justify-between items-center px-6 pt-3 pb-2 text-[11px] font-semibold text-gray-800 relative z-40 bg-white">
                <span>11:30</span>
                <div className="flex gap-1.5 items-center opacity-80">
                  <Signal className="w-3.5 h-3.5" strokeWidth={3}/>
                  <Wifi className="w-3.5 h-3.5" strokeWidth={3}/>
                  <BatteryFull className="w-4 h-4" strokeWidth={2}/>
                </div>
              </div>

              {/* Top Nav */}
              <div className="flex justify-between items-center px-5 py-2 z-40 relative bg-white pb-3">
                <Menu className="w-5 h-5 text-gray-700" strokeWidth={2.5} />
                <span className="text-[14px] font-medium text-gray-800 tracking-wide" style={{ marginLeft: '-140px' }}>AI 搜索</span>
                <div className="flex gap-4 opacity-80">
                  <Edit className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
                  <User className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
                  <MoreHorizontal className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
                </div>
              </div>

              {/* Chat Scroll Area */}
              <div className="flex-1 overflow-y-auto pt-6 pb-24 z-10 relative bg-[#fff] [&::-webkit-scrollbar]:hidden">
                {/* User Bubble (Morphed from Input) */}
                <div className="flex justify-end mb-6 px-5">
                  <motion.div 
                    layoutId="input-module" 
                    layout
                    initial={{ borderRadius: 16, borderTopRightRadius: 4 }}
                    animate={{ borderRadius: 16, borderTopRightRadius: 4 }}
                    transition={{ ...transitionConfig, ease: EASE_SOFT }} 
                    style={{ overflow: "hidden", transform: "translateZ(0)" }}
                    className="bg-[#f4f4f5] px-4 py-3 max-w-[80%] border border-gray-50/20 shadow-sm flex items-center h-[44px]"
                  >
                    <span className="text-[13px] text-gray-800 font-medium tracking-wide whitespace-nowrap">{fullText}</span>
                  </motion.div>
                </div>

                {/* AI Reply & Cards Wrapper */}
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.55, ease: EASE_SOFT }} className="px-5">
                   <div className="text-[13px] text-gray-700 leading-relaxed mb-4">
                     当然可以！以下是一些受欢迎的T恤，<br/>适合不同风格 and 场合。
                   </div>
                </motion.div>
                   
                {/* Horizontal Scroll Grid for Cards */}
                <div 
                  className="w-full overflow-x-auto pb-8 pt-1 snap-x [&::-webkit-scrollbar]:hidden"
                  style={{ paddingLeft: '1px', marginLeft: '19px' }}
                >
                  <div className="flex gap-3 px-5 w-max">
                  
                  {/* Card 1 - Layout Animated (Morphed from Hero Image) */}
                  <div className="snap-start shrink-0 w-[120px] flex flex-col gap-2.5">
                    <motion.div 
                       layoutId="media-module" 
                       layout
                       initial={{ borderRadius: 12 }}
                       animate={{ 
                         borderRadius: 12,
                         opacity: isPhoneFading ? 0 : 1,
                         filter: isPhoneFading ? "blur(18px)" : "blur(0px)"
                       }}
                       transition={isPhoneFading ? { duration: 0.72, ease: EASE_SOFT } : { ...transitionConfig, ease: EASE_SOFT }} 
                       style={{ overflow: "hidden", transform: "translateZ(0)" }}
                       className="w-full h-[160px] bg-[#f4f4f5] relative z-10"
                    >
                       <video 
                          src={heroProductVideo}
                          autoPlay loop muted playsInline
                          className="w-full h-full object-cover object-top scale-[1.05]"
                       />
                    </motion.div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.72, delay: 0.55, ease: EASE_SOFT }}>
                       <p className="text-[11px] font-medium text-gray-900 border-b border-gray-100 pb-1.5 mb-1.5">经典白色T恤</p>
                       <p className="text-[9px] text-gray-400">¥129.00 · 纯棉</p>
                    </motion.div>
                  </div>
                     
                     {/* Card 2 */}
                     <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.72, delay: 0.72, ease: EASE_SOFT }} className="snap-start shrink-0 w-[120px] flex flex-col gap-2.5">
                       <div className="w-full h-[160px] rounded-xl overflow-hidden bg-[#f4f4f5]">
                          <video src={topOneVideo} autoPlay loop muted playsInline className="w-full h-full object-cover object-top rounded-[inherit]" />
                       </div>
                       <div>
                          <p className="text-[11px] font-medium text-gray-900 border-b border-gray-100 pb-1.5 mb-1.5">夏季户外透气T恤 (TOP 1)</p>
                          <p className="text-[9px] text-gray-400">¥129.00 · 纯棉</p>
                       </div>
                     </motion.div>
                     
                     {/* Card 3 */}
                     <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.72, delay: 0.86, ease: EASE_SOFT }} className="snap-start shrink-0 w-[120px] flex flex-col gap-2.5">
                       <div className="w-full h-[160px] rounded-xl overflow-hidden bg-[#f4f4f5]">
                          <img src="https://imghosting.in/host/46w9ly" className="w-full h-full object-cover object-top scale-[1.05]" />
                       </div>
                       <div>
                          <p className="text-[11px] font-medium text-gray-900 border-b border-gray-100 pb-1.5 mb-1.5">海军蓝T恤</p>
                          <p className="text-[9px] text-gray-400">¥139.00 · 纯棉</p>
                       </div>
                     </motion.div>
 
                     {/* Card 4 */}
                     <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.72, delay: 1, ease: EASE_SOFT }} className="snap-start shrink-0 w-[120px] flex flex-col gap-2.5">
                       <div className="w-full h-[160px] rounded-xl overflow-hidden bg-[#f4f4f5]">
                          <img src="https://imghosting.in/host/7018zp" className="w-full h-full object-cover object-top scale-[1.05] contrast-90 sepia-[.2]" />
                       </div>
                       <div>
                          <p className="text-[11px] font-medium text-gray-900 border-b border-gray-100 pb-1.5 mb-1.5">条纹T恤</p>
                          <p className="text-[9px] text-gray-400">¥149.00 · 纯棉</p>
                       </div>
                     </motion.div>
                  </div>
                </div>
              </div>

              {/* Phone bottom gradient mask replaced by container maskImage */}
            </motion.div>
          </motion.div>
        </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, scale: 1.235, filter: "blur(12px)" }}
              animate={isResetting ? { opacity: 1, scale: 1.3, filter: "blur(0px)" } : { opacity: 1, scale: 1.3, filter: "blur(0px)" }}
              transition={{ duration: isResetting ? 1 : 1.2, ease: EASE_SOFT }}
              style={{ transformOrigin: "center center" }}
              className="w-full h-[460px] flex justify-center items-start relative bg-white"
            >
               {/* Initial clipped state, becomes overflow-visible during reset fly-out */}
	               <motion.div 
	                 className="absolute inset-0 z-0"
	                 animate={{ overflow: isResetting ? "visible" : "hidden" }}
	                 transition={{ delay: 0.2 }} // Wait slightly until blur starts
	               >
	                  {/* Fixed bottom guard to keep the lower screen clear even during reset */}
	                  <div className="absolute top-[430px] inset-x-[-180px] h-screen bg-white z-[68] pointer-events-none" />
	                  
	                  {/* Fade Overlays */}
	                  {/* Continuous top mask - avoids seams from stacked white bands */}
	                  <motion.div 
	                    initial={{ y: "0%" }}
	                    animate={{ 
	                      y: isResetting ? "-130%" : "0%"
	                    }}
		                    transition={{ 
		                      duration: 1.4, 
		                      ease: EASE_SOFT 
		                    }}
		                    className="absolute inset-x-[-180px] top-[-520px] h-[700px] z-[72] pointer-events-none"
		                    style={{
		                      background: "linear-gradient(to bottom, #fff 0%, #fff 70%, rgba(255,255,255,0.995) 78%, rgba(255,255,255,0.92) 88%, rgba(255,255,255,0) 100%)",
		                      transform: "translateZ(0)"
		                    }}
		                  />
	                  
	                  {/* Bottom fade - a single thicker layer so cards cannot show through */}
		                  <div
		                    className="absolute inset-x-[-180px] bottom-[-120px] h-[280px] pointer-events-none z-[72]"
		                    style={{
		                      background: "linear-gradient(to top, #fff 0%, #fff 52%, rgba(255,255,255,0.995) 66%, rgba(255,255,255,0.92) 80%, rgba(255,255,255,0) 100%)",
		                      transform: "translateZ(0)"
		                    }}
		                  />

		                  <motion.div 
	                     className="flex gap-4 md:gap-6 justify-center items-start pt-[60px] w-full relative"
                     style={{ y: scrollY, willChange: "transform", transform: "translateZ(0)" }}
                  >
                 {/* Far Left Col */}
                 <div className="flex flex-col gap-10 md:gap-16 -mt-[440px] md:-mt-[538px] shrink-0 w-[70px] md:w-[90px]">
                     {columnPools[0].map((img, i) => {
                        const isVisibleVideo = i === 6;
                        return (
                          <FisheyeCard 
                            imageUrl={img}
                            videoUrl={isVisibleVideo ? recommendationVideos[0] : undefined} 
                            scrollY={scrollY} 
                            key={`c0-${i}`} 
                            delay={(Math.min(i, 8)) * 0.05} 
                            size="sm" 
                            word="极简"
                            rank={`TOP ${i+60}`} 
                            isResetting={isResetting}
                            colIndex={0}
                            className="w-full h-[70px] md:h-[90px] bg-[#f0f0f2]/60 rounded-[16px] md:rounded-[24px] shrink-0" 
                          />
                        );
                     })}
                 </div>

                 {/* Inner Left Col */}
                 <div className="flex flex-col gap-10 md:gap-16 -mt-[480px] md:-mt-[593px] shrink-0 w-[100px] md:w-[130px]">
                     {columnPools[1].map((img, i) => {
                        const isVideo25 = i === 5;
                        const url = isVideo25 ? recommendationVideos[1] : undefined;
                        return (
                          <FisheyeCard 
                            imageUrl={img}
                            videoUrl={url} 
                            scrollY={scrollY} 
                            key={`c1-${i}`} 
                            delay={(Math.min(i, 8)) * 0.05} 
                            size="md" 
                            word={i === 3 ? "人气" : (isVideo25 ? "推荐" : "推荐")}
                            rank={i === 3 ? "TOP 38" : `TOP ${i+20}`} 
                            isResetting={isResetting}
                            colIndex={1}
                            className="w-full h-[100px] md:h-[130px] bg-[#f0f0f2]/60 rounded-[24px] md:rounded-[32px] shrink-0" 
                          />
                        );
                     })}
                 </div>
                 
                 {/* Center Col */}
                 <div className="flex flex-col gap-10 md:gap-16 -mt-[520px] md:-mt-[648px] shrink-0 w-[140px] md:w-[180px]">
                     {columnPools[2].map((img, i) => {
                        if (i === 4) {
                            return <FisheyeCard scrollY={scrollY} isMorphTarget key="phone-grid-item" videoUrl={topOneVideo} word="防晒" size="lg" rank="TOP 1" isResetting={isResetting} colIndex={2} className="w-full h-[140px] md:h-[180px] bg-[#f0f0f2]/60 rounded-[20px] md:rounded-[32px] shrink-0 shadow-sm z-10 block" />;
                        }
                        const isVideoForTop7 = i === 5;
                        return (
                          <FisheyeCard 
                            imageUrl={img}
                            videoUrl={isVideoForTop7 ? recommendationVideos[2] : undefined} 
                            scrollY={scrollY} 
                            key={`c2-${i}`} 
                            delay={(Math.min(i, 8)) * 0.05} 
                            size="lg" 
                            word="推荐" 
                            rank={`TOP ${i === 3 ? 6 : i + 2}`} 
                            isResetting={isResetting}
                            colIndex={2}
                            className="w-full h-[140px] md:h-[180px] bg-[#f0f0f2]/60 rounded-[20px] md:rounded-[32px] shrink-0" 
                          />
                        );
                     })}
                 </div>

                 {/* Inner Right Col */}
                 <div className="flex flex-col gap-10 md:gap-16 -mt-[460px] md:-mt-[563px] shrink-0 w-[100px] md:w-[130px]">
                     {columnPools[3].map((img, i) => {
                        const isVideo20 = i === 5;
                        const url = isVideo20 ? recommendationVideos[3] : undefined;
                        return (
                          <FisheyeCard 
                            imageUrl={img}
                            videoUrl={url} 
                            scrollY={scrollY} 
                            key={`c3-${i}`} 
                            delay={(Math.min(i, 8)) * 0.05} 
                            size="md" 
                            word={i === 2 ? "优选" : "精选"}
                            rank={i === 2 ? "TOP 32" : `TOP ${i+15}`} 
                            isResetting={isResetting}
                            colIndex={3}
                            className="w-full h-[100px] md:h-[130px] bg-[#f0f0f2]/60 rounded-[24px] md:rounded-[32px] shrink-0" 
                          />
                        );
                     })}
                 </div>

                 {/* Far Right Col */}
                 <div className="flex flex-col gap-10 md:gap-16 -mt-[500px] md:-mt-[618px] shrink-0 w-[70px] md:w-[90px]">
                     {columnPools[4].map((img, i) => {
                        const isVideo56 = i === 6;
                        const url = isVideo56 ? recommendationVideos[4] : undefined;
                        return (
                          <FisheyeCard 
                            imageUrl={img}
                            videoUrl={url} 
                            scrollY={scrollY} 
                            key={`c4-${i}`} 
                            delay={(Math.min(i, 8)) * 0.05} 
                            size="sm" 
                            word="推荐" 
                            rank={i === 6 ? "TOP 56" : `TOP ${i+50}`} 
                            isResetting={isResetting}
                            colIndex={4}
                            cropVideoToTop={isVideo56}
                            className="w-full h-[70px] md:h-[90px] bg-[#f0f0f2]/60 rounded-[16px] md:rounded-[24px] shrink-0" 
                          />
                        );
                     })}
                 </div>
               </motion.div>
	               </motion.div>
	             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  const [resetKey, setResetKey] = useState(0);
  const [stage, setStage] = useState<'intro' | 'main'>('intro');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage('main');
    }, 4300);
    return () => clearTimeout(timer);
  }, [resetKey]);
  
  return (
    <AnimatePresence mode="popLayout">
      {stage === 'intro' ? (
        <IntroStage key="intro" />
      ) : (
        <AppContent 
          key={resetKey} 
          onReset={() => {
            setResetKey(k => k + 1);
            setStage('intro');
          }} 
        />
      )}
    </AnimatePresence>
  );
}
