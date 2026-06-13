import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Trees, 
  Wind, 
  Activity, 
  Sparkles, 
  Timer, 
  RotateCcw
} from 'lucide-react';
import childPoseCatImg from '../child_pose_cat.png';
import boundAngleCatImg from '../bound_angle_cat.png';
import pigeonPoseCatImg from '../pigeon_pose_cat.png';

interface Pose {
  name: string;
  duration: number; // in seconds
  description: string;
  image: string; // emoji representation
}

interface Session {
  id: string;
  title: string;
  icon: string;
  totalDurationMin: number;
  poses: Pose[];
}

const SESSIONS: Session[] = [
  {
    id: 'regl-yoga',
    title: 'Regl Ağrılarını Giderme Yogası',
    icon: '🧘‍♀️',
    totalDurationMin: 12,
    poses: [
      {
        name: 'Destekli Çocuk Pozu',
        duration: 180,
        description: 'Dizlerinizi iki yana açın, gövdenizi bolster veya yastık üzerine bırakarak tamamen gevşeyin. Adet sancısını ve bel ağrısını kökünden dindirir.',
        image: '🙇‍♀️'
      },
      {
        name: 'Destekli Güvercin Pozu (Sol)',
        duration: 180,
        description: 'Sol bacağınız önde bükülü, sağ bacağınız arkada düz. Kalça kaslarındaki spazmı açarak rahim sinirlerindeki baskıyı hafifletir.',
        image: '🧘‍♀️'
      },
      {
        name: 'Destekli Güvercin Pozu (Sağ)',
        duration: 180,
        description: 'Sağ bacağınız önde bükülü, sol bacağınız arkada düz. Karşı tarafı esneterek pelvik tabandaki gerilimi simetrik dengeler.',
        image: '🧘‍♀️'
      },
      {
        name: 'Açısal Yaslanmış Düğüm Pozu',
        duration: 180,
        description: 'Sırtüstü uzanın, ayak tabanlarınızı birleştirin ve dizlerinizi iki yana bırakın. Karın bölgesindeki spazmik kasılmaları açar.',
        image: '🛌'
      }
    ]
  },
  {
    id: 'kramp-masaj',
    title: 'Kramplar İçin Ayak Masajı & Refleksoloji',
    icon: '🦶',
    totalDurationMin: 6,
    poses: [
      {
        name: 'Sol Ayak Refleks Noktaları',
        duration: 180,
        description: 'Sol ayak bileğinin iç kısmındaki, topuk ile kemik arasındaki (rahim refleks alanı) çukura dairesel hafif basınç uygulayın.',
        image: '🦶'
      },
      {
        name: 'Sağ Ayak Refleks Noktaları',
        duration: 180,
        description: 'Sağ ayak bileğindeki benzer noktalara yumuşakça masaj yaparak endorfin salınımını ve pelvik dolaşımı tetikleyin.',
        image: '🦶'
      }
    ]
  },
  {
    id: 'derin-nefes',
    title: 'Rahatlatıcı Diyafram Nefesi & Meditasyon',
    icon: '💨',
    totalDurationMin: 4,
    poses: [
      {
        name: '4-7-8 Sakinleştirici Nefes Ritmi',
        duration: 120,
        description: '4 saniye nefes alın, 7 saniye nefesinizi tutun, 8 saniyede ağızdan yavaşça üfleyerek verin. Vagus sinirini aktive eder.',
        image: '🌬️'
      },
      {
        name: 'Zihinsel Isı Taraması',
        duration: 120,
        description: 'Elinizi alt karnınıza yerleştirin. Her nefes verişinizde oraya şifalı, altın sarısı bir sıcaklık aktığını hayal edin.',
        image: '✨'
      }
    ]
  }
];

const SESSIONS_EN: Session[] = [
  {
    id: 'regl-yoga',
    title: 'Period Pain Relief Yoga',
    icon: '🧘‍♀️',
    totalDurationMin: 12,
    poses: [
      {
        name: "Supported Child's Pose",
        duration: 180,
        description: 'Open your knees wide, let your upper body relax completely on a bolster or pillow. Deeply relieves cramps and lower back ache.',
        image: '🙇‍♀️'
      },
      {
        name: 'Supported Pigeon Pose (Left)',
        duration: 180,
        description: 'Fold your left leg forward and extend your right leg straight back. Releasing spasms in hip muscles relaxes uterine pressure.',
        image: '🧘‍♀️'
      },
      {
        name: 'Supported Pigeon Pose (Right)',
        duration: 180,
        description: 'Fold your right leg forward and extend your left leg straight back. Balances pelvic tension symmetrically.',
        image: '🧘‍♀️'
      },
      {
        name: 'Supported Reclined Bound Angle Pose',
        duration: 180,
        description: 'Lie on your back, bring your soles together and open knees wide. Relaxes spasmodic contractions in the abdomen.',
        image: '🛌'
      }
    ]
  },
  {
    id: 'kramp-masaj',
    title: 'Cramps Relief Foot Reflexology',
    icon: '🦶',
    totalDurationMin: 6,
    poses: [
      {
        name: 'Left Foot Reflex Points',
        duration: 180,
        description: 'Gently massage the inner side of your left ankle (uterus reflexology zone) using slow circular pressure.',
        image: '🦶'
      },
      {
        name: 'Right Foot Reflex Points',
        duration: 180,
        description: 'Massage the matching acupressure point on your right ankle to trigger endorphins and stimulate pelvic blood flow.',
        image: '🦶'
      }
    ]
  },
  {
    id: 'derin-nefes',
    title: 'Deep Diaphragm Breathing & Mindfulness',
    icon: '💨',
    totalDurationMin: 4,
    poses: [
      {
        name: '4-7-8 Deep Breathing Rhythm',
        duration: 120,
        description: 'Inhale for 4s, hold your breath for 7s, then exhale slowly for 8s like whispering. Instantly activates the calming vagus nerve.',
        image: '🌬️'
      },
      {
        name: 'Healing Heat Mindfulness',
        duration: 120,
        description: 'Rest your hand gently on your lower abdomen. Feel a warm, gold-orange light of healing energy flow with each slow exhalation.',
        image: '✨'
      }
    ]
  }
];

interface SoundAtmosphere {
  id: string;
  name: string;
  icon: any;
  type: 'rain' | 'binaural' | 'ocean';
  color: string;
}

const SOUNDS: SoundAtmosphere[] = [
  { id: 'rain', name: 'Orman Yağmuru', icon: Trees, type: 'rain', color: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25' },
  { id: 'binaural', name: 'Zihin Frekansı (432Hz)', icon: Sparkles, type: 'binaural', color: 'bg-violet-500/10 text-violet-300 border-violet-500/25' },
  { id: 'ocean', name: 'Okyanus Esintisi', icon: Wind, type: 'ocean', color: 'bg-sky-500/10 text-sky-300 border-sky-500/25' }
];

const SOUNDS_EN: SoundAtmosphere[] = [
  { id: 'rain', name: 'Forest Rain', icon: Trees, type: 'rain', color: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25' },
  { id: 'binaural', name: 'Mind Healing (432Hz)', icon: Sparkles, type: 'binaural', color: 'bg-violet-500/10 text-violet-300 border-violet-500/25' },
  { id: 'ocean', name: 'Ocean Breeze', icon: Wind, type: 'ocean', color: 'bg-sky-500/10 text-sky-300 border-sky-500/25' }
];

interface Props {
  lang?: 'TR' | 'EN' | 'ES';
}

function PoseVisual({ 
  name, 
  defaultEmoji, 
  isPlaying,
  customImages,
  onUpload
}: { 
  name: string; 
  defaultEmoji: string; 
  isPlaying: boolean;
  customImages: Record<string, string>;
  onUpload: (id: string, base64: string) => void;
}) {
  const lower = name.toLowerCase();
  
  let imgUrl = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&h=600&q=80';
  let id = 'pose-default';

  if (lower.includes('çocuk') || lower.includes('child') || lower.includes('niño')) {
    // Elegant fluffy long-haired Persian cat sleeping peacefully on a cozy cushion/bolster mirroring the user's cat
    imgUrl = 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=600&h=600&q=80';
    id = 'pose-child';
  } else if (lower.includes('güvercin') || lower.includes('pigeon') || lower.includes('paloma')) {
    imgUrl = 'https://images.unsplash.com/photo-1591343395902-1ad9d2d03097?auto=format&fit=crop&w=600&h=600&q=80';
    if (lower.includes('sağ') || lower.includes('right') || lower.includes('derecha')) {
      id = 'pose-pigeon-right';
    } else {
      id = 'pose-pigeon-left';
    }
  } else if (lower.includes('düğüm') || lower.includes('reclined') || lower.includes('ángulo') || lower.includes('bound angle')) {
    imgUrl = 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=600&h=600&q=80';
    id = 'pose-reclined';
  } else if (lower.includes('ayak') || lower.includes('foot') || lower.includes('pie') || lower.includes('reflex') || lower.includes('masaj')) {
    imgUrl = 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&h=600&q=80';
    id = 'pose-feet';
  } else if (lower.includes('nefes') || lower.includes('breathing') || lower.includes('respiración') || lower.includes('rhythm')) {
    imgUrl = 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&h=600&q=80';
    id = 'pose-breathing';
  } else if (lower.includes('ısı') || lower.includes('heat') || lower.includes('calor') || lower.includes('taraması') || lower.includes('mindfulness')) {
    imgUrl = 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&h=600&q=80';
    id = 'pose-heat';
  }

  let displayImg = imgUrl;
  if (customImages[id]) {
    displayImg = customImages[id];
  } else if (id === 'pose-child') {
    displayImg = childPoseCatImg;
  } else if (id === 'pose-pigeon-right') {
    displayImg = pigeonPoseCatImg;
  } else if (id === 'pose-reclined') {
    displayImg = boundAngleCatImg;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        if (base64) {
          onUpload(id, base64);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative w-full h-full rounded-full overflow-hidden group/visual">
      <img
        id={id}
        src={displayImg}
        alt={name}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover rounded-full transition-transform duration-1000 ${
          isPlaying ? 'scale-110' : 'scale-100'
        }`}
      />
      <label
        htmlFor={`upload-input-${id}`}
        className="absolute inset-0 bg-black/75 opacity-0 hover:opacity-100 group-hover/visual:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 text-center px-3 text-white"
        style={{ borderRadius: '50%' }}
      >
        <span className="text-[10px] font-bold text-rose-300 flex items-center justify-center gap-1">
          📷 Özgün Resim Seç
        </span>
        <span className="text-[7px] text-[#a89bc2] mt-1 max-w-[105px] leading-tight block">
          Orijinal, değiştirilmemiş PNG'nizi yüklemek için tıklayın
        </span>
        <input
          id={`upload-input-${id}`}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
    </div>
  );
}

export default function WellnessReliefPlayer({ lang = 'TR' }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';
  const sessionsList = (isEn || isEs) ? SESSIONS_EN : SESSIONS;
  const soundsList = (isEn || isEs) ? SOUNDS_EN : SOUNDS;

  const [selectedSessionId, setSelectedSessionId] = useState<string>('regl-yoga');
  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('wellness_custom_images');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const handleUploadImage = (id: string, base64: string) => {
    const updated = { ...customImages, [id]: base64 };
    setCustomImages(updated);
    try {
      localStorage.setItem('wellness_custom_images', JSON.stringify(updated));
    } catch (e) {
      console.warn('Storage quota exceeded:', e);
    }
  };

  const selectedSession = sessionsList.find(s => s.id === selectedSessionId) || sessionsList[0];
  const [currentPoseIdx, setCurrentPoseIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(selectedSession.poses[0].duration);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Sound States
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(0.4);

  // Web Audio Synthesizer reference
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<any[]>([]);

  const currentPose = selectedSession.poses[currentPoseIdx] || selectedSession.poses[0];

  // Sync session swap with layout reset
  const handleSelectSession = (session: Session) => {
    setSelectedSessionId(session.id);
    setCurrentPoseIdx(0);
    setTimeLeft(session.poses[0].duration);
    setIsPlaying(false);
  };

  // Timer tick effect
  useEffect(() => {
    let interval: any = null;
    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isPlaying && timeLeft === 0) {
      // Go to next pose if available
      if (currentPoseIdx < selectedSession.poses.length - 1) {
        setCurrentPoseIdx(prev => prev + 1);
        setTimeLeft(selectedSession.poses[currentPoseIdx + 1].duration);
      } else {
        setIsPlaying(false);
        // Reset
        setTimeLeft(selectedSession.poses[0].duration);
        setCurrentPoseIdx(0);
      }
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeLeft, currentPoseIdx, selectedSession]);

  // Web Audio Synth generation logic
  const startSynth = (type: string) => {
    stopSynth();

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const actx = new AudioCtx();
      audioContextRef.current = actx;

      const masterGain = actx.createGain();
      masterGain.gain.setValueAtTime(volume, actx.currentTime);
      masterGain.connect(actx.destination);

      if (type === 'binaural') {
        // Comforting binaural beats combination
        // Carrier freq: 220Hz, modulating frequency: 4Hz (Theta sleep induction state)
        const oscLeft = actx.createOscillator();
        const oscRight = actx.createOscillator();
        
        const panLeft = actx.createStereoPanner ? actx.createStereoPanner() : null;
        const panRight = actx.createStereoPanner ? actx.createStereoPanner() : null;

        oscLeft.type = 'sine';
        oscLeft.frequency.value = 220; // Stable ground tone

        oscRight.type = 'sine';
        oscRight.frequency.value = 224; // Theta frequency offset

        // Soft filter
        const biquad = actx.createBiquadFilter();
        biquad.type = 'lowpass';
        biquad.frequency.value = 180;

        if (panLeft && panRight) {
          panLeft.pan.value = -1;
          panRight.pan.value = 1;

          oscLeft.connect(panLeft);
          panLeft.connect(biquad);

          oscRight.connect(panRight);
          panRight.connect(biquad);
        } else {
          oscLeft.connect(biquad);
          oscRight.connect(biquad);
        }

        biquad.connect(masterGain);

        oscLeft.start();
        oscRight.start();

        synthNodesRef.current = [oscLeft, oscRight, masterGain];
      } 
      else if (type === 'rain') {
        // Pink / Brown noise synthesis representing raindrops falling
        const bufferSize = 2 * actx.sampleRate;
        const noiseBuffer = actx.createBuffer(1, bufferSize, actx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          // Brownian low pass formulation
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5; // Gain factor
        }

        const noiseNode = actx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        // Custom filter to make it sound like gentle rain
        const lowpass = actx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = 650;

        const bandpass = actx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.value = 350;
        bandpass.Q.value = 0.8;

        noiseNode.connect(lowpass);
        lowpass.connect(bandpass);
        bandpass.connect(masterGain);

        noiseNode.start();
        synthNodesRef.current = [noiseNode, masterGain];
      } 
      else if (type === 'ocean') {
        // Synthesizes oceanic waves rising and falling periodically
        const bufferSize = 2 * actx.sampleRate;
        const noiseBuffer = actx.createBuffer(1, bufferSize, actx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = actx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = actx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 250;

        // Volume LFO (Low Frequency Oscillator) to model oceanic tides (cycle of 12 seconds)
        const waveGain = actx.createGain();
        waveGain.gain.setValueAtTime(0.01, actx.currentTime);

        const lfo = actx.createOscillator();
        lfo.frequency.value = 0.08; // 12 seconds cycle

        const lfoGain = actx.createGain();
        lfoGain.gain.value = 0.25; // modulating depth

        lfo.connect(lfoGain);
        lfoGain.connect(waveGain.gain);

        whiteNoise.connect(filter);
        filter.connect(waveGain);
        waveGain.connect(masterGain);

        lfo.start();
        whiteNoise.start();

        synthNodesRef.current = [whiteNoise, lfo, masterGain];
      }
    } catch (e) {
      console.warn('Audio synthesis initialized with system limits:', e);
    }
  };

  const stopSynth = () => {
    synthNodesRef.current.forEach(node => {
      try {
        node.stop();
      } catch (err) {}
      try {
        node.disconnect();
      } catch (err) {}
    });
    synthNodesRef.current = [];
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (err) {}
      audioContextRef.current = null;
    }
  };

  // Sound selection toggle handler
  const handleToggleSound = (soundType: string) => {
    if (activeSoundId === soundType) {
      stopSynth();
      setActiveSoundId(null);
    } else {
      setActiveSoundId(soundType);
      startSynth(soundType);
    }
  };

  // Volume slider sync
  const handleVolumeChange = (v: number) => {
    setVolume(v);
    if (audioContextRef.current) {
      // Find master gain in synthNodesRef and apply scale
      const masterNode = synthNodesRef.current[synthNodesRef.current.length - 1];
      if (masterNode && masterNode.gain) {
        masterNode.gain.setValueAtTime(v, audioContextRef.current.currentTime);
      }
    }
  };

  // Cleanup synthesis on unmount
  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSkipPose = (offset: number) => {
    const nextIdx = currentPoseIdx + offset;
    if (nextIdx >= 0 && nextIdx < selectedSession.poses.length) {
      setCurrentPoseIdx(nextIdx);
      setTimeLeft(selectedSession.poses[nextIdx].duration);
    }
  };

  const progressPercent = ((currentPose.duration - timeLeft) / currentPose.duration) * 100;

  return (
    <div id="wellness-relief-player" className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      
      {/* LEFT COLUMN: ACTIVE SELECTION MENU (4 Cols) */}
      <div className="lg:col-span-12 xl:col-span-5 bg-white/[0.03] rounded-2xl border border-white/[0.06] p-4 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 pb-2 border-b border-white/[0.05]">
            <Activity className="w-4 h-4 text-[#c9536a]" />
            <h4 className="font-serif text-xs font-bold text-[#ecf5f2] uppercase tracking-wider">
              {isEs ? 'Catálogo de Sesiones' : isEn ? 'Session Catalog' : 'Seans Kataloğu'}
            </h4>
          </div>

          <div className="space-y-2">
            {sessionsList.map((session) => {
              const isSelected = session.id === selectedSession.id;
              return (
                <button
                  key={session.id}
                  onClick={() => handleSelectSession(session)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? 'bg-[#c9536a]/10 border-[#c9536a]/30 text-[#e07a90] shadow-xs'
                      : 'bg-white/[0.015] border-white/[0.05] text-[#a89bc2] hover:bg-white/[0.05] hover:border-white/[0.09]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0 group-hover:scale-110 transition-transform">{session.icon}</span>
                    <div className="min-w-0">
                      <h5 className={`text-[11px] font-bold truncate ${isSelected ? 'text-[#e07a90]' : 'text-[#a89bc2]'}`}>
                        {session.title}
                      </h5>
                      <span className="text-[8px] text-[#a89bc2]/85 block font-semibold mt-0.5">
                        {isEs
                          ? `⏱️ Total ${session.totalDurationMin} Mins • ${session.poses.length} Estaciones`
                          : isEn 
                          ? `⏱️ Total ${session.totalDurationMin} Mins • ${session.poses.length} Stations`
                          : `⏱️ Toplam ${session.totalDurationMin} Dakika • ${session.poses.length} İstasyon`
                        }
                      </span>
                    </div>
                  </div>

                  <span className={`px-1.5 py-0.5 rounded text-[7px] uppercase font-bold tracking-wide ${
                    isSelected ? 'bg-[#c9536a]/15 text-[#e07a90]' : 'bg-white/[0.04] text-[#a89bc2]'
                  }`}>
                    {isSelected ? (isEs ? 'Activa' : isEn ? 'Active' : 'Aktif') : (isEs ? 'Iniciar' : isEn ? 'Start' : 'Başlat')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* REINFORCES: "Ses Ortamları" / Stress relief synthesized backgrounds */}
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3 space-y-3">
          <div className="space-y-1">
            <span className="text-[7.5px] font-extrabold text-[#70c1b3] uppercase tracking-widest block">
              {isEs ? 'HERRAMIENTA DE AUDIO DE SANACIÓN' : isEn ? 'HEALING AUDIO TOOL' : 'RUHSAL HUZUR APARATI'}
            </span>
            <h5 className="font-serif text-[11px] font-bold text-[#ecf5f2]">
              {isEs ? 'Frecuencias de Solfeggio de Sanación (Terapia de Audio)' : isEn ? 'Healing Solfeggio Frequencies (Audio Therapy)' : 'Şifalı Ses Ortamları (Sesli Terapi)'}
            </h5>
            <p className="text-[9px] text-[#a89bc2] leading-tight text-left">
              {isEs
                ? 'Frecuencias naturales sintetizadas para distraer la tensión mental, aliviar los espasmos y aumentar el alivio en momentos de dolor.'
                : isEn 
                ? 'Synthesized natural frequencies to distract mental strain, soothe spasm triggers, and boost relief in painful times.'
                : 'Ağrılı veya gergin anlarınızda zihinsel odağı dağıtan, krampları dindiren sentezlenmiş doğa frekanslarıdır.'
              }
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {soundsList.map((snd) => {
              const Icon = snd.icon;
              const isActive = activeSoundId === snd.id;
              return (
                <button
                  key={snd.id}
                  onClick={() => handleToggleSound(snd.id)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-sm scale-102 font-bold'
                      : 'bg-white/[0.01] border-white/[0.05] hover:bg-white/[0.03] text-[#a89bc2]'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-1 ${isActive ? 'animate-pulse text-rose-300' : 'text-[#a89bc2]/85'}`} />
                  <span className="text-[8px] leading-tight font-semibold block">{snd.name}</span>
                </button>
              );
            })}
          </div>

          {activeSoundId && (
            <div className="flex items-center gap-2 pt-1 border-t border-white/[0.04]">
              {volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-rose-300" /> : <Volume2 className="w-3.5 h-3.5 text-rose-300" />}
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full accent-[#c98a90] h-1 bg-white/[0.1] rounded-lg cursor-pointer"
              />
              <span className="text-[8px] text-[#a89bc2] font-semibold w-6 text-right">
                %{Math.round(volume * 100)}
              </span>
            </div>
          )}
        </div>

      </div>

      {/* RIGHT COLUMN: INTERACTIVE COUNTDOWN & PROGRESS SCREEN PLAYER (7 Cols) */}
      <div className="lg:col-span-12 xl:col-span-7 bg-white/[0.02] rounded-2xl border border-white/[0.08] p-4 flex flex-col justify-between space-y-4 relative overflow-hidden">
        
        {/* Animated backdrop pulse glow while is playing */}
        {isPlaying && (
          <div className="absolute inset-0 bg-[#c9536a]/3 pointer-events-none animate-pulse z-0" />
        )}

        {/* Current Station Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 relative z-10">
          <div>
            <span className="text-[7.5px] font-extrabold text-[#c98a90] uppercase tracking-wider block">
              {isEs ? 'PASO DE YOGA/REFLEXOLOGÍA ACTIVO' : isEn ? 'ACTIVE YOGA/REFLEXOLOGY STEP' : 'YOGA/REFLEKSOLOJİ AKTİF ADIMI'}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs">{selectedSession.icon}</span>
              <h4 className="font-serif text-[11px] font-bold text-[#ecf5f2]">
                {isEs ? `Estación ${currentPoseIdx + 1} de ${selectedSession.poses.length}` : isEn ? `Station ${currentPoseIdx + 1} of ${selectedSession.poses.length}` : `Step ${currentPoseIdx + 1} / ${selectedSession.poses.length}`}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[8px] font-semibold text-[#a89bc2] bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded">
              {isEs ? 'MODO' : isEn ? 'MODE' : 'MOD'}: {selectedSession.title}
            </span>
          </div>
        </div>

        {/* PRIMARY ACTIVE INTERACTIVE DISPLAY PORT (Frame 11 style) */}
        <div className="flex-1 flex flex-col items-center justify-center py-4 relative z-10 space-y-4">
          
          {/* Big Avatar / Icon Circle */}
          <div className="relative flex items-center justify-center">
            
            {/* Countdown circular track */}
            <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="43" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
              <circle 
                cx="50" 
                cy="50" 
                r="43" 
                fill="transparent" 
                stroke="#c98a90" 
                strokeWidth="4" 
                strokeDasharray="270" 
                strokeDashoffset={270 - (270 * progressPercent) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>

            {/* Static inner circular container for custom avatar */}
            <div className={`absolute w-32 h-32 bg-[#1e2a27]/90 rounded-full border border-white/[0.12] flex items-center justify-center p-0 overflow-hidden select-none ${
              isPlaying ? 'scale-105 shadow-md shadow-[#c9536a]/15' : 'scale-100'
            } transition-all duration-300`}>
              <PoseVisual 
                name={currentPose.name} 
                defaultEmoji={currentPose.image} 
                isPlaying={isPlaying} 
                customImages={customImages}
                onUpload={handleUploadImage}
              />
            </div>
          </div>

          {/* Active step labels */}
          <div className="text-center space-y-1 max-w-sm">
            <h3 className="font-serif text-sm font-bold text-[#ecf5f2] tracking-tight">{currentPose.name}</h3>
            <p className="text-[10px] text-[#a89bc2] leading-normal">{currentPose.description}</p>
          </div>

          {/* TIMER COUNT DOWN DISPLAY */}
          <div className="bg-[#c9536a]/10 border border-[#c9536a]/20 px-4 py-1.5 rounded-full flex items-center gap-1.5">
            <Timer className="w-3.5 h-3.5 text-[#c98a90]" />
            <span className="font-mono text-base font-extrabold text-[#e07a90] tracking-wider select-all">
              {formatTime(timeLeft)}
            </span>
          </div>

        </div>

        {/* BOTTOM ACTIVE BAR: ACTION CONTROLS */}
        <div className="grid grid-cols-3 items-center border-t border-white/[0.06] pt-3 relative z-10">
          
          {/* Left: Stop / Reset */}
          <div className="flex justify-start">
            <button
              onClick={() => {
                setIsPlaying(false);
                setTimeLeft(currentPose.duration);
              }}
              title={isEs ? 'Reiniciar' : isEn ? 'Reset' : 'Sıfırla'}
              className="p-2 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:bg-white/[0.06] text-[#a89bc2] hover:text-white transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Center: Play / Pause */}
          <div className="flex justify-center items-center gap-2">
            <button
              onClick={() => handleSkipPose(-1)}
              disabled={currentPoseIdx === 0}
              title={isEs ? 'Anterior' : isEn ? 'Previous' : 'Önceki'}
              className={`p-2 rounded-xl border flex items-center justify-center transition-all ${
                currentPoseIdx === 0
                  ? 'opacity-30 border-white/[0.03] text-stone-500 cursor-not-allowed'
                  : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] text-[#a89bc2] cursor-pointer'
              }`}
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 bg-[#c98a90] hover:bg-[#dfaaaf] text-white rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95 shadow-md shadow-[#c98a90]/10"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
            </button>

            <button
              onClick={() => handleSkipPose(1)}
              disabled={currentPoseIdx === selectedSession.poses.length - 1}
              title={isEs ? 'Siguiente' : isEn ? 'Next' : 'Sonraki'}
              className={`p-2 rounded-xl border flex items-center justify-center transition-all ${
                currentPoseIdx === selectedSession.poses.length - 1
                  ? 'opacity-30 border-white/[0.03] text-stone-500 cursor-not-allowed'
                  : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] text-[#a89bc2] cursor-pointer'
              }`}
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: Hint status */}
          <div className="flex justify-end text-right">
            <span className="text-[7px] text-[#a89bc2] font-semibold uppercase tracking-wider block">
              {isPlaying ? (isEs ? '🚨 SESIÓN EN CURSO' : isEn ? '🚨 SESSION RUNNING' : '🚨 SEANS SÜRÜYOR') : (isEs ? '⏸️ PAUSADO' : isEn ? '⏸️ PAUSED' : '⏸️ DURAKLATILDI')}
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
