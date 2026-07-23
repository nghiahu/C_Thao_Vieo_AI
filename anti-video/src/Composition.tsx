import React from "react";
import {
AbsoluteFill,
Audio,
CalculateMetadataFunction,
Composition,
Easing,
Img,
interpolate,
Sequence,
staticFile,
useCurrentFrame,
} from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";

type Props = {
durations?: number[];
};

const calculateMetadata: CalculateMetadataFunction<Props> = async () => {
const fps = 30;
const durationsInSeconds = [];
const fallbacks = [4.0, 4.0, 8.0, 9.0, 10.0, 10.0, 7.0, 8.0];

for (let i = 1; i <= 8; i++) {
try {
const path = staticFile(`assets/scene${i}_voice.mp3`);
const sec = await getAudioDurationInSeconds(path);
durationsInSeconds.push(Math.max(sec, 2.0));
} catch (e) {
console.warn(`Could not get duration for scene ${i}:`, e);
durationsInSeconds.push(fallbacks[i - 1]);
}
}

const durationsInFrames = durationsInSeconds.map(sec => Math.ceil(sec * fps) + 30);
const transitionDuration = 20; // 20 frames overlap per transition
const totalDuration = durationsInFrames.reduce((a, b) => a + b, 0) - (durationsInFrames.length - 1) * transitionDuration;

console.log("ACTUAL_RESOLVED_DURATIONS:", durationsInFrames);

return {
durationInFrames: totalDuration,
props: {
durations: durationsInFrames
}
};
};

// ----------------------------------------------------
// DYNAMIC KARAOKE SUBTITLES COMPONENT
// ----------------------------------------------------
type SubtitleWord = {
text: string;
startFrame: number;
endFrame: number;
highlight?: boolean | "red" | "orange" | "cyan";
};

const Subtitles: React.FC<{
words: SubtitleWord[];
duration: number;
defaultDuration: number;
}> = ({ words, duration, defaultDuration }) => {
const frame = useCurrentFrame();
const scaleFactor = duration / defaultDuration;

// Scale word frame timings based on dynamic scene duration
const scaledWords = words.map((w) => ({
...w,
startFrame: Math.round(w.startFrame * scaleFactor),
endFrame: Math.round(w.endFrame * scaleFactor),
}));

// Group words into lines of at most 4 words, or split on punctuation (comma, period, etc.)
const lines: SubtitleWord[][] = [];
let currentLine: SubtitleWord[] = [];

scaledWords.forEach((w) => {
currentLine.push(w);
const text = w.text.trim();
const hasPunctuation = text.endsWith(",") || text.endsWith(".") || text.endsWith("?") || text.endsWith("!") || text.endsWith("...") || text.endsWith(";");
if (currentLine.length >= 4 || hasPunctuation) {
lines.push(currentLine);
currentLine = [];
}
});
if (currentLine.length > 0) {
lines.push(currentLine);
}

// Find the active line for the current frame
let activeLineIndex = 0;
for (let i = 0; i < lines.length; i++) {
const line = lines[i];
const lineStart = line[0].startFrame;
const lineEnd = line[line.length - 1].endFrame;

if (frame >= lineStart && frame <= lineEnd) {
activeLineIndex = i;
break;
}
if (frame > lineEnd) {
      activeLineIndex = i;
    }
  }

  const activeLine = lines[activeLineIndex] || lines[0] || [];

  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[340px] w-[84%] text-center z-30 pointer-events-none select-none">
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-3 text-[34px] font-bold leading-[1.3] text-[#111111]">
        {activeLine.map((w, idx) => {
          const isActive = frame >= w.startFrame && frame < w.endFrame;

          // Color highlighting logic: active is red, past is charcoal, future is light grey
          let color = "rgba(17, 17, 17, 0.42)";
          let textShadow = "none";
          
          if (isActive) {
            color = "#EC1919";
            textShadow = "0 0 8px rgba(236, 25, 25, 0.35)";
          } else if (frame >= w.endFrame) {
            color = "rgba(17, 17, 17, 0.8)";
          }

          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                color,
                textShadow,
                transition: "color 0.1s ease, text-shadow 0.1s ease",
              }}
              className="font-body"
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------
// FLOATING NODES COMPONENT WITH PERFECT ALIGNMENT
// ----------------------------------------------------
const FloatingGlassNode: React.FC<{
  x: number;
  y: number;
  label: string;
  axis: string;
  delay: number;
  cx: number;
  cy: number;
}> = ({ x, y, label, axis, delay, cx, cy }) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [delay, delay + 15], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineProgress = interpolate(frame, [delay - 12, delay], [0, 1], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating effect of the node - lines will dynamically update to match it
  const floatVal = frame > delay ? Math.sin((frame - delay) * 0.08) * 8 : 0;

  // The center of the circle node is at (x, y + floatVal)
  const targetX = x;
  const targetY = y + floatVal;

  const currentLineX = cx + (targetX - cx) * lineProgress;
  const currentLineY = cy + (targetY - cy) * lineProgress;

  return (
    <>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 15 }}>
        <line
          x1={cx}
          y1={cy}
          x2={currentLineX}
          y2={currentLineY}
          stroke="#EC1919"
          strokeWidth="3"
          strokeDasharray="5,5"
          opacity={lineProgress * 0.7}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: `${targetX}px`,
          top: `${targetY}px`,
          transform: `scale(${scale}) translate(-50%, -50%)`,
          transformOrigin: "center center",
          zIndex: 20,
        }}
        className="relative flex flex-col items-center"
      >
        {/* Circle Node Container (Center at targetX, targetY) */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div
            style={{ transform: `rotate(${(frame * 1.5) % 360}deg)` }}
            className="absolute w-full h-full border border-white/50 border-dashed rounded-full"
          />
          <div className="w-8 h-8 bg-brand-red-start rounded-full border-2 border-white shadow-[0_0_10px_rgba(236,25,25,0.8)]" />
        </div>
        
        {/* Label Card positioned cleanly below the circle node */}
        <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-glass px-4 py-2 rounded-2xl shadow-lg text-center min-w-[280px] pointer-events-none">
          <span className="block text-[16px] font-bold text-slate-500 tracking-widest uppercase mb-1">{axis}</span>
          <span className="block text-[24px] font-bold text-[#111111] whitespace-nowrap leading-tight">{label}</span>
        </div>
      </div>
    </>
  );
};

// ----------------------------------------------------
// SCENE 1: Hook Part 1 (0-4s / 120 frames)
// ----------------------------------------------------
const Scene1_Hook1: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [0, duration], [1.0, 1.04], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const panelY = interpolate(frame, [0, 20], [150, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const floatY = Math.sin(frame * 0.08) * 5;

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;

  // Scene 1 voice: "Web Dev bão hòa, lương chững... lo sợ đào thái ở tuổi 30? Thực tế tuyển dụng!"
  // Actual audio ~3.5s. defaultDuration=120 frames. 17 words, ~7 frames each.
  const subtitleWords: SubtitleWord[] = [
    { text: "Web", startFrame: 0, endFrame: 7 },
    { text: "Dev", startFrame: 7, endFrame: 14 },
    { text: "bão", startFrame: 14, endFrame: 21, highlight: "red" },
    { text: "hòa,", startFrame: 21, endFrame: 28, highlight: "red" },
    { text: "lương", startFrame: 28, endFrame: 35 },
    { text: "chững...", startFrame: 35, endFrame: 46 },
    { text: "lo", startFrame: 46, endFrame: 53 },
    { text: "sợ", startFrame: 53, endFrame: 60 },
    { text: "đào", startFrame: 60, endFrame: 67, highlight: "red" },
    { text: "thải", startFrame: 67, endFrame: 74, highlight: "red" },
    { text: "ở", startFrame: 74, endFrame: 80 },
    { text: "tuổi", startFrame: 80, endFrame: 87 },
    { text: "30?", startFrame: 87, endFrame: 95, highlight: "orange" },
    { text: "Thực", startFrame: 95, endFrame: 101 },
    { text: "tế", startFrame: 101, endFrame: 107 },
    { text: "tuyển", startFrame: 107, endFrame: 113 },
    { text: "dụng!", startFrame: 113, endFrame: 120 },
  ];

  return (
    <AbsoluteFill className="bg-scene-1 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene1_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />

        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-[#EC1919]">BK FINTECH HUST</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div
            style={{ transform: `translateY(${panelY + floatY}px)` }}
            className="bg-glass-dark p-8 rounded-[32px] flex flex-col gap-6 w-full pointer-events-auto text-center"
          >
            <span className="bg-red-50 text-brand-red-start border border-[#EC1919]/30 px-5 py-2 text-[18px] uppercase tracking-widest rounded-full font-bold w-fit mx-auto shadow-sm">
              🚨 Cảnh Báo Tuyển Dụng
            </span>
            <h1 className="font-title text-[56px] font-extrabold uppercase text-center tracking-wide leading-tight text-[#111111]">
              WEB DEV <span className="text-brand-red-start drop-shadow-[0_0_8px_rgba(236,25,25,0.2)]">BÃO HÒA?</span>
            </h1>
            <h2 className="font-title text-[38px] font-extrabold uppercase text-center tracking-wide leading-tight text-[#111111] opacity-95">
              TUỔI 30 <span className="border-b-4 border-[#EC1919] pb-1">ĐÀO THẢI?</span>
            </h2>
          </div>
        </div>

        <FloatingGlassNode x={160} y={1150} label="Lương Chững" axis="Axis 01" delay={30} cx={240} cy={1110} />
        <FloatingGlassNode x={920} y={1150} label="Đào Thải" axis="Axis 02" delay={50} cx={840} cy={1110} />
        <FloatingGlassNode x={540} y={1320} label="Tỷ Lệ Chọi Cao" axis="Axis 03" delay={70} cx={540} cy={1110} />
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene1_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={120} />
      </Sequence>
    </AbsoluteFill>
  );
};


// ----------------------------------------------------
// SCENE 2: Hook Part 2 (4-8s / 120 frames)
// ----------------------------------------------------
const Scene2_Hook2: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [0, duration], [1.0, 1.04], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, 20], [120, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const cardScale = interpolate(frame, [15, 35], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const floatY = Math.sin((frame - 15) * 0.08) * 6;

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;

  // Scene 2 voice: "Nhưng... có một cánh cửa khác mang tên Data Engineering... đang cực kỳ khát nhân sự."
  // Actual audio ~3.5s. defaultDuration=120 frames. 16 words, ~7.5 frames each.
  const subtitleWords: SubtitleWord[] = [
    { text: "Nhưng...", startFrame: 0, endFrame: 12 },
    { text: "có", startFrame: 12, endFrame: 19 },
    { text: "một", startFrame: 19, endFrame: 26 },
    { text: "cánh", startFrame: 26, endFrame: 33 },
    { text: "cửa", startFrame: 33, endFrame: 40 },
    { text: "khác", startFrame: 40, endFrame: 47 },
    { text: "mang", startFrame: 47, endFrame: 54 },
    { text: "tên", startFrame: 54, endFrame: 60 },
    { text: "Data", startFrame: 60, endFrame: 70, highlight: "cyan" },
    { text: "Engineering...", startFrame: 70, endFrame: 82, highlight: "cyan" },
    { text: "đang", startFrame: 82, endFrame: 89 },
    { text: "cực", startFrame: 89, endFrame: 95 },
    { text: "kỳ", startFrame: 95, endFrame: 101 },
    { text: "khát", startFrame: 101, endFrame: 108, highlight: "red" },
  ];

  return (
    <AbsoluteFill className="bg-scene-2 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene2_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />

        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-brand-red-start">BK FINTECH HUST</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div className="z-10 text-center flex flex-col items-center gap-8 w-full pointer-events-auto">
            <div style={{ transform: `translateY(${titleY}px)` }} className="w-full">
              <h2 className="font-title text-[54px] font-extrabold uppercase text-brand-red-start tracking-wide leading-tight drop-shadow-[0_0_8px_rgba(236,25,25,0.4)]">
                LỐI THOÁT NÀO CHO SE?
              </h2>
            </div>

            <div
              style={{ transform: `scale(${cardScale}) translateY(${frame > 15 ? floatY : 0}px)` }}
              className="bg-glass-red p-8 rounded-[32px] w-full flex flex-col gap-5 text-[#111111] text-center"
            >
              <span className="text-[18px] uppercase tracking-widest font-bold text-brand-red-start">🟢 Cơ Hội Bứt Phá</span>
              <h3 className="font-title text-[38px] font-extrabold uppercase text-brand-red-start tracking-wide">
                DATA ENGINEERING
              </h3>
              <p className="text-[24px] font-medium leading-[1.3] text-slate-800 opacity-95">
                Tận dụng lợi thế Backend để dịch chuyển sang mảng dữ liệu lớn đầy hứa hẹn.
              </p>
            </div>
          </div>
        </div>

        <FloatingGlassNode x={200} y={1280} label="Học Spark/Kafka" axis="Step 01" delay={40} cx={240} cy={1140} />
        <FloatingGlassNode x={880} y={1280} label="Up Thu Nhập" axis="Step 02" delay={60} cx={840} cy={1140} />
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene2_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={120} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 3: Web Dev Competition (8-16s / 240 frames)
// ----------------------------------------------------
const Scene3_WebDevRatio: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const scaleFactor = duration / 240;

  const zoom = interpolate(frame, [0, duration], [1.0, 1.05], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const redditY = interpolate(frame, [0, 25], [300, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin(frame * 0.08) * 5;

  const selectorY = interpolate(
    frame,
    [40 * scaleFactor, 60 * scaleFactor, 110 * scaleFactor, 130 * scaleFactor],
    [55, 185, 185, 315],
    {
      easing: Easing.bezier(0.25, 1, 0.5, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const isOption1Active = frame < 60 * scaleFactor;
  const isOption2Active = frame >= 60 * scaleFactor && frame < 130 * scaleFactor;
  const isOption3Active = frame >= 130 * scaleFactor;

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;

  // Scene 3 voice: "Thị trường Web Developer hiện tại đang chứng kiến tỷ lệ chọi đỏ rực. Hàng ngàn CV chen chúc cho một vị trí Fresher bão hòa."
  // Actual audio ~3.7s. defaultDuration=240 frames. 25 words, ~9.6 frames each.
  const subtitleWords: SubtitleWord[] = [
    { text: "Thị", startFrame: 0, endFrame: 10 },
    { text: "trường", startFrame: 10, endFrame: 19 },
    { text: "Web", startFrame: 19, endFrame: 29 },
    { text: "Developer", startFrame: 29, endFrame: 42 },
    { text: "hiện", startFrame: 42, endFrame: 51 },
    { text: "tại", startFrame: 51, endFrame: 60 },
    { text: "đang", startFrame: 60, endFrame: 69 },
    { text: "chứng", startFrame: 69, endFrame: 78 },
    { text: "kiến", startFrame: 78, endFrame: 88 },
    { text: "tỷ", startFrame: 88, endFrame: 97 },
    { text: "lệ", startFrame: 97, endFrame: 106 },
    { text: "chọi", startFrame: 106, endFrame: 116, highlight: "red" },
    { text: "đỏ", startFrame: 116, endFrame: 125, highlight: "red" },
    { text: "rực.", startFrame: 125, endFrame: 138, highlight: "red" },
    { text: "Hàng", startFrame: 138, endFrame: 148 },
    { text: "ngàn", startFrame: 148, endFrame: 157, highlight: "orange" },
    { text: "CV", startFrame: 157, endFrame: 168, highlight: "orange" },
    { text: "chen", startFrame: 168, endFrame: 177 },
    { text: "chúc", startFrame: 177, endFrame: 186 },
    { text: "cho", startFrame: 186, endFrame: 195 },
    { text: "một", startFrame: 195, endFrame: 204 },
    { text: "vị", startFrame: 204, endFrame: 212 },
    { text: "trí", startFrame: 212, endFrame: 220 },
    { text: "Fresher", startFrame: 220, endFrame: 232, highlight: "red" },
    { text: "bão", startFrame: 232, endFrame: 236 },
    { text: "hòa.", startFrame: 236, endFrame: 240 },
  ];
  return (
    <AbsoluteFill className="bg-scene-3 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene3_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />

        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-brand-red-start">WEB DEV VS DATA DE</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div
            style={{ transform: `translateY(${redditY + floatY}px)` }}
            className="bg-glass-dark p-8 rounded-[32px] w-full relative pointer-events-auto"
          >
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 items-center">
                <div className="flex flex-col items-center bg-glass px-3 py-3 rounded-xl">
                  <span className="text-green-600 font-bold text-[16px]">▲</span>
                  <span className="font-bold text-[16px] text-[#111111]">12k</span>
                  <span className="text-red-500 font-bold text-[16px]">▼</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[18px] font-bold text-brand-red-start tracking-widest uppercase">Phân Tích</span>
                  <h3 className="font-title text-[44px] font-extrabold text-[#111111] leading-snug">
                    Khác Nhau Ở Đâu?
                  </h3>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 relative pl-12 mt-2">
              <div
                style={{
                  position: "absolute",
                  left: "6px",
                  top: `${selectorY}px`,
                  transform: "translateY(-50%)",
                }}
                className="w-6 h-6 bg-brand-red-start rounded-full border-2 border-white z-30"
              />

              <div
                className={`p-5 rounded-2xl transition-all duration-300 ${
                  isOption1Active
                    ? "bg-glass-red text-[#111111]"
                    : "bg-glass opacity-40 text-[#111111]"
                }`}
              >
                <span className="block text-[18px] font-bold uppercase tracking-wider mb-1 text-slate-500">COMMENT 1</span>
                <span className="font-bold text-[26px]">Web Dev: Tỷ lệ chọi đỏ rực (Bão Hòa)</span>
              </div>

              <div
                className={`p-5 rounded-2xl transition-all duration-300 ${
                  isOption2Active
                    ? "bg-glass-red text-[#111111]"
                    : "bg-glass opacity-40 text-[#111111]"
                }`}
              >
                <span className="block text-[18px] font-bold uppercase tracking-wider mb-1 text-slate-500">COMMENT 2</span>
                <span className="font-bold text-[26px]">Fresher: Hàng ngàn CV chen chúc</span>
              </div>

              <div
                className={`p-5 rounded-2xl transition-all duration-300 ${
                  isOption3Active
                    ? "bg-glass-cyan text-[#111111]"
                    : "bg-glass opacity-40 text-[#111111]"
                }`}
              >
                <span className="block text-[18px] font-bold uppercase tracking-wider mb-1 text-slate-500">COMMENT 3</span>
                <span className="font-bold text-[26px]">Data Engineer: Doanh nghiệp cực khát</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene3_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={240} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 4: Enterprise Big Data (16-25s / 270 frames)
// ----------------------------------------------------
const Scene4_EnterpriseBigData: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [0, duration], [1.0, 1.05], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const titleScale = interpolate(frame, [0, 20], [0.9, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin(frame * 0.08) * 5;

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;

  const dot1Progress = (frame % 70) / 70;
  const dot2Progress = ((frame + 25) % 70) / 70;
  const dot3Progress = ((frame + 45) % 70) / 70;

  const dot1X = interpolate(dot1Progress, [0, 1], [304, 642]);
  const dot2X = interpolate(dot2Progress, [0, 1], [304, 642]);
  const dot3X = interpolate(dot3Progress, [0, 1], [304, 642]);

  const dot1Y = interpolate(dot1Progress, [0, 1], [110, 200]);
  const dot2Y = interpolate(dot2Progress, [0, 1], [200, 200]);
  const dot3Y = interpolate(dot3Progress, [0, 1], [290, 200]);

  // Scene 4 voice: "Trong khi đó, các doanh nghiệp lớn, ngân hàng, thương mại điện tử đang ngập trong dữ liệu thô và cực kỳ thiếu kỹ sư Big Data."
  // Actual audio ~4.4s. defaultDuration=270 frames. 27 words, ~10 frames each.
  const subtitleWords: SubtitleWord[] = [
    { text: "Trong", startFrame: 0, endFrame: 10 },
    { text: "khi", startFrame: 10, endFrame: 20 },
    { text: "đó,", startFrame: 20, endFrame: 30 },
    { text: "kỷ", startFrame: 10, endFrame: 19 },
    { text: "nguyên", startFrame: 19, endFrame: 29 },
    { text: "số,", startFrame: 29, endFrame: 38 },
    { text: "dữ", startFrame: 38, endFrame: 48 },
    { text: "liệu", startFrame: 48, endFrame: 57 },
    { text: "bùng", startFrame: 57, endFrame: 67 },
    { text: "nổ", startFrame: 67, endFrame: 76 },
    { text: "dữ", startFrame: 76, endFrame: 86, highlight: "orange" },
    { text: "dội.", startFrame: 86, endFrame: 96, highlight: "orange" },
    { text: "Doanh", startFrame: 96, endFrame: 105 },
    { text: "nghiệp", startFrame: 105, endFrame: 115 },
    { text: "ngập", startFrame: 115, endFrame: 125, highlight: "red" },
    { text: "trong", startFrame: 125, endFrame: 135 },
    { text: "Big", startFrame: 135, endFrame: 145, highlight: "red" },
    { text: "Data", startFrame: 145, endFrame: 155, highlight: "red" },
    { text: "từ", startFrame: 155, endFrame: 165 },
    { text: "Banking,", startFrame: 165, endFrame: 175, highlight: "orange" },
    { text: "E-Commerce...", startFrame: 175, endFrame: 195, highlight: "orange" },
    { text: "và", startFrame: 195, endFrame: 205 },
    { text: "cực", startFrame: 205, endFrame: 215 },
    { text: "kỳ", startFrame: 215, endFrame: 225 },
    { text: "thiếu", startFrame: 225, endFrame: 238, highlight: "red" },
    { text: "kỹ", startFrame: 238, endFrame: 248 },
    { text: "sư", startFrame: 248, endFrame: 255 },
    { text: "Big", startFrame: 255, endFrame: 262, highlight: "cyan" },
    { text: "Data.", startFrame: 262, endFrame: 270, highlight: "cyan" },
  ];

  return (
    <AbsoluteFill className="bg-scene-4 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene4_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-[#EC1919]">DÒNG CHẢY DỮ LIỆU</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div
            style={{ transform: `scale(${titleScale})` }}
            className="z-10 bg-glass p-8 rounded-[32px] w-[820px] flex flex-col gap-6 pointer-events-auto"
          >
            <h2 className="font-title text-[44px] font-extrabold uppercase leading-tight text-[#111111] text-center">
              DOANH NGHIỆP <span className="text-green-600">🟢 NGẬP TRONG</span>
              <br />
              <span className="bg-brand-red text-white px-5 py-1.5 inline-block mt-2 rounded-2xl shadow-md text-[36px] font-bold">BIG DATA</span>
            </h2>
            <div className="w-full h-1px bg-[#EC1919]/10 my-1" />

            <div className="relative w-full h-[400px] bg-white/5 border border-[#EC1919]/15 rounded-2xl p-6 overflow-hidden">
              <div className="absolute left-[24px] top-[75px] w-[280px] flex flex-col gap-5 z-20">
                <div style={{ height: '70px' }} className="bg-glass-dark text-[#111111] px-5 py-3 rounded-2xl font-bold text-[26px] shadow flex items-center gap-3 justify-center">
                  <span>🏦</span> Banking
                </div>
                <div style={{ height: '70px' }} className="bg-glass-dark text-[#111111] px-5 py-3 rounded-2xl font-bold text-[26px] shadow flex items-center gap-3 justify-center">
                  <span>🛒</span> E-Commerce
                </div>
                <div style={{ height: '70px' }} className="bg-glass-dark text-[#111111] px-5 py-3 rounded-2xl font-bold text-[26px] shadow flex items-center gap-3 justify-center">
                  <span>📱</span> Mobile App
                </div>
              </div>

              <svg style={{ zIndex: 10 }} className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 304 110 L 642 200" stroke="#EC1919" strokeWidth="3" fill="none" opacity="0.6" strokeDasharray="5,5" />
                <path d="M 304 200 L 642 200" stroke="#EC1919" strokeWidth="3" fill="none" opacity="0.6" strokeDasharray="5,5" />
                <path d="M 304 290 L 642 200" stroke="#EC1919" strokeWidth="3" fill="none" opacity="0.6" strokeDasharray="5,5" />
              </svg>

              <div
                style={{ position: "absolute", left: `${dot1X}px`, top: `${dot1Y}px`, transform: "translate(-50%, -50%)", zIndex: 10 }}
                className="w-5 h-5 bg-[#EC1919] rounded-full shadow-[0_0_10px_rgba(236,25,25,0.8)] border-2 border-white"
              />
              <div
                style={{ position: "absolute", left: `${dot2X}px`, top: `${dot2Y}px`, transform: "translate(-50%, -50%)", zIndex: 10 }}
                className="w-5 h-5 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] border-2 border-white"
              />
              <div
                style={{ position: "absolute", left: `${dot3X}px`, top: `${dot3Y}px`, transform: "translate(-50%, -50%)", zIndex: 10 }}
                className="w-5 h-5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] border-2 border-white"
              />

              <div 
                style={{ transform: `translateY(${floatY}px)`, backgroundColor: '#FFFFFF', boxShadow: '0 8px 30px rgba(236,25,25,0.15)' }}
                className="absolute right-[24px] top-[110px] w-[180px] h-[180px] rounded-full flex items-center justify-center border-3 border-brand-red-start text-[#111111] font-bold text-center text-[26px] leading-tight z-20 pointer-events-auto"
              >
                Data
                <br />
                Pipeline
              </div>
              <span className="absolute top-[310px] right-[24px] w-[180px] text-center text-[22px] uppercase tracking-wider font-bold text-[#EC1919] z-20">Hạ Tầng Dữ Liệu</span>
            </div>
          </div>
        </div>
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene4_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={270} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 5: Skill Transfer - 50% (25-35s / 300 frames)
// ----------------------------------------------------
const Scene5_SkillTransfer: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const scaleFactor = duration / 300;

  const zoom = interpolate(frame, [0, duration], [1.0, 1.06], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const progressPercent = interpolate(frame, [0, 90 * scaleFactor], [0, 50], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const sweepOffset = interpolate(frame, [30 * scaleFactor, 95 * scaleFactor], [-150, 750], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const listOpacity = interpolate(frame, [25 * scaleFactor, 55 * scaleFactor], [0, 1], { extrapolateRight: "clamp" });

  const cardScale1 = interpolate(frame, [25 * scaleFactor, 45 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale2 = interpolate(frame, [35 * scaleFactor, 55 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale3 = interpolate(frame, [45 * scaleFactor, 65 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale4 = interpolate(frame, [55 * scaleFactor, 75 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY1 = Math.sin((frame - 25 * scaleFactor) * 0.08) * 4;
  const floatY2 = Math.sin((frame - 35 * scaleFactor) * 0.08) * 4;
  const floatY3 = Math.sin((frame - 45 * scaleFactor) * 0.08) * 4;
  const floatY4 = Math.sin((frame - 55 * scaleFactor) * 0.08) * 4;

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;
  const pulseOpacity = 0.25 + Math.sin((frame / duration) * Math.PI) * 0.15;

  // Scene 5 voice: "Lợi thế lớn nhất của Software Engineer khi chuyển sang DE là gì? Bạn đã đi được 50% chặng đường rồi!"
  // Actual audio ~3.6s. defaultDuration=300 frames. 11 phrases, ~27 frames each.
  const subtitleWords: SubtitleWord[] = [
    { text: "Lợi thế", startFrame: 0, endFrame: 27 },
    { text: "lớn nhất", startFrame: 27, endFrame: 54, highlight: "orange" },
    { text: "của", startFrame: 54, endFrame: 72 },
    { text: "Software Engineer", startFrame: 72, endFrame: 110, highlight: "cyan" },
    { text: "khi chuyển", startFrame: 110, endFrame: 137 },
    { text: "sang DE", startFrame: 137, endFrame: 162, highlight: "orange" },
    { text: "là gì?", startFrame: 162, endFrame: 186 },
    { text: "Bạn đã", startFrame: 186, endFrame: 210 },
    { text: "đi được", startFrame: 210, endFrame: 240 },
    { text: "50%", startFrame: 240, endFrame: 270, highlight: "red" },
    { text: "chặng đường rồi!", startFrame: 270, endFrame: 300 },
  ];


  return (
    <AbsoluteFill className="bg-scene-5 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene5_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />
        
        {/* Subtle Tech Glow Pulsing Overlay */}
        <div 
          style={{ opacity: pulseOpacity }} 
          className="absolute inset-0 bg-gradient-to-tr from-brand-red-start/15 via-transparent to-brand-red-start/15 mix-blend-color-dodge pointer-events-none" 
        />
        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-[#EC1919]">LỢI THẾ CÓ SẴN</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div className="w-full flex flex-col gap-10 items-center pointer-events-auto text-center">
            <h2 className="z-10 text-center font-title leading-snug w-full flex flex-col items-center gap-2 mt-8">
              <span className="font-title text-[44px] font-extrabold">BẠN ĐÃ ĐI ĐƯỢC</span>
              <span className="text-green-600 font-title text-[54px] font-extrabold">50% CHẶNG ĐƯỜNG!</span>
            </h2>

            <div className="w-full bg-glass-dark h-20 rounded-full overflow-hidden relative shadow-inner">
              <div
                style={{ width: `${progressPercent}%` }}
                className="bg-green-500 h-full rounded-full relative shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              >
                <div
                  style={{ left: `${sweepOffset}px` }}
                  className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                />
              </div>
              <span className="absolute inset-0 flex items-center justify-center font-title text-[24px] font-bold text-[#111111]">
                {Math.round(progressPercent)}% Đã Có (Gốc SE)
              </span>
            </div>

            <div
              style={{ opacity: listOpacity }}
              className="grid grid-cols-2 gap-6 w-full"
            >
              <div 
                style={{ transform: `scale(${cardScale1}) translateY(${frame > 25 * scaleFactor ? floatY1 : 0}px)` }}
                className="bg-glass-dark p-5 rounded-2xl flex flex-col gap-2"
              >
                <span className="text-[20px] font-bold text-green-600 uppercase tracking-widest">Kỹ năng code</span>
                <span className="text-[28px] font-bold text-[#111111]">Python / Java tốt</span>
              </div>
              <div 
                style={{ transform: `scale(${cardScale2}) translateY(${frame > 35 * scaleFactor ? floatY2 : 0}px)` }}
                className="bg-glass-dark p-5 rounded-2xl flex flex-col gap-2"
              >
                <span className="text-[20px] font-bold text-green-600 uppercase tracking-widest">Tư duy</span>
                <span className="text-[28px] font-bold text-[#111111]">Logic & OOP vững</span>
              </div>
              <div 
                style={{ transform: `scale(${cardScale3}) translateY(${frame > 45 * scaleFactor ? floatY3 : 0}px)` }}
                className="bg-glass-dark p-5 rounded-2xl flex flex-col gap-2"
              >
                <span className="text-[20px] font-bold text-green-600 uppercase tracking-widest">Làm việc với</span>
                <span className="text-[28px] font-bold text-[#111111]">Database SQL</span>
              </div>
              <div 
                style={{ transform: `scale(${cardScale4}) translateY(${frame > 55 * scaleFactor ? floatY4 : 0}px)` }}
                className="bg-glass-dark p-5 rounded-2xl flex flex-col gap-2"
              >
                <span className="text-[20px] font-bold text-green-600 uppercase tracking-widest">Nền tảng</span>
                <span className="text-[28px] font-bold text-[#111111]">Hệ thống Backend</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene5_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={300} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 6: Skill Transfer - 100% (35-45s / 300 frames)
// ----------------------------------------------------
const Scene6_SkillTransferComplete: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const scaleFactor = duration / 300;

  const zoom = interpolate(frame, [0, duration], [1.0, 1.06], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const progressPercent = interpolate(frame, [0, 90 * scaleFactor], [50, 100], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const blockScale1 = interpolate(frame, [25 * scaleFactor, 40 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  
  const blockScale2 = interpolate(frame, [40 * scaleFactor, 55 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  
  const blockScale3 = interpolate(frame, [55 * scaleFactor, 70 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const floatY1 = Math.sin((frame - 25 * scaleFactor) * 0.08) * 4;
  const floatY2 = Math.sin((frame - 40 * scaleFactor) * 0.08) * 4;
  const floatY3 = Math.sin((frame - 55 * scaleFactor) * 0.08) * 4;

  const flashOpacity = interpolate(frame, [90 * scaleFactor, 98 * scaleFactor, 108 * scaleFactor], [0, 0.4, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const subtitleWords: SubtitleWord[] = [
    { text: "Chỉ cần", startFrame: 0, endFrame: 33 },
    { text: "đắp thêm", startFrame: 33, endFrame: 66, highlight: "orange" },
    { text: "50% kiến thức", startFrame: 66, endFrame: 110, highlight: "red" },
    { text: "dữ liệu lớn", startFrame: 110, endFrame: 150, highlight: "red" },
    { text: "còn lại", startFrame: 150, endFrame: 180 },
    { text: "như", startFrame: 180, endFrame: 200 },
    { text: "Spark,", startFrame: 200, endFrame: 233, highlight: "cyan" },
    { text: "Airflow,", startFrame: 233, endFrame: 266, highlight: "cyan" },
    { text: "và Kafka...", startFrame: 266, endFrame: 300, highlight: "cyan" },
  ];

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;
  const pulseOpacity = 0.25 + Math.sin((frame / duration) * Math.PI) * 0.15;

  return (
    <AbsoluteFill className="bg-scene-6 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene6_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />
        
        <div 
          style={{ opacity: pulseOpacity }} 
          className="absolute inset-0 bg-gradient-to-tr from-brand-red-start/15 via-transparent to-brand-red-start/15 mix-blend-color-dodge pointer-events-none" 
        />
        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-brand-red-start">ĐẮP THÊM 50%</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div className="z-10 flex flex-col gap-8 w-full items-center pointer-events-auto text-center">
            <h2 className="font-title text-[40px] font-extrabold uppercase text-center text-[#111111] leading-tight">
              ĐẮP THÊM 50% KIẾN THỨC
              <br />
              <span className="text-brand-red-start text-[54px]">ĐỂ CHẠM MỐC 100%!</span>
            </h2>

            <div className="w-full bg-glass-dark h-20 rounded-full overflow-hidden relative shadow-inner">
              <div className="bg-green-500 h-full rounded-l-full absolute left-0 w-1/2 shadow-[0_0_15px_rgba(34,197,94,0.15)]" />
              
              <div
                style={{ width: `${progressPercent}%` }}
                className="bg-brand-red h-full rounded-full relative shadow-[0_0_15px_rgba(236,25,25,0.3)]"
              />

              <span className="absolute inset-0 flex items-center justify-center font-title text-[24px] font-bold text-[#111111]">
                {Math.round(progressPercent)}% Hoàn Thành Lộ Trình
              </span>
            </div>

            <div className="flex flex-col gap-5 w-full text-left">
              <div
                style={{ transform: `scale(${blockScale1}) translateY(${frame > 25 * scaleFactor ? floatY1 : 0}px)`, transformOrigin: "center center" }}
                className="bg-glass-dark p-5 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="bg-brand-red text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-[22px]">01</span>
                  <div className="flex flex-col">
                    <span className="font-title text-[28px] font-bold text-[#111111]">Hạ tầng Big Data (Spark)</span>
                    <span className="text-[22px] text-slate-500">Xử lý khối lượng dữ liệu cực lớn</span>
                  </div>
                </div>
                <span className="text-[36px]">🔥</span>
              </div>

              <div
                style={{ transform: `scale(${blockScale2}) translateY(${frame > 40 * scaleFactor ? floatY2 : 0}px)`, transformOrigin: "center center" }}
                className="bg-glass-dark p-5 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="bg-brand-red text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-[22px]">02</span>
                  <div className="flex flex-col">
                    <span className="font-title text-[28px] font-bold text-[#111111]">Hệ thống real-time (Kafka)</span>
                    <span className="text-[22px] text-slate-500">Truyền và xử lý luồng dữ liệu thời gian thực</span>
                  </div>
                </div>
                <span className="text-[36px]">🌪️</span>
              </div>

              <div
                style={{ transform: `scale(${blockScale3}) translateY(${frame > 55 * scaleFactor ? floatY3 : 0}px)`, transformOrigin: "center center" }}
                className="bg-glass-dark p-5 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="bg-brand-red text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-[22px]">03</span>
                  <div className="flex flex-col">
                    <span className="font-title text-[28px] font-bold text-[#111111]">Điều phối quy trình (Airflow)</span>
                    <span className="text-[22px] text-slate-500">Quản lý và tự động hóa chu trình dữ liệu</span>
                  </div>
                </div>
                <span className="text-[36px]">💨</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{ opacity: flashOpacity, pointerEvents: "none" }}
          className="absolute inset-0 bg-white z-40"
        />
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene6_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={300} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 7: Career Upgrade (45-52s / 210 frames)
// ----------------------------------------------------
const Scene7_CareerUpgrade: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const scaleFactor = duration / 210;

  const zoom = interpolate(frame, [0, duration], [1.0, 1.04], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, 20], [100, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const cardScale1 = interpolate(frame, [15 * scaleFactor, 30 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
  });
  const cardScale2 = interpolate(frame, [25 * scaleFactor, 40 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
  });
  const cardScale3 = interpolate(frame, [35 * scaleFactor, 50 * scaleFactor], [0, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateLeft: "clamp",
  });

  const floatY1 = Math.sin((frame - 15 * scaleFactor) * 0.08) * 5;
  const floatY2 = Math.sin((frame - 25 * scaleFactor) * 0.08) * 5;
  const floatY3 = Math.sin((frame - 35 * scaleFactor) * 0.08) * 5;

  const subtitleWords: SubtitleWord[] = [
    { text: "Đừng để", startFrame: 0, endFrame: 23 },
    { text: "bản thân", startFrame: 23, endFrame: 46 },
    { text: "kẹt lại", startFrame: 46, endFrame: 69, highlight: "red" },
    { text: "trong vùng", startFrame: 69, endFrame: 92 },
    { text: "bão hòa.", startFrame: 92, endFrame: 116 },
    { text: "Hãy nâng cấp", startFrame: 116, endFrame: 142, highlight: "orange" },
    { text: "sự nghiệp", startFrame: 142, endFrame: 165 },
    { text: "với", startFrame: 165, endFrame: 178 },
    { text: "Data Engineer ngay.", startFrame: 178, endFrame: 210, highlight: "cyan" },
  ];

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;
  const pulseOpacity = 0.25 + Math.sin((frame / duration) * Math.PI) * 0.15;

  return (
    <AbsoluteFill className="bg-scene-7 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full overflow-hidden">
        <Img 
          src={staticFile("assets/scene7_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />
        
        <div 
          style={{ opacity: pulseOpacity }} 
          className="absolute inset-0 bg-gradient-to-tr from-brand-red-start/15 via-transparent to-brand-red-start/15 mix-blend-color-dodge pointer-events-none" 
        />
        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-[#B81918]">NÂNG CẤP SỰ NGHIỆP</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div className="z-10 flex flex-col gap-8 w-full items-center pointer-events-auto text-center">
            <div style={{ transform: `translateY(${titleY}px)` }} className="text-center">
              <h2 className="font-title text-[40px] font-extrabold uppercase text-[#111111] leading-tight">
                NÂNG CẤP SỰ NGHIỆP
                <br />
                VỚI <span className="text-brand-red-start text-[54px]">DATA ENGINEER</span>
              </h2>
            </div>

            <div className="flex flex-col gap-5 w-full text-left">
              <div
                style={{ transform: `scale(${cardScale1}) translateY(${frame > 15 * scaleFactor ? floatY1 : 0}px)`, transformOrigin: "center center" }}
                className="bg-glass p-6 rounded-[24px] flex items-center justify-between"
              >
                <div className="flex flex-col">
                  <span className="text-[20px] font-bold text-brand-red-start uppercase tracking-widest mb-1">LỰA CHỌN A</span>
                  <span className="font-title text-[28px] font-bold text-[#111111]">Tránh kẹt vùng bão hòa</span>
                </div>
                <div className="bg-[#EC1919]/20 text-[#EC1919] border border-[#EC1919]/30 w-16 h-16 rounded-full flex items-center justify-center font-bold text-[22px]">A</div>
              </div>

              <div
                style={{ transform: `scale(${cardScale2}) translateY(${frame > 25 * scaleFactor ? floatY2 : 0}px)`, transformOrigin: "center center" }}
                className="bg-glass-red p-6 rounded-[24px] flex items-center justify-between"
              >
                <div className="flex flex-col text-[#111111]">
                  <span className="text-[20px] font-bold text-brand-red-start uppercase tracking-widest mb-1">LỰA CHỌN B</span>
                  <span className="font-title text-[28px] font-bold text-[#111111]">Đón đầu kỷ nguyên AI & Big Data</span>
                </div>
                <div className="bg-[#EC1919] text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-[22px]">B</div>
              </div>

              <div
                style={{ transform: `scale(${cardScale3}) translateY(${frame > 35 * scaleFactor ? floatY3 : 0}px)`, transformOrigin: "center center" }}
                className="bg-glass p-6 rounded-[24px] flex items-center justify-between"
              >
                <div className="flex flex-col">
                  <span className="text-[20px] font-bold text-brand-red-start uppercase tracking-widest mb-1">LỰA CHỌN C</span>
                  <span className="font-title text-[28px] font-bold text-[#111111]">Lộ trình chuẩn SA từ Tech Lead</span>
                </div>
                <div className="bg-[#EC1919]/20 text-[#EC1919] border border-[#EC1919]/30 w-16 h-16 rounded-full flex items-center justify-center font-bold text-[22px]">C</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene7_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={210} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------
// SCENE 8: CTA (52-60s / 240 frames)
// ----------------------------------------------------
const Scene8_CTA: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const scaleFactor = duration / 240;

  const zoom = interpolate(frame, [0, duration], [1.0, 1.05], {
    easing: Easing.quad,
    extrapolateRight: "clamp",
  });

  const cardScale = interpolate(frame, [0, 25], [0.8, 1], {
    easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const floatY = Math.sin(frame * 0.08) * 6;

  const textInput = "DE";
  const typeProgress = Math.floor(
    interpolate(frame, [35 * scaleFactor, 55 * scaleFactor], [0, textInput.length], { extrapolateRight: "clamp" })
  );
  const typedText = textInput.substring(0, typeProgress);

  const subtitleWords: SubtitleWord[] = [
    { text: "Bình luận", startFrame: 0, endFrame: 30, highlight: "orange" },
    { text: "ngay chữ 'DE'", startFrame: 30, endFrame: 65, highlight: "red" },
    { text: "dưới video", startFrame: 65, endFrame: 95 },
    { text: "này", startFrame: 95, endFrame: 115 },
    { text: "để nhận", startFrame: 115, endFrame: 145 },
    { text: "lộ trình chi tiết", startFrame: 145, endFrame: 180, highlight: "cyan" },
    { text: "từ Tech Lead", startFrame: 180, endFrame: 212 },
    { text: "Rikkeisoft!", startFrame: 212, endFrame: 240, highlight: "red" },
  ];

  // Loopable smooth background animations (starts at 0, pans out, returns to 0)
  const bgTranslateX = Math.sin((frame / duration) * Math.PI) * 15;
  const bgTranslateY = Math.sin((frame / duration) * Math.PI) * 10;
  const bgScale = 1.05 + Math.sin((frame / duration) * Math.PI) * 0.04;
  const pulseOpacity = 0.25 + Math.sin((frame / duration) * Math.PI) * 0.15;

  return (
    <AbsoluteFill className="bg-scene-8 flex flex-col justify-between text-[#111111] font-body overflow-hidden">
      
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }} className="absolute inset-0 w-full h-full">
        <Img 
          src={staticFile("assets/scene8_bg.png")} 
          style={{ 
            transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`, 
            transformOrigin: "center center" 
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
        />
        
        <div 
          style={{ opacity: pulseOpacity }} 
          className="absolute inset-0 bg-gradient-to-tr from-brand-red-start/15 via-transparent to-brand-red-start/15 mix-blend-color-dodge pointer-events-none" 
        />
        
        {/* SAFE ZONE WRAPPER */}
        <div className="absolute top-[80px] left-[80px] w-[920px] flex justify-between items-center z-10 text-[18px] pointer-events-auto">
          <span className="font-bold tracking-widest text-[#B81918]">NHẬN LỘ TRÌNH MIỄN PHÍ</span>
          <span className="font-semibold text-[#111111] opacity-70">rikkei.edu.vn</span>
        </div>

        <div className="absolute top-[200px] bottom-[360px] left-[80px] w-[920px] flex flex-col justify-center items-center pointer-events-none z-10">
          <div
            style={{ transform: `scale(${cardScale}) translateY(${floatY}px)` }}
            className="z-10 bg-glass-dark p-8 rounded-[32px] w-full flex flex-col gap-6 text-center mx-auto pointer-events-auto"
          >
            <span className="bg-[#B81918] text-white font-bold px-5 py-2 text-[18px] rounded-full tracking-widest uppercase mx-auto shadow">
              Quà Tặng Từ Tech Lead
            </span>

            <h3 className="font-title text-[48px] font-extrabold uppercase leading-snug text-[#111111]">
              BÌNH LUẬN "DE"
              <br />
              NHẬN LỘ TRÌNH NGAY!
            </h3>

            <p className="text-[22px] text-slate-700 leading-[1.3]">
              Tặng cẩm nang cựu sinh viên HUST và lộ trình tự học Data Engineering tối ưu 50% gốc Backend.
            </p>

            <div className="bg-glass text-[#111111] p-5 rounded-2xl flex items-center justify-between text-left mt-2">
              <div className="flex items-center gap-3">
                <span className="text-[28px]">💬</span>
                <div className="flex flex-col">
                  <span className="text-[16px] text-slate-500 font-bold uppercase tracking-wider">Comment của bạn</span>
                  <div className="flex items-center">
                    <span className="font-bold text-[24px] text-brand-red-start tracking-wider">{typedText}</span>
                    {frame % 20 < 10 && <span className="w-1.5 h-8 bg-brand-red-start ml-1" />}
                  </div>
                </div>
              </div>
              <span className="bg-brand-red border border-black/5 text-white px-6 py-3 rounded-xl text-[18px] font-bold">Gửi</span>
            </div>
          </div>
        </div>
      </div>

      <Sequence from={10} layout="none">
        <Audio src={staticFile("assets/scene8_voice.mp3")} />
        <Subtitles words={subtitleWords} duration={duration - 10} defaultDuration={240} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={1800}
      fps={30}
      width={1080}
      height={1920}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const MyComponent: React.FC<Props> = ({ durations = [120, 120, 240, 270, 300, 300, 210, 240] }) => {
  const d0 = durations[0];
  const d1 = durations[1];
  const d2 = durations[2];
  const d3 = durations[3];
  const d4 = durations[4];
  const d5 = durations[5];
  const d6 = durations[6];
  const d7 = durations[7];

  return (
    <AbsoluteFill className="bg-brand-black">
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={d0}>
          <Scene1_Hook1 duration={d0} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d1}>
          <Scene2_Hook2 duration={d1} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d2}>
          <Scene3_WebDevRatio duration={d2} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d3}>
          <Scene4_EnterpriseBigData duration={d3} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d4}>
          <Scene5_SkillTransfer duration={d4} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d5}>
          <Scene6_SkillTransferComplete duration={d5} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d6}>
          <Scene7_CareerUpgrade duration={d6} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={d7}>
          <Scene8_CTA duration={d7} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
