import React, { useState, useRef, useEffect } from 'react';

const BRAND = {
  appName: '5starbio.com Animation Studio',
  tagline: 'Free for Students & Needy Creators • Pro Login Portal for Commercial Studios',
  accentColor: '#38bdf8',
  secondaryColor: '#6366f1',
  watermarkText: '5starbio.com animation',
  paymentLink: 'https://rzp.io/l/5starbio-pro', // Replace with your Razorpay / UPI / Stripe link
  supportWhatsApp: 'https://wa.me/919999999999', // Replace with your WhatsApp support link
  adminMasterKey: 'HARSH-ADMIN-2026',
  validMemberPasses: [
    'VIP@5STARBIO.COM|PRO-2026-VIP',
    'CREATOR@GMAIL.COM|STUDIO-8899',
  ],
};

const QUICK_TEMPLATES = [
  {
    label: '🦁 Kids Moral Story',
    style: '3D Pixar Cartoon',
    language: 'English',
    ratioIndex: 0,
    topic: 'A tiny clever sparrow teaches a proud lion how teamwork saves the forest',
  },
  {
    label: '🌧️ Science Explainer (Hindi)',
    style: 'Flat Vector Explainer',
    language: 'Hindi',
    ratioIndex: 0,
    topic: 'How sunlight turns ocean water into clouds and brings rain to thirsty farms',
  },
  {
    label: '🔥 Viral Motivation Reel (9:16)',
    style: '2D Vibrant Anime',
    language: 'Hinglish',
    ratioIndex: 1,
    topic: 'Why taking one small step every day beats waiting for the perfect moment',
  },
];

const STYLES = [
  '3D Pixar Cartoon',
  '2D Vibrant Anime',
  'Claymotion Stop-Motion',
  'Studio Ghibli Hand-Painted',
  'Classic 2D Fairy Tale',
  'Comic Book Bold Ink',
  'Watercolor Children Storybook',
  'Isometric 3D Diorama',
  'Paper Cutout Craft',
  'Chibi Kawaii Cute',
  'Flat Vector Explainer',
  'Indian Folk Madhubani Cartoon',
  '3D Toy Brick World',
  'Cyberpunk Neon Toon',
  'Pencil Sketch Animation',
  'Whiteboard Doodle Explainer',
];

const LANGUAGES = [
  'English',
  'Hindi',
  'Hinglish',
  'Marwari / Rajasthani',
  'Bhojpuri',
  'Gujarati',
  'Marathi',
  'Punjabi',
  'Tamil',
  'Bengali',
  'Urdu',
  'Spanish',
  'French',
  'Arabic',
  'CUSTOM',
];

const VOICES = [
  { id: 'nova', label: 'Warm Natural Storyteller (Female)' },
  { id: 'onyx', label: 'Deep Cinema Narrator (Male)' },
  { id: 'shimmer', label: 'Cheerful Expressive Voice' },
  { id: 'echo', label: 'Calm Teacher Voice' },
];

const RATIOS = [
  { label: '16:9 HD (1280×720)', proLabel: '16:9 Full HD (1920×1080)', ratio: '16:9', width: 1280, height: 720, proW: 1920, proH: 1080 },
  { label: '9:16 Reels (720×1280)', proLabel: '9:16 Full HD Reels (1080×1920)', ratio: '9:16', width: 720, height: 1280, proW: 1080, proH: 1920 },
  { label: '1:1 Square (768×768)', proLabel: '1:1 Full HD Square (1080×1080)', ratio: '1:1', width: 768, height: 768, proW: 1080, proH: 1080 },
];

const MUSIC_TRACKS = [
  { id: 'playful', label: 'Playful Cartoon Marimba', notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46], tempo: 0.32 },
  { id: 'lullaby', label: 'Gentle Bedtime Piano', notes: [392.0, 493.88, 587.33, 493.88, 349.23, 440.0, 523.25, 440.0], tempo: 0.55 },
  { id: 'adventure', label: 'Upbeat Hero Adventure', notes: [440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 659.25], tempo: 0.26 },
  { id: 'study', label: 'Calm Educational Lo-Fi', notes: [329.63, 392.0, 493.88, 587.33, 349.23, 440.0, 523.25, 493.88], tempo: 0.45 },
  { id: 'none', label: 'No Background Music (Voice Only)', notes: [], tempo: 0.5 },
];

const CAPTION_STYLES = [
  { id: 'karaoke', label: 'Yellow Highlight Pop (Viral Shorts)' },
  { id: 'box', label: 'Clean Dark Cinema Box' },
  { id: 'neon', label: 'Neon Cyan Bold' },
  { id: 'off', label: 'Captions Off' },
];

const CINEMA_FX = [
  'Golden Fireflies + Gentle Breathe',
  'Cinematic Slow Zoom + Sparkles',
  'Smooth Pan Right + Sunlight Glow',
  'Storybook Pan Left + Floating Dust',
  'Dreamy Pulse + Magic Particles',
];

const STORAGE_KEY = '5starbio_puter_projects_v3';
const PRO_SESSION_KEY = '5starbio_pro_member_v3';

function computeClientPassCode(email) {
  const clean = String(email || '').trim().toUpperCase();
  if (!clean) return '';
  let hash = 0;
  const secret = `${clean}::5STARBIO_2026_SALT`;
  for (let i = 0; i < secret.length; i++) {
    hash = (hash * 31 + secret.charCodeAt(i)) >>> 0;
  }
  return `PRO-${hash.toString(36).toUpperCase().padStart(6, '0')}`;
}

export default function App() {
  const [topic, setTopic] = useState(QUICK_TEMPLATES[0].topic);
  const [style, setStyle] = useState(STYLES[0]);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [customLanguage, setCustomLanguage] = useState('');
  const [voice, setVoice] = useState(VOICES[0].id);
  const [ratioIndex, setRatioIndex] = useState(0);
  const [framingMode, setFramingMode] = useState('fit');
  const [musicId, setMusicId] = useState(MUSIC_TRACKS[0].id);
  const [musicVolume, setMusicVolume] = useState(0.18);
  const [captionStyle, setCaptionStyle] = useState(CAPTION_STYLES[0].id);

  // Free Community User (Puter User-Pays) & Paid Supporter Portal States
  const [puterUser, setPuterUser] = useState(null);
  const [proMember, setProMember] = useState(null);
  const [showPortalModal, setShowPortalModal] = useState(false);
  const [portalTab, setPortalTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginCode, setLoginCode] = useState('');
  const [adminClientEmail, setAdminClientEmail] = useState('');
  const [generatedPassOutput, setGeneratedPassOutput] = useState('');

  const [loadingStory, setLoadingStory] = useState(false);
  const [generatingImages, setGeneratingImages] = useState(false);
  const [generatingVoices, setGeneratingVoices] = useState(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState('');
  const [downloadExt, setDownloadExt] = useState('webm');

  const [recordingSceneIdx, setRecordingSceneIdx] = useState(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  const [status, setStatus] = useState(
    'Free Community Edition Ready • Enroll Free (top right) or Log in to Paid Supporter Portal'
  );
  const [characterDNA, setCharacterDNA] = useState('');
  const [seed, setSeed] = useState(() => Math.floor(100000 + Math.random() * 900000));
  const [scenes, setScenes] = useState([]);
  const [savedProjects, setSavedProjects] = useState([]);

  const [batchInput, setBatchInput] = useState(
    'Why brushing teeth keeps sugar monsters away\nHow clouds make rain for thirsty trees'
  );
  const [batchQueue, setBatchQueue] = useState([]);
  const [runningBatch, setRunningBatch] = useState(false);

  const canvasRef = useRef(null);
  const animStopRef = useRef(false);

  const isPro = Boolean(proMember);
  const selectedRatio = RATIOS[ratioIndex];
  const exportWidth = isPro ? selectedRatio.proW : selectedRatio.width;
  const exportHeight = isPro ? selectedRatio.proH : selectedRatio.height;
  const selectedMusic = MUSIC_TRACKS.find((m) => m.id === musicId) || MUSIC_TRACKS[0];
  const activeLanguage =
    language === 'CUSTOM' && customLanguage.trim()
      ? customLanguage.trim()
      : language === 'CUSTOM'
      ? 'English'
      : language;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSavedProjects(JSON.parse(raw));

      const savedPro = localStorage.getItem(PRO_SESSION_KEY);
      if (savedPro) {
        const parsedPro = JSON.parse(savedPro);
        if (parsedPro?.email) setProMember(parsedPro);
      }

      if (window.puter?.auth?.isSignedIn?.()) {
        window.puter.auth.getUser().then((u) => {
          setPuterUser(u);
          setStatus(`🟢 Enrolled as ${u?.username || 'Creator'} • Ready to generate!`);
        });
      }
    } catch (_) {}
  }, []);

  const handleProMemberLogin = (e) => {
    e.preventDefault();
    const cleanEmail = loginEmail.trim().toUpperCase();
    const cleanCode = loginCode.trim().toUpperCase();

    if (!cleanEmail || !cleanCode) {
      alert('Enter both your registered email and access code.');
      return;
    }

    if (cleanCode === BRAND.adminMasterKey) {
      const adminObj = { email: cleanEmail, code: cleanCode, isAdmin: true };
      setProMember(adminObj);
      localStorage.setItem(PRO_SESSION_KEY, JSON.stringify(adminObj));
      setPortalTab('admin');
      setStatus('👑 Admin & Pro Studio Unlocked!');
      return;
    }

    const expectedCode = computeClientPassCode(cleanEmail);
    const isListed = BRAND.validMemberPasses.includes(`${cleanEmail}|${cleanCode}`);

    if (isListed || cleanCode === expectedCode) {
      const memberObj = { email: cleanEmail, code: cleanCode, isAdmin: false };
      setProMember(memberObj);
      localStorage.setItem(PRO_SESSION_KEY, JSON.stringify(memberObj));
      setShowPortalModal(false);
      setStatus(`👑 Welcome Pro Supporter (${cleanEmail})! Watermark removed & 1080p HD unlocked.`);
    } else {
      alert('Invalid email or access code. Check your receipt or contact support.');
    }
  };

  const handleProLogout = () => {
    setProMember(null);
    localStorage.removeItem(PRO_SESSION_KEY);
    setStatus('Signed out of Paid Supporter Portal. Switched to Free Community Mode.');
  };

  const handleGenerateClientPass = () => {
    const clean = adminClientEmail.trim().toUpperCase();
    if (!clean || !clean.includes('@')) {
      alert('Enter the paying customer email address first.');
      return;
    }
    const code = computeClientPassCode(clean);
    setGeneratedPassOutput(`Email: ${clean}\nAccess Code: ${code}`);
  };

  const handleFreeCommunityEnroll = async () => {
    if (!window.puter?.auth) {
      alert('Puter SDK is still loading. Wait 2 seconds and tap again.');
      return;
    }
    try {
      await window.puter.auth.signIn();
      const u = await window.puter.auth.getUser();
      setPuterUser(u);
      setStatus(`🟢 Free Community Account Connected (${u?.username}) • Ready to generate!`);
    } catch (_) {
      setStatus('Sign-in cancelled or pop-up blocked. Allow pop-ups in Chrome and tap Enroll.');
    }
  };

  const handleSwitchPuterAccount = async () => {
    try {
      if (window.puter?.auth?.signOut) await window.puter.auth.signOut();
      setPuterUser(null);
      await handleFreeCommunityEnroll();
    } catch (_) {}
  };

  const applyTemplate = (tpl) => {
    setTopic(tpl.topic);
    setStyle(tpl.style);
    setLanguage(tpl.language);
    setRatioIndex(tpl.ratioIndex);
    setStatus(`Loaded preset: ${tpl.label}`);
  };

  const persistProjects = (list) => {
    setSavedProjects(list);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 15)));
    } catch (_) {}
  };

  const resolveLangCode = (lang) => {
    const l = String(lang || '').toLowerCase();
    if (l.includes('hindi') || l.includes('hinglish') || l.includes('marwari') || l.includes('rajasthani') || l.includes('bhojpuri')) return 'hi';
    if (l.includes('gujarati')) return 'gu';
    if (l.includes('marathi')) return 'mr';
    if (l.includes('punjabi')) return 'pa';
    if (l.includes('tamil')) return 'ta';
    if (l.includes('bengali')) return 'bn';
    if (l.includes('urdu')) return 'ur';
    if (l.includes('spanish')) return 'es';
    if (l.includes('french')) return 'fr';
    if (l.includes('arabic')) return 'ar';
    return 'en';
  };

  // Uses zero Puter credits for voiceovers so users save 100% of their free allowance for cartoon art
  const fetchSceneVoice = async (scene) => {
    const code = resolveLangCode(activeLanguage);
    const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
      code
    )}&q=${encodeURIComponent(String(scene.narration || '').slice(0, 180))}`;
    return {
      src: ttsUrl,
      label: `🗣️ Native ${activeLanguage} Voice`,
      isCustomVoice: false,
    };
  };

  // Uses Puter's default lightweight image engine (FLUX.1 Schnell) on the user's free allowance
  const fetchPuterSceneImage = async (scene, idx, dnaText, currentSeed) => {
    const fullPrompt = `${style} wide-angle cinematic shot (${selectedRatio.ratio}), seed ${currentSeed + idx}. Characters: ${dnaText}. Scene: ${scene.visualPrompt}. Full body characters completely inside frame with generous headroom and margin on all sides, vibrant lighting, no text.`;
    try {
      const imgEl = await window.puter.ai.txt2img(fullPrompt);
      return imgEl?.src || (typeof imgEl === 'string' ? imgEl : '');
    } catch (_) {
      return '';
    }
  };

  const buildStoryboardOnly = async (customTopic = topic) => {
    const newSeed = Math.floor(100000 + Math.random() * 900000);
    const sceneCount = isPro ? 5 : 4;
    const isDevanagari = /hindi|marwari|rajasthani|bhojpuri|marathi/i.test(activeLanguage);
    const scriptRule = isDevanagari
      ? `Write "narration" in authentic Devanagari script for ${activeLanguage}.`
      : `Write "narration" in natural ${activeLanguage}.`;

    const prompt = `You are a cinematic cartoon director. Create a ${sceneCount}-scene animated cartoon storyboard.
Topic: "${customTopic}"
Art Style: "${style}"
Language: "${activeLanguage}"
${scriptRule}

Return ONLY valid JSON (no markdown) in this exact structure:
{
  "characterDNA": "Detailed English visual description of main cartoon characters (clothes, colors, face, art style) kept identical in every scene",
  "scenes": [
    {
      "title": "Scene 1 title",
      "narration": "Spoken line in ${activeLanguage} (12 to 18 words)",
      "visualPrompt": "Detailed English wide-angle full-body character action, pose, expression, and background environment",
      "duration": 5
    }
  ]
}`;

    const res = await window.puter.ai.chat(prompt);
    const rawText =
      typeof res === 'string' ? res : res?.message?.content || JSON.stringify(res);
    const clean = rawText.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean.slice(clean.indexOf('{'), clean.lastIndexOf('}') + 1));

    const builtScenes = (parsed.scenes || []).map((s, idx) => ({
      ...s,
      cinemaFx: CINEMA_FX[idx % CINEMA_FX.length],
      duration: s.duration || 5,
      imageUrl: '',
      audioUrl: '',
      audioLabel: '',
      isCustomVoice: false,
      loadingImg: false,
      loadingAudio: false,
    }));

    return {
      seed: newSeed,
      dna: parsed.characterDNA || '',
      sceneList: builtScenes,
    };
  };

  const generateAllScenesMedia = async (
    targetScenes = scenes,
    dnaText = characterDNA,
    currentSeed = seed
  ) => {
    if (!targetScenes.length) return targetScenes;
    setGeneratingImages(true);
    setGeneratingVoices(true);
    setScenes(
      targetScenes.map((s) => ({
        ...s,
        loadingImg: true,
        loadingAudio: !s.isCustomVoice,
      }))
    );
    setStatus('Drawing full-frame cartoon scenes & setting voiceovers...');

    const [imgUrls, audObjs] = await Promise.all([
      Promise.all(
        targetScenes.map((sc, idx) =>
          fetchPuterSceneImage(sc, idx, dnaText, currentSeed)
        )
      ),
      Promise.all(
        targetScenes.map((sc) =>
          sc.isCustomVoice && sc.audioUrl
            ? Promise.resolve({
                src: sc.audioUrl,
                label: sc.audioLabel,
                isCustomVoice: true,
              })
            : fetchSceneVoice(sc)
        )
      ),
    ]);

    const completed = targetScenes.map((s, i) => ({
      ...s,
      imageUrl: imgUrls[i] || s.imageUrl,
      audioUrl: audObjs[i].src || s.audioUrl,
      audioLabel: audObjs[i].label || s.audioLabel,
      isCustomVoice: audObjs[i].isCustomVoice,
      loadingImg: false,
      loadingAudio: false,
    }));

    setScenes(completed);
    setGeneratingImages(false);
    setGeneratingVoices(false);
    setStatus('🎉 All cartoon scenes & voiceovers ready! Preview or Export Video below.');
    return completed;
  };

  const generateStoryboardAndCartoons = async () => {
    if (!topic.trim()) return;
    if (!window.puter?.auth?.isSignedIn?.()) {
      await handleFreeCommunityEnroll();
      if (!window.puter?.auth?.isSignedIn?.()) return;
    }

    setLoadingStory(true);
    setDownloadUrl('');
    setStatus(`Writing script in ${activeLanguage}...`);

    try {
      const built = await buildStoryboardOnly(topic);
      setSeed(built.seed);
      setCharacterDNA(built.dna);
      setScenes(built.sceneList);
      setLoadingStory(false);

      await generateAllScenesMedia(built.sceneList, built.dna, built.seed);
    } catch (err) {
      setLoadingStory(false);
      const msg = err?.message || JSON.stringify(err);
      setStatus(`⚠️ Notice: ${msg}`);
    }
  };

  const regenerateSingleImage = async (idx) => {
    const target = scenes[idx];
    if (!target) return;
    setScenes((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, loadingImg: true } : s))
    );
    const url = await fetchPuterSceneImage(target, idx, characterDNA, seed);
    setScenes((prev) =>
      prev.map((s, i) =>
        i === idx ? { ...s, imageUrl: url || s.imageUrl, loadingImg: false } : s
      )
    );
  };

  const regenerateSingleVoice = async (idx) => {
    const target = scenes[idx];
    if (!target) return;
    setScenes((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, loadingAudio: true } : s))
    );
    const aud = await fetchSceneVoice(target);
    setScenes((prev) =>
      prev.map((s, i) =>
        i === idx
          ? {
              ...s,
              audioUrl: aud.src,
              audioLabel: aud.label,
              isCustomVoice: false,
              loadingAudio: false,
            }
          : s
      )
    );
  };

  const startRecordingSample = async (index) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setScenes((prev) =>
          prev.map((s, i) =>
            i === index
              ? {
                  ...s,
                  audioUrl: url,
                  audioLabel: '🎤 Your Recorded Voice',
                  isCustomVoice: true,
                }
              : s
          )
        );
        stream.getTracks().forEach((t) => t.stop());
        setStatus(`Saved your real voice recording for Scene ${index + 1}!`);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingSceneIdx(index);
    } catch (_) {
      alert('Microphone permission denied.');
    }
  };

  const stopRecordingSample = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setRecordingSceneIdx(null);
  };

  const handleAudioUpload = (index, file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setScenes((prev) =>
      prev.map((s, i) =>
        i === index
          ? {
              ...s,
              audioUrl: url,
              audioLabel: `📁 ${file.name.slice(0, 20)}`,
              isCustomVoice: true,
            }
          : s
      )
    );
  };

  const saveCurrentProject = () => {
    if (!scenes.length) return;
    const proj = {
      id: Date.now(),
      topic,
      style,
      language: activeLanguage,
      ratioIndex,
      characterDNA,
      seed,
      scenes,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    persistProjects([proj, ...savedProjects]);
    setStatus('Saved to My Cartoons!');
  };

  const loadSavedProject = (proj) => {
    setTopic(proj.topic);
    setStyle(proj.style);
    setRatioIndex(proj.ratioIndex || 0);
    setCharacterDNA(proj.characterDNA);
    setSeed(proj.seed);
    setScenes(proj.scenes);
    setDownloadUrl('');
  };

  const addTopicsToBatch = () => {
    if (!isPro) {
      setPortalTab('upgrade');
      setShowPortalModal(true);
      return;
    }
    const lines = batchInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) return;
    setBatchQueue((prev) => [
      ...prev,
      ...lines.map((t, i) => ({ id: Date.now() + i, topic: t, status: 'Queued' })),
    ]);
    setBatchInput('');
  };

  const runBatchQueue = async () => {
    if (!isPro) {
      setPortalTab('upgrade');
      setShowPortalModal(true);
      return;
    }
    if (!batchQueue.length || runningBatch) return;
    setRunningBatch(true);
    let updatedProjects = [...savedProjects];

    for (let b = 0; b < batchQueue.length; b++) {
      const item = batchQueue[b];
      if (item.status === 'Completed') continue;

      setBatchQueue((prev) =>
        prev.map((q, idx) => (idx === b ? { ...q, status: 'Generating...' } : q))
      );
      const built = await buildStoryboardOnly(item.topic);
      const completedScenes = await generateAllScenesMedia(
        built.sceneList,
        built.dna,
        built.seed
      );

      const finished = {
        id: Date.now() + b,
        topic: item.topic,
        style,
        language: activeLanguage,
        ratioIndex,
        characterDNA: built.dna,
        seed: built.seed,
        scenes: completedScenes,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      updatedProjects = [finished, ...updatedProjects];
      persistProjects(updatedProjects);
      setTopic(item.topic);
      setCharacterDNA(built.dna);
      setSeed(built.seed);
      setScenes(completedScenes);

      setBatchQueue((prev) =>
        prev.map((q, idx) => (idx === b ? { ...q, status: 'Completed' } : q))
      );
    }

    setRunningBatch(false);
    setStatus('👑 Pro Batch Queue finished!');
  };

  const loadCanvasImages = async (sceneList) =>
    Promise.all(
      sceneList.map(
        (sc) =>
          new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = sc.imageUrl;
          })
      )
    );

  const drawFrame = (ctx, img, scene, progress, width, height) => {
    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, width, height);

    if (img) {
      const srcAspect = (img.width || 1280) / (img.height || 720);
      const canvasAspect = width / height;

      if (framingMode === 'fit') {
        ctx.save();
        ctx.filter = 'blur(22px) brightness(0.45)';
        let bgW = width * 1.1;
        let bgH = height * 1.1;
        if (srcAspect > canvasAspect) bgW = bgH * srcAspect;
        else bgH = bgW / srcAspect;
        ctx.drawImage(img, (width - bgW) / 2, (height - bgH) / 2, bgW, bgH);
        ctx.restore();

        const gentleScale = 0.96 + Math.sin(progress * Math.PI) * 0.035;
        let fitW = width * gentleScale;
        let fitH = height * gentleScale;
        if (srcAspect > canvasAspect) fitH = fitW / srcAspect;
        else fitW = fitH * srcAspect;
        ctx.drawImage(img, (width - fitW) / 2, (height - fitH) / 2, fitW, fitH);
      } else {
        const scale = 1.0 + progress * 0.07;
        let drawW = width * scale;
        let drawH = height * scale;
        if (srcAspect > canvasAspect) drawW = drawH * srcAspect;
        else drawH = drawW / srcAspect;
        ctx.drawImage(img, (width - drawW) / 2, (height - drawH) * 0.2, drawW, drawH);
      }
    }

    if (!isPro && BRAND.watermarkText) {
      ctx.font = `700 ${Math.round(width * 0.019)}px system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.textAlign = 'right';
      ctx.fillText(BRAND.watermarkText, width - 22, 34);
      ctx.textAlign = 'left';
    }

    if (captionStyle !== 'off' && scene.narration) {
      const grad = ctx.createLinearGradient(0, height * 0.7, 0, height);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(0,0,0,0.85)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, height * 0.7, width, height * 0.3);

      const words = scene.narration.split(/\s+/).filter(Boolean);
      const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));
      const fontSize = Math.round(width * (width > height ? 0.031 : 0.043));
      ctx.font = `800 ${fontSize}px system-ui, -apple-system, sans-serif`;
      ctx.textBaseline = 'middle';

      const maxLineWidth = width * 0.86;
      const lines = [];
      let currentLine = [];
      let currentWidth = 0;
      const spaceW = ctx.measureText(' ').width;

      words.forEach((word, wIdx) => {
        const wWidth = ctx.measureText(word).width;
        if (currentWidth + wWidth > maxLineWidth && currentLine.length > 0) {
          lines.push(currentLine);
          currentLine = [{ word, wIdx, wWidth }];
          currentWidth = wWidth + spaceW;
        } else {
          currentLine.push({ word, wIdx, wWidth });
          currentWidth += wWidth + spaceW;
        }
      });
      if (currentLine.length) lines.push(currentLine);

      const lineHeight = fontSize * 1.36;
      const startY = height - lines.length * lineHeight - height * 0.04;

      lines.forEach((line, lIdx) => {
        const totalLineW =
          line.reduce((acc, item) => acc + item.wWidth, 0) + spaceW * (line.length - 1);
        let cursorX = (width - totalLineW) / 2;
        const lineY = startY + lIdx * lineHeight;

        line.forEach((item) => {
          const isCurrent = item.wIdx === activeWordIdx;
          ctx.fillStyle = '#000000';
          ctx.fillText(item.word, cursorX + 2, lineY + 2);
          ctx.fillStyle =
            captionStyle === 'karaoke'
              ? isCurrent
                ? '#facc15'
                : '#ffffff'
              : captionStyle === 'neon'
              ? isCurrent
                ? BRAND.accentColor
                : '#e2e8f0'
              : '#ffffff';
          ctx.fillText(item.word, cursorX, lineY);
          cursorX += item.wWidth + spaceW;
        });
      });
    }
  };

  const startMusicLoop = (audioCtx, destinationNode, track, volume) => {
    if (!track || track.id === 'none' || !track.notes.length) return () => {};
    let stopped = false;
    let step = 0;
    const timer = setInterval(() => {
      if (stopped) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = track.id === 'lullaby' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(track.notes[step % track.notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume * 0.2), now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + track.tempo * 0.9);
      osc.connect(gain);
      gain.connect(destinationNode);
      osc.start(now);
      osc.stop(now + track.tempo);
      step += 1;
    }, track.tempo * 1000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  };

  const playSceneAudioIntoBus = async (audioCtx, destinationGain, audioUrl) => {
    if (!audioUrl) return null;
    try {
      const resp = await fetch(audioUrl);
      const arrayBuf = await resp.arrayBuffer();
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuf);
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      const voiceGain = audioCtx.createGain();
      voiceGain.gain.value = 1.3;
      source.connect(voiceGain);
      voiceGain.connect(destinationGain);
      source.start(0);
      return source;
    } catch (_) {
      return null;
    }
  };

  const runTimelinePlayback = async (recordVideo = false) => {
    if (!scenes.length || isPlayingPreview || isExporting) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    animStopRef.current = false;
    if (recordVideo) {
      setIsExporting(true);
      setExportProgress(0);
      setDownloadUrl('');
    } else {
      setIsPlayingPreview(true);
    }

    canvas.width = exportWidth;
    canvas.height = exportHeight;
    const ctx = canvas.getContext('2d');
    const loadedImages = await loadCanvasImages(scenes);
    const totalDuration = scenes.reduce((sum, s) => sum + (s.duration || 5), 0);

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    const dest = audioCtx.createMediaStreamDestination();
    const monitorGain = audioCtx.createGain();
    monitorGain.gain.value = 1;
    monitorGain.connect(audioCtx.destination);
    monitorGain.connect(dest);

    const stopMusic = startMusicLoop(audioCtx, monitorGain, selectedMusic, musicVolume);

    let recorder = null;
    const chunks = [];
    if (recordVideo) {
      const canvasStream = canvas.captureStream(30);
      const combinedStream = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...dest.stream.getAudioTracks(),
      ]);
      const preferredMime = MediaRecorder.isTypeSupported('video/mp4')
        ? 'video/mp4'
        : 'video/webm';
      setDownloadExt(preferredMime === 'video/mp4' ? 'mp4' : 'webm');
      recorder = new MediaRecorder(combinedStream, { mimeType: preferredMime });
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      recorder.start(250);
    }

    let elapsedBeforeScene = 0;
    for (let i = 0; i < scenes.length; i++) {
      if (animStopRef.current) break;
      const sc = scenes[i];
      const sceneDurMs = (sc.duration || 5) * 1000;
      const activeVoice = await playSceneAudioIntoBus(audioCtx, monitorGain, sc.audioUrl);

      const startTime = performance.now();
      await new Promise((resolve) => {
        const tick = (now) => {
          if (animStopRef.current) return resolve();
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / sceneDurMs);
          drawFrame(ctx, loadedImages[i], sc, progress, exportWidth, exportHeight);
          if (recordVideo) {
            setExportProgress(
              Math.min(
                99,
                Math.round(((elapsedBeforeScene + elapsed / 1000) / totalDuration) * 100)
              )
            );
          }
          if (elapsed < sceneDurMs) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });

      if (activeVoice?.stop) {
        try {
          activeVoice.stop();
        } catch (_) {}
      }
      elapsedBeforeScene += sc.duration || 5;
    }

    stopMusic();

    if (recorder && recorder.state !== 'inactive') {
      await new Promise((resolve) => {
        recorder.onstop = resolve;
        recorder.stop();
      });
      const blob = new Blob(chunks, {
        type: downloadExt === 'mp4' ? 'video/mp4' : 'video/webm',
      });
      setDownloadUrl(URL.createObjectURL(blob));
      setExportProgress(100);
      setStatus(
        isPro
          ? '👑 1080p Full HD Watermark-Free Video Rendered!'
          : '🎉 Free Community Video Rendered! Tap Download below.'
      );
    }

    audioCtx.close().catch(() => {});
    setIsPlayingPreview(false);
    setIsExporting(false);
  };

  const updateSceneField = (index, field, value) => {
    setScenes((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    );
  };

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '16px', color: '#f8fafc', background: '#070b14', minHeight: '100vh' }}>
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', paddingBottom: '14px', borderBottom: '1px solid #1e293b' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '22px', color: BRAND.accentColor }}>
            {BRAND.appName}{' '}
            <span style={{ fontSize: '11px', background: isPro ? '#78350f' : '#064e3b', color: isPro ? '#fde68a' : '#6ee7b7', padding: '3px 9px', borderRadius: '999px', verticalAlign: 'middle' }}>
              {isPro ? '👑 PRO SUPPORTER' : '🌱 FREE FOR ALL'}
            </span>
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#94a3b8' }}>{BRAND.tagline}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          {puterUser ? (
            <button onClick={handleSwitchPuterAccount} style={{ background: '#064e3b', color: '#6ee7b7', border: '1px solid #10b981', padding: '7px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
              🟢 Free Engine: {puterUser.username}
            </button>
          ) : (
            <button onClick={handleFreeCommunityEnroll} style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '8px 13px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
              ⚡ Enroll Free (Students & Needy)
            </button>
          )}

          <button
            onClick={() => {
              setPortalTab(isPro && proMember?.isAdmin ? 'admin' : 'login');
              setShowPortalModal(!showPortalModal);
            }}
            style={{
              background: isPro ? 'linear-gradient(90deg, #d97706, #f59e0b)' : '#1e1b4b',
              color: isPro ? '#0f172a' : '#e0e7ff',
              border: '1px solid #f59e0b',
              padding: '8px 14px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {isPro ? '👑 Paid Member Portal' : '👑 Paid Supporter Login'}
          </button>
        </div>
      </header>

      {showPortalModal && (
        <section style={{ background: '#0f172a', border: '2px solid #f59e0b', borderRadius: '14px', padding: '18px', marginTop: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', borderBottom: '1px solid #1e293b', paddingBottom: '10px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setPortalTab('login')} style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', background: portalTab === 'login' ? '#f59e0b' : '#1e293b', color: portalTab === 'login' ? '#0f172a' : '#cbd5e1', fontWeight: 700, cursor: 'pointer' }}>
                🔑 Member Login
              </button>
              <button onClick={() => setPortalTab('upgrade')} style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', background: portalTab === 'upgrade' ? '#10b981' : '#1e293b', color: portalTab === 'upgrade' ? '#0f172a' : '#cbd5e1', fontWeight: 700, cursor: 'pointer' }}>
                💎 Support & Get Pro Pass
              </button>
              {proMember?.isAdmin && (
                <button onClick={() => setPortalTab('admin')} style={{ padding: '7px 14px', borderRadius: '8px', border: 'none', background: portalTab === 'admin' ? '#38bdf8' : '#1e293b', color: portalTab === 'admin' ? '#0f172a' : '#cbd5e1', fontWeight: 700, cursor: 'pointer' }}>
                  🛠️ Admin Pass Generator
                </button>
              )}
            </div>
            <button onClick={() => setShowPortalModal(false)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '16px', cursor: 'pointer' }}>✕</button>
          </div>

          {portalTab === 'login' && (
            <div style={{ marginTop: '14px' }}>
              {isPro ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <div>
                    <strong style={{ color: '#fde68a' }}>👑 Active Pro Membership: {proMember.email}</strong>
                    <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#cbd5e1' }}>
                      Unlocked: Watermark-Free 1080p Full HD Export, 5-Scene Stories & Batch Multi-Video Queue.
                    </p>
                  </div>
                  <button onClick={handleProLogout} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #ef4444', background: '#450a0a', color: '#fecaca', fontWeight: 700, cursor: 'pointer' }}>
                    Sign Out
                  </button>
                </div>
              ) : (
                <form onSubmit={handleProMemberLogin} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Registered Email (e.g. client@gmail.com)"
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid #475569', background: '#020617', color: '#fff' }}
                  />
                  <input
                    type="text"
                    required
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                    placeholder="Pro Access Code (e.g. PRO-XXXXXX)"
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid #475569', background: '#020617', color: '#fff' }}
                  />
                  <button type="submit" style={{ padding: '10px 18px', borderRadius: '8px', border: 'none', background: '#f59e0b', color: '#0f172a', fontWeight: 800, cursor: 'pointer' }}>
                    Unlock Pro Studio
                  </button>
                </form>
              )}
            </div>
          )}

          {portalTab === 'upgrade' && (
            <div style={{ marginTop: '14px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
              <div style={{ background: '#111827', padding: '14px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                <strong style={{ color: '#6ee7b7' }}>🌱 Free Community Tier (₹0 Forever)</strong>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '6px 0 0' }}>
                  Built for students, educators, and needy creators. Includes 4-scene AI stories, all cartoon styles, regional languages, and HD video downloads with a small 5starbio.com credit.
                </p>
              </div>
              <div style={{ background: '#1e1b4b', padding: '14px', borderRadius: '10px', border: '1px solid #f59e0b' }}>
                <strong style={{ color: '#fde68a' }}>👑 Paid Supporter & Commercial Pro</strong>
                <p style={{ fontSize: '12px', color: '#e2e8f0', margin: '6px 0 10px' }}>
                  Support our free mission! Unlocks 100% Watermark-Free Videos, 1080p Full HD Export, 5-Scene Stories & Automated Batch Video Creation.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <a href={BRAND.paymentLink} target="_blank" rel="noreferrer" style={{ padding: '9px 14px', borderRadius: '8px', background: '#10b981', color: '#0f172a', fontWeight: 800, fontSize: '12px', textDecoration: 'none' }}>
                    💳 Pay & Get Instant Pass
                  </a>
                  <a href={BRAND.supportWhatsApp} target="_blank" rel="noreferrer" style={{ padding: '9px 14px', borderRadius: '8px', background: '#1e293b', color: '#38bdf8', fontWeight: 700, fontSize: '12px', textDecoration: 'none' }}>
                    💬 Send Payment Screenshot
                  </a>
                </div>
              </div>
            </div>
          )}

          {portalTab === 'admin' && proMember?.isAdmin && (
            <div style={{ marginTop: '14px', background: '#020617', padding: '14px', borderRadius: '10px', border: '1px solid #38bdf8' }}>
              <strong style={{ color: '#38bdf8', fontSize: '13px' }}>🛠️ Admin Pass Generator (Create Login Codes for Paying Customers)</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                <input
                  value={adminClientEmail}
                  onChange={(e) => setAdminClientEmail(e.target.value)}
                  placeholder="Enter customer email (e.g. rahul@gmail.com)"
                  style={{ flex: 1, minWidth: '200px', padding: '9px', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                />
                <button onClick={handleGenerateClientPass} style={{ padding: '9px 16px', borderRadius: '8px', border: 'none', background: '#38bdf8', color: '#0f172a', fontWeight: 800, cursor: 'pointer' }}>
                  Generate Login Pass
                </button>
              </div>
              {generatedPassOutput && (
                <pre style={{ marginTop: '10px', padding: '10px', background: '#0f172a', color: '#6ee7b7', borderRadius: '8px', fontSize: '12px' }}>
                  {generatedPassOutput}
                </pre>
              )}
            </div>
          )}
        </section>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
        {QUICK_TEMPLATES.map((tpl) => (
          <button key={tpl.label} onClick={() => applyTemplate(tpl)} style={{ background: '#111827', color: '#e2e8f0', border: '1px solid #334155', borderRadius: '999px', padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }}>
            {tpl.label}
          </button>
        ))}
      </div>

      <section style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '14px', padding: '16px', marginTop: '14px' }}>
        <label style={{ display: 'block', fontWeight: 700, marginBottom: '8px' }}>1. Enter Your Story or Lesson Topic</label>
        <textarea rows={2} value={topic} onChange={(e) => setTopic(e.target.value)} style={{ width: '100%', boxSizing: 'border-box', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155', borderRadius: '10px', padding: '11px', fontSize: '15px' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px', marginTop: '12px' }}>
          <div>
            <label style={{ fontSize: '11px', color: '#94a3b8' }}>Cartoon Style</label>
            <select value={style} onChange={(e) => setStyle(e.target.value)} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155' }}>
              {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#94a3b8' }}>Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155' }}>
              {LANGUAGES.map((l) => <option key={l} value={l}>{l === 'CUSTOM' ? '✨ Custom Language' : l}</option>)}
            </select>
            {language === 'CUSTOM' && (
              <input value={customLanguage} onChange={(e) => setCustomLanguage(e.target.value)} placeholder="Type any language" style={{ width: '100%', boxSizing: 'border-box', marginTop: '6px', padding: '8px', borderRadius: '8px', background: '#0f172a', color: '#facc15', border: '1px solid #38bdf8', fontSize: '12px' }} />
            )}
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#94a3b8' }}>Voice Actor</label>
            <select value={voice} onChange={(e) => setVoice(e.target.value)} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155' }}>
              {VOICES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#94a3b8' }}>Video Resolution</label>
            <select value={ratioIndex} onChange={(e) => setRatioIndex(Number(e.target.value))} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155' }}>
              {RATIOS.map((r, i) => (
                <option key={r.label} value={i}>
                  {isPro ? r.proLabel : r.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={generateStoryboardAndCartoons} disabled={loadingStory || generatingImages} style={{ marginTop: '14px', width: '100%', padding: '14px', borderRadius: '10px', border: 'none', background: loadingStory || generatingImages ? '#334155' : `linear-gradient(90deg, ${BRAND.accentColor}, ${BRAND.secondaryColor})`, color: '#fff', fontSize: '15px', fontWeight: 800, cursor: 'pointer' }}>
          {loadingStory ? 'Writing Script...' : generatingImages ? 'Drawing Cartoon Scenes & Voices...' : '⚡ Generate Full Cartoon Video'}
        </button>

        <p style={{ margin: '10px 0 0', fontSize: '12px', color: '#facc15', fontWeight: 600 }}>Status: {status}</p>
      </section>

      {characterDNA && (
        <section style={{ background: '#172554', border: '1px solid #1d4ed8', borderRadius: '12px', padding: '14px', marginTop: '16px' }}>
          <strong style={{ color: '#93c5fd', fontSize: '12px' }}>🔒 CHARACTER CONSISTENCY DNA (Seed #{seed})</strong>
          <textarea rows={2} value={characterDNA} onChange={(e) => setCharacterDNA(e.target.value)} style={{ width: '100%', boxSizing: 'border-box', marginTop: '6px', background: '#0f172a', color: '#f8fafc', border: '1px solid #2563eb', borderRadius: '8px', padding: '8px', fontSize: '13px' }} />
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button onClick={() => generateAllScenesMedia(scenes, characterDNA, seed)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>🎨 Regenerate All Scenes</button>
            <button onClick={saveCurrentProject} style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #60a5fa', background: '#1e3a8a', color: '#dbeafe', fontWeight: 700, cursor: 'pointer' }}>💾 Save</button>
          </div>
        </section>
      )}

      {scenes.length > 0 && (
        <section style={{ marginTop: '18px', display: 'grid', gap: '14px' }}>
          {scenes.map((scene, idx) => (
            <div key={idx} style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '12px', padding: '14px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              <div>
                <div style={{ width: '100%', aspectRatio: '16 / 9', background: '#050811', borderRadius: '8px', border: '1px solid #334155', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {scene.imageUrl ? (
                    <img src={scene.imageUrl} alt={scene.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  ) : (
                    <span style={{ color: '#38bdf8', fontSize: '12px' }}>{scene.loadingImg ? '⚡ Drawing...' : 'No visual'}</span>
                  )}
                </div>

                <button onClick={() => regenerateSingleImage(idx)} style={{ width: '100%', marginTop: '8px', padding: '7px', borderRadius: '7px', border: '1px solid #0284c7', background: '#0c4a6e', color: '#e0f2fe', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                  🎨 Redraw Scene {idx + 1}
                </button>

                <div style={{ marginTop: '10px', padding: '9px', background: '#0b0f19', borderRadius: '8px', border: '1px solid #1e293b' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>🎙️ Voice Track:</span>
                    <span style={{ fontSize: '11px', color: '#34d399' }}>{scene.audioLabel || 'Not set'}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {recordingSceneIdx === idx ? (
                      <button onClick={stopRecordingSample} style={{ flex: 1, padding: '6px', borderRadius: '6px', border: 'none', background: '#dc2626', color: '#fff', fontSize: '11px', fontWeight: 700 }}>⏹ Stop</button>
                    ) : (
                      <button onClick={() => startRecordingSample(idx)} style={{ flex: 1, padding: '6px', borderRadius: '6px', border: '1px solid #10b981', background: '#064e3b', color: '#d1fae5', fontSize: '11px' }}>🎤 Record</button>
                    )}
                    <label style={{ flex: 1, padding: '6px', borderRadius: '6px', border: '1px solid #3b82f6', background: '#1e3a8a', color: '#dbeafe', fontSize: '11px', textAlign: 'center', cursor: 'pointer' }}>
                      📁 Upload
                      <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload(idx, e.target.files?.[0])} style={{ display: 'none' }} />
                    </label>
                    <button onClick={() => regenerateSingleVoice(idx)} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid #7c3aed', background: '#4c1d95', color: '#ede9fe', fontSize: '11px' }}>🤖 AI Voice</button>
                  </div>
                  {scene.audioUrl && (
                    <div style={{ marginTop: '7px' }}>
                      <audio controls src={scene.audioUrl} style={{ width: '100%', height: '28px' }} />
                      <a href={scene.audioUrl} download={`scene-${idx + 1}-voice.mp3`} style={{ display: 'block', marginTop: '4px', textAlign: 'center', padding: '5px', borderRadius: '6px', background: '#1e293b', color: '#38bdf8', fontSize: '11px', fontWeight: 700, textDecoration: 'none' }}>
                        ⬇ Download Voice MP3
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <input value={scene.title} onChange={(e) => updateSceneField(idx, 'title', e.target.value)} style={{ flex: 1, background: '#0b0f19', color: BRAND.accentColor, fontWeight: 700, border: '1px solid #334155', borderRadius: '6px', padding: '6px 8px' }} />
                  <select value={scene.duration} onChange={(e) => updateSceneField(idx, 'duration', Number(e.target.value))} style={{ background: '#0b0f19', color: '#cbd5e1', border: '1px solid #334155', borderRadius: '6px', padding: '6px', fontSize: '11px' }}>
                    {[3, 4, 5, 6, 8, 10].map((sec) => <option key={sec} value={sec}>{sec}s</option>)}
                  </select>
                </div>
                <label style={{ fontSize: '11px', color: '#94a3b8' }}>Narration ({activeLanguage}):</label>
                <textarea rows={2} value={scene.narration} onChange={(e) => updateSceneField(idx, 'narration', e.target.value)} style={{ width: '100%', boxSizing: 'border-box', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155', borderRadius: '8px', padding: '8px', fontSize: '13px' }} />
                <label style={{ fontSize: '11px', color: '#94a3b8' }}>Visual Scene Prompt:</label>
                <textarea rows={2} value={scene.visualPrompt} onChange={(e) => updateSceneField(idx, 'visualPrompt', e.target.value)} style={{ width: '100%', boxSizing: 'border-box', background: '#0b0f19', color: '#94a3b8', border: '1px solid #334155', borderRadius: '8px', padding: '8px', fontSize: '12px' }} />
              </div>
            </div>
          ))}
        </section>
      )}

      {scenes.length > 0 && (
        <section style={{ background: '#0f172a', border: `2px solid ${BRAND.accentColor}`, borderRadius: '14px', padding: '18px', marginTop: '22px' }}>
          <h2 style={{ margin: '0 0 12px', fontSize: '18px', color: BRAND.accentColor }}>
            🎬 Render & Export {isPro ? '1080p Full HD (No Watermark)' : 'HD Video'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '12px', marginBottom: '14px' }}>
            <div>
              <label style={{ fontSize: '11px', color: '#94a3b8' }}>Framing</label>
              <select value={framingMode} onChange={(e) => setFramingMode(e.target.value)} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#34d399', fontWeight: 700, border: '1px solid #334155' }}>
                <option value="fit">Full-Frame Fit (100% Uncropped)</option>
                <option value="fill">Head-Safe Fill</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '11px', color: '#94a3b8' }}>Captions</label>
              <select value={captionStyle} onChange={(e) => setCaptionStyle(e.target.value)} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155' }}>
                {CAPTION_STYLES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '11px', color: '#94a3b8' }}>Background Music</label>
              <select value={musicId} onChange={(e) => setMusicId(e.target.value)} style={{ width: '100%', marginTop: '4px', padding: '9px', borderRadius: '8px', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155' }}>
                {MUSIC_TRACKS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '11px', color: '#94a3b8' }}>Music Volume ({Math.round(musicVolume * 100)}%)</label>
              <input type="range" min="0" max="0.8" step="0.05" value={musicVolume} onChange={(e) => setMusicVolume(Number(e.target.value))} style={{ width: '100%', marginTop: '12px' }} />
            </div>
          </div>

          <div style={{ background: '#020617', borderRadius: '12px', padding: '10px', textAlign: 'center', border: '1px solid #1e293b' }}>
            <canvas ref={canvasRef} style={{ maxWidth: '100%', maxHeight: '380px', borderRadius: '8px', background: '#000' }} />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
            <button onClick={() => runTimelinePlayback(false)} disabled={isPlayingPreview || isExporting} style={{ flex: 1, minWidth: '170px', padding: '13px', borderRadius: '10px', border: `1px solid ${BRAND.accentColor}`, background: '#0c4a6e', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              ▶ Play Preview
            </button>
            <button onClick={() => runTimelinePlayback(true)} disabled={isPlayingPreview || isExporting} style={{ flex: 1, minWidth: '200px', padding: '13px', borderRadius: '10px', border: 'none', background: 'linear-gradient(90deg, #059669, #10b981)', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>
              {isExporting ? `Rendering (${exportProgress}%)...` : '⬇ Render & Export Video'}
            </button>
          </div>

          {downloadUrl && (
            <div style={{ marginTop: '14px', padding: '14px', background: '#064e3b', borderRadius: '10px', textAlign: 'center' }}>
              <a href={downloadUrl} download={`5starbio-animation.${downloadExt}`} style={{ display: 'inline-block', padding: '12px 24px', background: '#facc15', color: '#0f172a', fontWeight: 800, borderRadius: '8px', textDecoration: 'none' }}>
                🎉 Download Finished Video (.{downloadExt.toUpperCase()})
              </a>
            </div>
          )}
        </section>
      )}

      <section style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '14px', padding: '16px', marginTop: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <h3 style={{ margin: 0, fontSize: '16px', color: '#fde68a' }}>
            👑 Pro Batch Video Factory {isPro ? '(Unlocked)' : '(Supporter Portal Feature)'}
          </h3>
          {!isPro && (
            <button onClick={() => { setPortalTab('upgrade'); setShowPortalModal(true); }} style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #f59e0b', background: '#451a03', color: '#fde68a', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}>
              Unlock Batch Mode
            </button>
          )}
        </div>
        <textarea rows={2} value={batchInput} onChange={(e) => setBatchInput(e.target.value)} placeholder="Topic 1&#10;Topic 2" style={{ width: '100%', boxSizing: 'border-box', background: '#0b0f19', color: '#f8fafc', border: '1px solid #334155', borderRadius: '8px', padding: '10px', fontSize: '13px' }} />
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button onClick={addTopicsToBatch} style={{ padding: '9px 15px', borderRadius: '8px', border: '1px solid #6366f1', background: '#1e1b4b', color: '#e0e7ff', fontWeight: 600, cursor: 'pointer' }}>+ Add to Queue</button>
          <button onClick={runBatchQueue} disabled={runningBatch || !batchQueue.length} style={{ padding: '9px 18px', borderRadius: '8px', border: 'none', background: '#7c3aed', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            {runningBatch ? 'Running Batch...' : '▶ Run All Queued Videos'}
          </button>
        </div>
        {batchQueue.length > 0 && (
          <div style={{ marginTop: '10px', display: 'grid', gap: '6px' }}>
            {batchQueue.map((q) => (
              <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', background: '#0b0f19', padding: '8px 12px', borderRadius: '8px', fontSize: '12px' }}>
                <span>{q.topic}</span>
                <strong style={{ color: q.status === 'Completed' ? '#34d399' : '#38bdf8' }}>{q.status}</strong>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
