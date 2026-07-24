import React, { useState, useEffect, useRef } from 'react';

const PROGRAM_DATA = {
  viernes: {
    dayName: 'Viernes',
    theme: '“Felices los que reconocen sus necesidades espirituales”',
    text: 'Mateo 5:3',
    color: 'from-emerald-600 to-teal-800',
    borderColor: 'border-emerald-600',
    tabColor: 'bg-emerald-600 hover:bg-emerald-700',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    accentColor: 'emerald',
    illustration: 'spiritual-needs',
    talks: [
      { id: 'v1', time: '9:20 AM', title: 'Video musical e introducción al día', verse: 'Salmo 119:105' },
      { id: 'v2', time: '9:30 AM', title: 'Discurso del Presidente: ¿Es realista la idea de ser felices para siempre?', verse: 'Salmo 144:15' },
      { id: 'v3', time: '10:00 AM', title: 'Serie de discursos: Por qué Jehová y Jesús quieren que seamos felices', subTalks: ['La felicidad es parte de la personalidad de Jehová', 'Jesús disfrutó haciendo feliz a su Padre', 'El espíritu santo produce verdadero gozo en nosotros'] },
      { id: 'v4', time: '11:10 AM', title: 'Producción audiovisual: Las buenas noticias según Jesús - Episodio 4', verse: 'Marcos 1:1' },
      { id: 'v5', time: '1:40 PM', title: 'Serie de discursos: Satisfechos con lo que Jehová provee', subTalks: ['El alimento espiritual diario', 'La entrañable hermandad mundial', 'El privilegio de la oración sincera'] },
      { id: 'v6', time: '2:50 PM', title: '¿Por qué nos hace felices dar a conocer las buenas noticias?', verse: 'Romanos 1:16' },
      { id: 'v7', time: '3:30 PM', title: 'Discurso final del viernes: Cómo cuidar nuestra espiritualidad en un mundo lleno de distracciones', verse: 'Filipenses 1:10' }
    ]
  },
  sabado: {
    dayName: 'Sábado',
    theme: '“Hay más felicidad en dar que en recibir”',
    text: 'Hechos 20:35',
    color: 'from-amber-600 to-orange-800',
    borderColor: 'border-amber-600',
    tabColor: 'bg-amber-600 hover:bg-amber-700',
    badgeColor: 'bg-amber-100 text-amber-800',
    accentColor: 'amber',
    illustration: 'generosity',
    talks: [
      { id: 's1', time: '9:20 AM', title: 'Video musical y cántico inicial', verse: 'Salmo 100:2' },
      { id: 's2', time: '9:30 AM', title: '“Él tomó la palabra y se puso a enseñarles”', verse: 'Mateo 5:1, 2' },
      { id: 's3', time: '9:50 AM', title: 'Serie de discursos: El secreto de la felicidad eterna revelado en el Sermón del Monte', subTalks: ['Felices los compasivos', 'Felices los de corazón puro', 'Felices los que trabajan por la paz'] },
      { id: 's4', time: '11:00 AM', title: 'Producción audiovisual: Las buenas noticias según Jesús - Episodio 5', verse: 'Lucas 6:20' },
      { id: 's5', time: '11:45 AM', title: 'Discurso de Bautismo: Dedique su vida a Jehová y sea verdaderamente feliz', verse: 'Mateo 16:24' },
      { id: 's6', time: '1:40 PM', title: 'Serie de discursos: Mostremos amor generoso para ser felices', subTalks: ['Compartiendo nuestros recursos', 'Dando nuestro tiempo y energías', 'Perdonando con generosidad de corazón'] },
      { id: 's7', time: '2:50 PM', title: 'Cómo preparar a nuestros hijos para una vida de felicidad duradera', verse: 'Proverbios 22:6' },
      { id: 's8', time: '3:30 PM', title: 'Discurso final del sábado: Hagamos del servicio a Dios nuestro mayor deleite', verse: 'Salmo 37:4' }
    ]
  },
  domingo: {
    dayName: 'Domingo',
    theme: '“Felices los ojos de ustedes, que ven, y sus oídos, que oyen”',
    text: 'Mateo 13:16',
    color: 'from-sky-600 to-blue-800',
    borderColor: 'border-sky-600',
    tabColor: 'bg-sky-600 hover:bg-sky-700',
    badgeColor: 'bg-sky-100 text-sky-800',
    accentColor: 'sky',
    illustration: 'heavenly-vision',
    talks: [
      { id: 'd1', time: '9:20 AM', title: 'Video musical y cántico inicial', verse: 'Cántico 111' },
      { id: 'd2', time: '9:30 AM', title: 'Serie de discursos: Lecciones de las comparaciones de Jesús', subTalks: ['Los cuatro tipos de terreno', 'El grano de mostaza y la levadura', 'La perla de gran valor'] },
      { id: 'd3', time: '11:10 AM', title: 'Discurso Público: ¿Ha encontrado el tesoro de la felicidad verdadera?', verse: 'Mateo 13:44' },
      { id: 'd4', time: '11:40 AM', title: 'Resumen de La Atalaya', verse: 'Salmo 119:97' },
      { id: 'd5', time: '1:40 PM', title: 'Producción audiovisual: Las buenas noticias según Jesús - Episodio 6', verse: 'Juan 11:25' },
      { id: 'd6', time: '2:40 PM', title: '¿Por qué las promesas de la Biblia nos dan una esperanza gozosa?', verse: 'Romanos 12:12' },
      { id: 'd7', time: '3:15 PM', title: 'Discurso de Clausura: ¡Pronto seremos felices para siempre bajo el Reino de Dios!', verse: 'Apocalipsis 21:4' }
    ]
  }
};

const SVGIconSet = {
  CoverArt: () => (
    <svg viewBox="0 0 500 650" className="w-full h-full object-cover">
      <defs>
        <linearGradient id="coverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ca8a04" />
          <stop offset="30%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="85%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id="softSun" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#eab308" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ca8a04" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <rect width="500" height="650" fill="url(#coverGrad)" rx="10" />
      <rect x="25" y="25" width="450" height="600" fill="none" stroke="url(#goldGrad)" strokeWidth="3" rx="8" opacity="0.8" />
      <rect x="33" y="33" width="434" height="584" fill="none" stroke="url(#goldGrad)" strokeWidth="1" rx="6" opacity="0.5" />
      <circle cx="250" cy="320" r="140" fill="url(#softSun)" />

      <g transform="translate(210, 80) scale(0.9)">
        <rect width="80" height="50" fill="#ffffff" rx="4" />
        <rect x="2" y="2" width="76" height="46" fill="#4a6b82" rx="3" />
        <text x="40" y="28" fill="#ffffff" fontSize="18" fontFamily="Georgia, serif" fontWeight="bold" textAnchor="middle">JW</text>
        <text x="40" y="42" fill="#ffffff" fontSize="10" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">.ORG</text>
      </g>

      <text x="250" y="230" fill="url(#goldGrad)" fontSize="20" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle" letterSpacing="4" opacity="0.9">ASAMBLEA REGIONAL</text>
      <text x="250" y="295" fill="url(#goldGrad)" fontSize="42" fontFamily="Georgia, serif" fontWeight="bold" textAnchor="middle" style={{ filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.5))' }}>“Felices</text>
      <text x="250" y="345" fill="url(#goldGrad)" fontSize="34" fontFamily="Georgia, serif" fontWeight="bold" textAnchor="middle">para siempre”</text>
      <text x="250" y="390" fill="#94a3b8" fontSize="15" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">CUADERNO DE APUNTES PERSONAL</text>

      <path d="M 250 430 Q 250 520 220 540" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" opacity="0.8" strokeLinecap="round" />
      <path d="M 250 430 Q 220 460 210 440 C 210 420, 235 420, 250 430" fill="url(#goldGrad)" opacity="0.8" />
      <path d="M 245 460 Q 275 480 280 460 C 280 440, 260 445, 245 460" fill="url(#goldGrad)" opacity="0.8" />
      <path d="M 238 495 Q 210 510 200 495 C 200 480, 220 485, 238 495" fill="url(#goldGrad)" opacity="0.8" />

      <g transform="translate(210, 560)">
        <rect width="80" height="26" rx="13" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" />
        <text x="40" y="17" fill="url(#goldGrad)" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">2026</text>
      </g>
    </svg>
  ),
  SpiritualNeeds: () => (
    <svg viewBox="0 0 120 120" className="w-full h-full text-emerald-600">
      <circle cx="60" cy="60" r="50" fill="#ecfdf5" />
      <path d="M 30 75 Q 60 65 60 70 Q 60 65 90 75 L 90 35 Q 60 25 60 30 Q 60 25 30 35 Z" fill="#ffffff" stroke="currentColor" strokeWidth="3" />
      <line x1="60" y1="30" x2="60" y2="70" stroke="currentColor" strokeWidth="3" />
      <path d="M 60 20 L 60 10 M 45 23 L 38 15 M 75 23 L 82 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  Generosity: () => (
    <svg viewBox="0 0 120 120" className="w-full h-full text-amber-600">
      <circle cx="60" cy="60" r="50" fill="#fffbeb" />
      <path d="M 40 80 Q 60 95 80 80" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 60 80 Q 60 50 52 35 Q 60 48 68 60" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 52 45 Q 38 35 42 25 Q 52 30 52 45 Z" fill="currentColor" />
      <path d="M 62 55 Q 78 45 72 35 Q 62 40 62 55 Z" fill="currentColor" />
    </svg>
  ),
  HeavenlyVision: () => (
    <svg viewBox="0 0 120 120" className="w-full h-full text-sky-600">
      <circle cx="60" cy="60" r="50" fill="#f0f9ff" />
      <path d="M 40 55 L 48 35 L 60 45 L 72 35 L 80 55 Z" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="48" cy="35" r="2.5" fill="currentColor" />
      <circle cx="60" cy="45" r="2.5" fill="currentColor" />
      <circle cx="72" cy="35" r="2.5" fill="currentColor" />
      <path d="M 30 75 A 40 40 0 0 1 90 75" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="3,3" />
    </svg>
  )
};

const RenderFormattedNotes = ({ text, isPdf = false }) => {
  if (!text || text.trim() === '') {
    if (isPdf) {
      // Si se exporta el PDF completo vacío, renderiza renglones punteados listos para rellenar a mano
      return (
        <div className="space-y-4 pt-4 pb-2 opacity-60">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="border-b border-dashed border-slate-300 h-6"></div>
          ))}
        </div>
      );
    }
    return null;
  }
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-xs text-slate-800 leading-relaxed">
      {lines.map((line, idx) => {
        const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');
        let cleanLine = line;
        if (isBullet) {
          cleanLine = line.replace(/^[•-]\s*/, '');
        }
        
        const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
        const renderedParts = parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={pIdx} className="font-bold">{part.slice(2, -2)}</strong>;
          }
          return part;
        });

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>{renderedParts}</span>
            </div>
          );
        }
        return <p key={idx}>{renderedParts}</p>;
      })}
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('cover'); // 'cover', 'notebook', 'summary'
  const [activeDay, setActiveDay] = useState('viernes');
  const [selectedTalk, setSelectedTalk] = useState(PROGRAM_DATA.viernes.talks[0]);
  const [notes, setNotes] = useState({});
  const [speakers, setSpeakers] = useState({});
  const [paperStyle, setPaperStyle] = useState('ruled'); // 'ruled', 'grid', 'blank'
  const [fontSize, setFontSize] = useState('base'); // 'sm', 'base', 'lg', 'xl'
  const [toastMessage, setToastMessage] = useState('');
  
  // Estado para alternar páginas en pantallas móviles pequeñas (Android/iPhone)
  const [mobilePage, setMobilePage] = useState('editor'); // 'program' o 'editor'
  
  // PDF Export settings
  const [exportMode, setExportMode] = useState('all');
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  
  // Custom Modals states
  const [showPdfGuide, setShowPdfGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [pdfLibReady, setPdfLibReady] = useState(false);

  const printAreaRef = useRef(null);

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem('jw_2026_binder_notes');
      const savedSpeakers = localStorage.getItem('jw_2026_binder_speakers');
      const savedPaperStyle = localStorage.getItem('jw_2026_binder_paper');
      if (savedNotes) setNotes(JSON.parse(savedNotes));
      if (savedSpeakers) setSpeakers(JSON.parse(savedSpeakers));
      if (savedPaperStyle) setPaperStyle(savedPaperStyle);
    } catch (e) {
      console.error('Error al cargar datos locales', e);
    }

    // Load html2pdf from CDN dynamically to bypass compilation limits
    if (!window.html2pdf) {
      const script = document.createElement('script');
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.async = true;
      script.onload = () => setPdfLibReady(true);
      script.onerror = () => console.error("No se pudo cargar la librería para descargar PDFs.");
      document.body.appendChild(script);
    } else {
      setPdfLibReady(true);
    }
  }, []);

  const downloadDirectPDF = () => {
    if (!window.html2pdf) {
      showToast("Error: El motor de PDF aún se está cargando. Reintente en un segundo.");
      return;
    }

    setPdfGenerating(true);
    setShowPdfGuide(false);
    showToast("Generando tu archivo PDF...");

    const element = printAreaRef.current;
    
    // Configuración robusta de html2pdf
    const opt = {
      margin:       [0.4, 0.4, 0.4, 0.4],
      filename:     exportMode === 'all' ? 'Cuaderno_Asamblea_2026_Completo.pdf' : 'Mis_Apuntes_Asamblea_2026.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { 
        scale: 2, 
        useCORS: true, 
        letterRendering: true,
        scrollY: 0, // Soluciona bug de desplazamiento por scroll
        scrollX: 0
      },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Lanzar renderizado nativo
    window.html2pdf().from(element).set(opt).save()
      .then(() => {
        setPdfGenerating(false);
        showToast("¡PDF Descargado con éxito!");
      })
      .catch((err) => {
        console.error("Error generating PDF:", err);
        setPdfGenerating(false);
        showToast("Error al compilar el PDF.");
      });
  };

  const downloadAsTxt = () => {
    let content = `==================================================\n`;
    content += `  CUADERNO DE APUNTES - ASAMBLEA REGIONAL 2026\n`;
    content += `          "FELICES PARA SIEMPRE"\n`;
    content += `==================================================\n\n`;

    Object.keys(PROGRAM_DATA).forEach(dayKey => {
      const day = PROGRAM_DATA[dayKey];
      content += `--------------------------------------------------\n`;
      content += `${day.dayName.toUpperCase()}: ${day.theme}\n`;
      content += `Texto clave: ${day.text}\n`;
      content += `--------------------------------------------------\n\n`;

      day.talks.forEach(talk => {
        const noteText = notes[talk.id];
        const speakerName = speakers[talk.id];
        if (noteText && noteText.trim().length > 0) {
          content += `Discurso: ${talk.title}\n`;
          if (talk.verse) content += `Lectura bíblica: ${talk.verse}\n`;
          if (speakerName) content += `Orador: ${speakerName}\n`;
          content += `\nApuntes:\n${noteText}\n`;
          content += `\n--------------------------------------------------\n\n`;
        }
      });
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Mis_Apuntes_Asamblea_2026.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('¡Archivo de texto (.txt) descargado!');
  };

  const downloadBackup = () => {
    const dataStr = JSON.stringify({ notes, speakers }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Respaldo_Apuntes_Asamblea_2026.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Copia de seguridad descargada.');
  };

  const importBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.notes) {
          setNotes(parsed.notes);
          localStorage.setItem('jw_2026_binder_notes', JSON.stringify(parsed.notes));
        }
        if (parsed.speakers) {
          setSpeakers(parsed.speakers);
          localStorage.setItem('jw_2026_binder_speakers', JSON.stringify(parsed.speakers));
        }
        showToast('¡Apuntes restaurados con éxito!');
      } catch (err) {
        showToast('Error al importar el archivo.');
      }
    };
    reader.readAsText(file);
  };

  const handleDayChange = (dayKey) => {
    setActiveDay(dayKey);
    setSelectedTalk(PROGRAM_DATA[dayKey].talks[0]);
  };

  const handleTalkSelect = (talk) => {
    setSelectedTalk(talk);
    // Al seleccionar discurso en móvil, pasa automáticamente a la hoja de escribir
    setMobilePage('editor');
  };

  const handleNoteChange = (talkId, text) => {
    const updated = { ...notes, [talkId]: text };
    setNotes(updated);
    localStorage.setItem('jw_2026_binder_notes', JSON.stringify(updated));
    showToast('Guardado automáticamente...');
  };

  const handleSpeakerChange = (talkId, name) => {
    const updated = { ...speakers, [talkId]: name };
    setSpeakers(updated);
    localStorage.setItem('jw_2026_binder_speakers', JSON.stringify(updated));
    showToast('Discursante guardado...');
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2000);
  };

  const injectText = (format) => {
    const textarea = document.getElementById(`editor-${selectedTalk.id}`);
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);

    let formatted = '';
    switch (format) {
      case 'bold': formatted = `**${selected || 'texto'}**`; break;
      case 'italic': formatted = `*${selected || 'texto'}*`; break;
      case 'bullet': formatted = `\n• ${selected || 'punto clave'}`; break;
      case 'verse': formatted = ` [${selected || 'Texto Bíblico'}] `; break;
      default: return;
    }

    const updatedText = text.substring(0, start) + formatted + text.substring(end);
    handleNoteChange(selectedTalk.id, updatedText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + formatted.length, start + formatted.length);
    }, 50);
  };

  const getAIReflection = async (title) => {
    setApiLoading(true);
    setApiError(null);
    try {
      const apiKey = "";
      const systemPrompt = "Eres un instructor bíblico de los Testigos de Jehová. Tu objetivo es redactar un punto de meditación de 3 líneas para un discurso de la asamblea 2026, enfocado en cómo aplicar esta enseñanza para cultivar la felicidad y la paz espiritual.";
      const query = `Proporciona un breve punto de reflexión edificante para el tema: "${title}" de la Asamblea "Felices para siempre".`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: query }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      if (!response.ok) throw new Error('Error al conectar con la guía espiritual.');
      const result = await response.json();
      const reflection = result.candidates?.[0]?.content?.parts?.[0]?.text || "Reflexión no disponible.";

      const currentText = notes[selectedTalk.id] || "";
      const appendStr = currentText ? "\n\n💡 [Idea de Meditación]:\n" : "💡 [Idea de Meditación]:\n";
      handleNoteChange(selectedTalk.id, currentText + appendStr + reflection.trim());
    } catch (err) {
      setApiError("No se pudo conectar con el sistema de reflexión. Reintente.");
    } finally {
      setApiLoading(false);
    }
  };

  const getProgressCount = () => {
    return Object.values(notes).filter(n => n.trim().length > 0).length;
  };

  const confirmReset = () => {
    setNotes({});
    setSpeakers({});
    localStorage.removeItem('jw_2026_binder_notes');
    localStorage.removeItem('jw_2026_binder_speakers');
    setShowResetConfirm(false);
    showToast('¡Se han borrado todos tus apuntes!');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 font-sans flex flex-col justify-between relative overflow-x-hidden">
      
      {/* TEXTURA DE FONDO */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-25 pointer-events-none"></div>

      {/* HEADER DE LA APLICACIÓN */}
      <header className="bg-slate-950 text-white p-3 px-4 shadow-md flex justify-between items-center z-10 print:hidden">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('cover')}>
          <div className="bg-[#4a6b82] text-white p-1 rounded font-serif font-extrabold text-[10px] leading-tight text-center">
            JW<br/>.ORG
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">MI CUADERNO DIGITAL</h1>
            <p className="text-[10px] text-slate-400">Asamblea Regional 2026 • “Felices para siempre”</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentPage !== 'cover' && (
            <>
              <button 
                onClick={() => setCurrentPage('summary')}
                className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 transition ${currentPage === 'summary' ? 'bg-amber-600 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`}
              >
                📖 Ver Libro Completo
              </button>
              <button 
                onClick={() => setShowPdfGuide(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 transition shadow-lg"
                title="Centro de descargas e impresión"
              >
                📥 Descargar PDF / TXT
              </button>
            </>
          )}
          {currentPage !== 'cover' && (
            <button 
              onClick={() => setCurrentPage('cover')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-1.5 rounded text-xs font-bold transition"
            >
              📔 Portada
            </button>
          )}
        </div>
      </header>

      {/* CONTENEDOR CENTRAL */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex items-center justify-center z-10">
        
        {/* VISTA 1: PORTADA */}
        {currentPage === 'cover' && (
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border-4 border-slate-950 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300 print:hidden">
            <div className="relative">
              <SVGIconSet.CoverArt />
              <div className="absolute bottom-10 left-0 right-0 flex justify-center">
                <button
                  onClick={() => setCurrentPage('notebook')}
                  className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-bold px-8 py-3 rounded-full shadow-lg border-2 border-slate-950 hover:brightness-110 active:scale-95 transition flex items-center gap-2 text-sm uppercase tracking-wider"
                >
                  📖 Abrir Mi Cuaderno
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 2: CUADERNO INTERACTIVO ABIERTO */}
        {currentPage === 'notebook' && (
          <div className="w-full flex flex-col items-center">
            
            {/* PESTAÑAS CARPETA */}
            <div className="flex justify-between items-end w-full max-w-5xl px-2 sm:px-4 print:hidden">
              <div className="flex gap-1 overflow-x-auto pb-1 max-w-full">
                <button
                  onClick={() => handleDayChange('viernes')}
                  className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-t-lg transition-all duration-150 shadow-sm whitespace-nowrap ${activeDay === 'viernes' ? 'bg-emerald-600 text-white h-9 -translate-y-1' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  🟢 DÍA 1 (Viernes)
                </button>
                <button
                  onClick={() => handleDayChange('sabado')}
                  className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-t-lg transition-all duration-150 shadow-sm whitespace-nowrap ${activeDay === 'sabado' ? 'bg-amber-600 text-white h-9 -translate-y-1' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  🟡 DÍA 2 (Sábado)
                </button>
                <button
                  onClick={() => handleDayChange('domingo')}
                  className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-t-lg transition-all duration-150 shadow-sm whitespace-nowrap ${activeDay === 'domingo' ? 'bg-sky-600 text-white h-9 -translate-y-1' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                >
                  🔵 DÍA 3 (Domingo)
                </button>
              </div>

              <button 
                onClick={() => setShowPdfGuide(true)}
                className="mb-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition shadow-md whitespace-nowrap hidden sm:flex"
              >
                📥 Descargar (.PDF)
              </button>
            </div>

            {/* REALISTIC BINDER CONTAINER */}
            <div className="w-full max-w-5xl bg-[#4b3525] p-2 sm:p-4 md:p-5 rounded-2xl shadow-2xl border-2 sm:border-4 border-amber-950 relative">
              
              {/* SELECTOR MÓVIL DE HOJAS (Solo visible en pantallas pequeñas) */}
              <div className="md:hidden flex bg-amber-950/60 p-1 rounded-lg mb-2 gap-1 border border-amber-800/50">
                <button
                  onClick={() => setMobilePage('program')}
                  className={`flex-1 py-1.5 text-center text-xs font-bold rounded transition ${mobilePage === 'program' ? 'bg-amber-500 text-slate-950 shadow' : 'text-amber-200 hover:bg-amber-900/50'}`}
                >
                  📋 Ver Programa y Lista
                </button>
                <button
                  onClick={() => setMobilePage('editor')}
                  className={`flex-1 py-1.5 text-center text-xs font-bold rounded transition ${mobilePage === 'editor' ? 'bg-amber-500 text-slate-950 shadow' : 'text-amber-200 hover:bg-amber-900/50'}`}
                >
                  ✏️ Hoja para Escribir
                </button>
              </div>

              <div className="absolute top-0 bottom-0 left-1/2 w-4 bg-gradient-to-r from-stone-900/40 via-stone-950/20 to-stone-900/40 transform -translate-x-1/2 z-20 pointer-events-none hidden md:block"></div>

              <div className="grid md:grid-cols-2 bg-[#fdfaf2] rounded-lg shadow-inner relative overflow-hidden min-h-[500px] md:min-h-[580px] gap-px border border-stone-400">
                <div className="hidden md:flex flex-col justify-around absolute top-6 bottom-6 left-1/2 transform -translate-x-1/2 w-8 z-30 pointer-events-none">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="h-6 w-9 rounded-full border-2 border-stone-400 bg-gradient-to-r from-stone-200 via-stone-400 to-stone-300 shadow-md"></div>
                  ))}
                </div>

                {/* --- PÁGINA IZQUIERDA: PROGRAMA --- */}
                <div className={`${mobilePage === 'program' ? 'block' : 'hidden'} md:block p-3 sm:p-5 border-r border-stone-300 bg-[#faf6ee] flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${PROGRAM_DATA[activeDay].badgeColor}`}>
                        Asamblea 2026 • {PROGRAM_DATA[activeDay].dayName}
                      </span>
                      <span className="text-[11px] text-stone-500 italic font-semibold">Página {activeDay === 'viernes' ? '1' : activeDay === 'sabado' ? '3' : '5'}</span>
                    </div>

                    <div className="mb-3">
                      <h2 className="text-base sm:text-lg font-extrabold text-stone-900 leading-tight">
                        {PROGRAM_DATA[activeDay].theme}
                      </h2>
                      <p className="text-xs text-amber-800 font-semibold mt-1 italic">{PROGRAM_DATA[activeDay].text}</p>
                    </div>

                    <div className="w-full h-20 sm:h-24 mb-3 flex items-center justify-center rounded-lg border border-stone-200 bg-white shadow-inner p-2">
                      <div className="w-16 h-16 sm:w-20 sm:h-20">
                        {activeDay === 'viernes' && <SVGIconSet.SpiritualNeeds />}
                        {activeDay === 'sabado' && <SVGIconSet.Generosity />}
                        {activeDay === 'domingo' && <SVGIconSet.HeavenlyVision />}
                      </div>
                      <div className="ml-3 flex-1 text-left">
                        <h4 className="text-xs font-bold text-stone-800 uppercase">Tema Ilustrado</h4>
                        <p className="text-[10px] sm:text-[11px] text-stone-500 leading-tight">
                          {activeDay === 'viernes' && 'Enfoque en reconocer nuestras necesidades de guía espiritual.'}
                          {activeDay === 'sabado' && 'Dedicación activa a servir y mostrar amor generoso.'}
                          {activeDay === 'domingo' && 'Visualizar la maravillosa recompensa del Reino de Dios.'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[260px] sm:max-h-[220px] overflow-y-auto pr-1">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block border-b border-stone-200 pb-1">
                        Discursos del Día (Toca uno para escribir)
                      </span>
                      <div className="space-y-1">
                        {PROGRAM_DATA[activeDay].talks.map((talk) => {
                          const isSelected = selectedTalk.id === talk.id;
                          const hasNotes = notes[talk.id] && notes[talk.id].trim().length > 0;
                          return (
                            <button
                              key={talk.id}
                              onClick={() => handleTalkSelect(talk)}
                              className={`w-full text-left p-2 rounded text-xs transition flex items-start gap-2 border ${isSelected ? 'bg-amber-950 text-white border-amber-950 shadow' : 'bg-[#fffdf9] text-stone-700 hover:bg-stone-100 border-stone-200'}`}
                            >
                              <div className="mt-0.5 flex-shrink-0">
                                {hasNotes ? (
                                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-bold">✓</span>
                                ) : (
                                  <span className="w-3.5 h-3.5 rounded-full bg-stone-300 text-stone-500 flex items-center justify-center text-[9px] font-bold">•</span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-bold truncate leading-tight">{talk.title}</p>
                                <span className="text-[9px] opacity-75">{talk.time} {talk.verse && `• ${talk.verse}`}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-[10px] text-stone-400 pt-2 border-t border-stone-200 mt-2">
                    Toca cualquier discurso para abrir directamente su hoja de notas.
                  </div>
                </div>

                {/* --- PÁGINA DERECHA: APUNTES --- */}
                <div className={`${mobilePage === 'editor' ? 'block' : 'hidden'} md:block p-3 sm:p-5 bg-white flex flex-col justify-between`}>
                  <div>
                    <div className="flex justify-between items-start mb-2 border-b border-stone-100 pb-2">
                      <div className="flex-1">
                        <span className="text-[9px] uppercase font-bold text-amber-800">HOJA DE APUNTES</span>
                        <h3 className="font-bold text-stone-900 text-xs sm:text-sm mt-0.5 leading-snug">
                          {selectedTalk.title}
                        </h3>
                        {selectedTalk.verse && (
                          <span className="text-xs text-indigo-600 font-medium">Lectura: {selectedTalk.verse}</span>
                        )}
                      </div>
                      <span className="text-[11px] text-stone-400 italic">Página {activeDay === 'viernes' ? '2' : activeDay === 'sabado' ? '4' : '6'}</span>
                    </div>

                    <div className="flex items-center gap-2 mb-2 bg-stone-50 p-1.5 rounded border border-stone-200">
                      <span className="text-[10px] font-extrabold text-stone-600 uppercase">Orador:</span>
                      <input
                        type="text"
                        placeholder="Escribe el nombre del discursante..."
                        value={speakers[selectedTalk.id] || ''}
                        onChange={(e) => handleSpeakerChange(selectedTalk.id, e.target.value)}
                        className="bg-transparent border-none text-xs w-full focus:outline-none focus:ring-0 p-0 text-stone-800 font-medium"
                      />
                    </div>

                    <div className="flex flex-wrap justify-between items-center gap-1 mb-2 bg-stone-100 p-1 rounded">
                      <div className="flex gap-1">
                        <button onClick={() => injectText('bold')} className="bg-white hover:bg-stone-200 px-2 py-0.5 rounded text-xs font-bold">B</button>
                        <button onClick={() => injectText('italic')} className="bg-white hover:bg-stone-200 px-2 py-0.5 rounded text-xs italic">I</button>
                        <button onClick={() => injectText('bullet')} className="bg-white hover:bg-stone-200 px-2 py-0.5 rounded text-xs">• Lista</button>
                        <button onClick={() => injectText('verse')} className="bg-white hover:bg-stone-200 px-1.5 py-0.5 rounded text-[10px]">[Texto]</button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => getAIReflection(selectedTalk.title)}
                          disabled={apiLoading}
                          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-[10px] px-2 py-0.5 rounded font-bold transition flex items-center gap-1"
                        >
                          {apiLoading ? 'Cargando...' : '✨ Apoyo inteligente'}
                        </button>
                      </div>
                    </div>

                    {apiError && (
                      <div className="bg-red-50 text-red-700 text-[10px] p-1 mb-1 rounded text-center">{apiError}</div>
                    )}

                    <div className="relative border border-stone-200 rounded overflow-hidden">
                      {paperStyle === 'ruled' && (
                        <div className="absolute top-0 bottom-0 left-7 sm:left-8 w-px bg-red-300 pointer-events-none"></div>
                      )}
                      
                      <textarea
                        id={`editor-${selectedTalk.id}`}
                        placeholder="Escribe tus notas, apuntes bíblicos o ideas prácticas aquí..."
                        value={notes[selectedTalk.id] || ''}
                        onChange={(e) => handleNoteChange(selectedTalk.id, e.target.value)}
                        className={`w-full min-h-[350px] sm:min-h-[280px] md:min-h-[230px] max-h-[500px] p-3 focus:outline-none resize-y leading-loose transition-all duration-150
                          ${fontSize === 'sm' ? 'text-xs' : fontSize === 'base' ? 'text-sm' : fontSize === 'lg' ? 'text-base' : 'text-lg'}
                          ${paperStyle === 'ruled' ? 'bg-[#fcfbf7] bg-[linear-gradient(#e5e7eb_1px,_transparent_1px)] bg-[size:100%_2rem] pl-8 sm:pl-10' : paperStyle === 'grid' ? 'bg-[#fcfbf7] bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),_linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pl-4' : 'bg-[#fffdfa] pl-4'}`}
                      />
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-stone-200 flex justify-between items-center text-[11px] text-stone-500">
                    <div className="flex gap-2">
                      <span>Papel:</span>
                      <button onClick={() => setPaperStyle('ruled')} className={`underline ${paperStyle === 'ruled' && 'font-bold text-amber-800'}`}>Renglón</button>
                      <button onClick={() => setPaperStyle('grid')} className={`underline ${paperStyle === 'grid' && 'font-bold text-amber-800'}`}>Cuadrícula</button>
                      <button onClick={() => setPaperStyle('blank')} className={`underline ${paperStyle === 'blank' && 'font-bold text-amber-800'}`}>Blanco</button>
                    </div>

                    <div className="flex gap-2">
                      <span>Letra:</span>
                      <button onClick={() => setFontSize('sm')} className={`${fontSize === 'sm' && 'font-bold text-amber-800'}`}>P</button>
                      <button onClick={() => setFontSize('base')} className={`${fontSize === 'base' && 'font-bold text-amber-800'}`}>N</button>
                      <button onClick={() => setFontSize('lg')} className={`${fontSize === 'lg' && 'font-bold text-amber-800'}`}>G</button>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            <div className="mt-4 text-center text-xs text-slate-300 flex flex-wrap justify-center items-center gap-4 bg-slate-950 px-4 py-2 rounded-full border border-slate-800 shadow-lg">
              <span>📝 Apuntes completados: <strong>{getProgressCount()}</strong> discursos</span>
              <span>•</span>
              <span>💾 Se guarda automáticamente al escribir</span>
              <span>•</span>
              <button 
                onClick={() => setShowResetConfirm(true)}
                className="text-red-400 hover:text-red-300 font-bold underline cursor-pointer"
              >
                Limpiar todo
              </button>
            </div>

          </div>
        )}

        {/* VISTA 3: VISTA COMPLETA DEL LIBRO (PANTALLA) */}
        {currentPage === 'summary' && (
          <div className="w-full max-w-4xl bg-white p-6 sm:p-10 rounded-xl shadow-2xl border border-stone-300">
            <div className="border-b-4 border-slate-900 pb-4 mb-6 flex justify-between items-end">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-amber-700">Informe de Asamblea Regional 2026</span>
                <h1 className="text-3xl font-black text-slate-950 font-serif leading-tight">CUADERNO DE APUNTES COMPLETO</h1>
                <p className="text-sm text-slate-500">Tema: <strong className="text-slate-800 font-bold">“Felices para siempre”</strong></p>
              </div>
              <div className="text-right flex flex-col items-end">
                <div className="bg-[#4a6b82] text-white p-1.5 rounded font-serif font-extrabold text-[12px] leading-tight text-center w-16 mb-2">
                  JW<br/>.ORG
                </div>
                <button 
                  onClick={() => setShowPdfGuide(true)}
                  className="bg-[#1e293b] hover:bg-slate-800 text-white px-3 py-1.5 rounded text-xs font-bold transition flex items-center gap-1 shadow print:hidden"
                >
                  📥 Descargar PDF Directo
                </button>
              </div>
            </div>

            {Object.keys(PROGRAM_DATA).map((dayKey) => {
              const day = PROGRAM_DATA[dayKey];
              const dayHasNotes = day.talks.some(talk => notes[talk.id] && notes[talk.id].trim().length > 0);

              if (!dayHasNotes) return null;

              return (
                <div key={dayKey} className="space-y-6 mb-10 border-b border-stone-200 pb-8">
                  <div className="bg-slate-100 p-3 rounded flex justify-between items-center">
                    <h2 className="text-lg font-bold text-slate-900">{day.dayName}</h2>
                    <span className="text-xs text-slate-600 italic font-medium">{day.theme}</span>
                  </div>

                  {day.talks.map((talk) => {
                    const noteText = notes[talk.id];
                    const speakerName = speakers[talk.id];
                    if (!noteText || noteText.trim().length === 0) return null;

                    return (
                      <div key={talk.id} className="pl-4 border-l-4 border-amber-600 py-1">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="font-bold text-slate-800 text-sm">{talk.title} {talk.verse && <span className="text-indigo-600 font-semibold">({talk.verse})</span>}</h3>
                          {speakerName && (
                            <span className="text-xs font-semibold bg-stone-200 text-stone-800 px-2 py-0.5 rounded">
                              Discursante: {speakerName}
                            </span>
                          )}
                        </div>
                        <p className="text-stone-700 text-xs sm:text-sm mt-2 whitespace-pre-line leading-relaxed">
                          {noteText}
                        </p>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {Object.keys(notes).filter(n => n.trim().length > 0).length === 0 && (
              <div className="text-center py-16 text-stone-500">
                <p className="text-sm">No has completado ningún apunte aún. Regresa al cuaderno interactivo para comenzar a redactar.</p>
                <button
                  onClick={() => setCurrentPage('notebook')}
                  className="mt-4 bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 py-2 rounded-lg text-xs font-bold transition"
                >
                  Ir al Cuaderno
                </button>
              </div>
            )}
          </div>
        )}

      </div>

      {/* --- MODELO DE IMPRESIÓN EXCLUSIVO PARA GENERACIÓN DEL PDF --- */}
      {/* Se ha posicionado a un costado absoluto de forma que el renderizador de html2pdf trabaje perfectamente en el DOM */}
      <div style={{ position: 'absolute', left: '-9999px', top: '0px', width: '794px', height: 'auto', overflow: 'visible', zIndex: -1000, background: 'white' }}>
        <div ref={printAreaRef} className="w-[794px] bg-white p-8 text-slate-900 space-y-6 font-sans">
          
          {/* Portada en PDF */}
          <div className="h-[1050px] flex flex-col justify-between items-center border-4 border-amber-800 p-12 text-center rounded-lg relative bg-slate-50">
            <div className="text-center space-y-4 pt-16">
              <div className="bg-[#4a6b82] text-white p-3 rounded font-serif font-extrabold text-2xl leading-tight text-center w-24 mx-auto shadow-md">
                JW<br/>.ORG
              </div>
              <h2 className="text-amber-800 text-sm font-black tracking-widest uppercase mt-4">ASAMBLEA REGIONAL</h2>
              <h1 className="text-6xl font-serif font-black text-slate-900 leading-none">“Felices<br/>para siempre”</h1>
              <p className="text-slate-500 text-lg italic mt-4">Cuaderno de Apuntes Personal de la Asamblea 2026</p>
            </div>

            <div className="w-48 h-48 my-8 text-amber-700 opacity-90">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <path d="M 60 20 Q 60 50 52 35 Q 60 48 68 60" fill="none" stroke="currentColor" strokeWidth="4.5" />
                <path d="M 52 45 Q 38 35 42 25 Q 52 30 52 45 Z" fill="currentColor" />
                <path d="M 62 55 Q 78 45 72 35 Q 62 40 62 55 Z" fill="currentColor" />
                <path d="M 40 80 Q 60 95 80 80" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </div>

            <div className="text-center space-y-2 pb-12">
              <div className="border-t border-slate-300 w-48 mx-auto my-3"></div>
              <p className="text-sm text-slate-600 font-bold">PROPIEDAD DE:</p>
              <p className="text-lg text-slate-800 font-serif font-extrabold tracking-wider border-b border-dashed border-slate-400 w-64 h-8 mx-auto"></p>
            </div>
            
            {/* Page break marker for html2pdf */}
            <div className="html2pdf__page-break"></div>
          </div>

          {/* Páginas interiores del PDF */}
          {Object.keys(PROGRAM_DATA).map((dayKey) => {
            const day = PROGRAM_DATA[dayKey];
            
            // Si el modo de exportación es 'notes-only' y el día no tiene notas escritas, omitir
            const hasNotes = day.talks.some(talk => notes[talk.id] && notes[talk.id].trim().length > 0);
            if (exportMode === 'notes-only' && !hasNotes) return null;

            return (
              <div key={dayKey} className="space-y-8 py-4">
                
                {/* Cabecera del Día */}
                <div className="border-b-4 border-amber-800 pb-3 flex justify-between items-end">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-amber-800 font-black">{day.dayName.toUpperCase()}</span>
                    <h2 className="text-2xl font-serif font-bold text-slate-900 leading-tight">{day.theme}</h2>
                    <p className="text-xs text-slate-500 mt-1">Texto clave: {day.text}</p>
                  </div>
                  <div className="text-right text-xs text-slate-400 italic">Asamblea Regional 2026</div>
                </div>

                {/* Discursos del día en PDF */}
                <div className="space-y-6">
                  {day.talks.map((talk) => {
                    const noteText = notes[talk.id];
                    const speakerName = speakers[talk.id];
                    
                    // Si el modo es 'notes-only' y no tiene notas, omitir
                    if (exportMode === 'notes-only' && (!noteText || noteText.trim().length === 0)) return null;

                    return (
                      <div key={talk.id} className="p-4 bg-slate-50/50 rounded border border-slate-200 space-y-2 break-inside-avoid">
                        <div className="flex justify-between items-start gap-4 border-b border-slate-200 pb-1.5">
                          <div>
                            <h3 className="font-serif font-bold text-sm text-slate-900">{talk.title}</h3>
                            <span className="text-[10px] text-indigo-600 font-bold tracking-wide">
                              {talk.time} {talk.verse && `• ${talk.verse}`}
                            </span>
                          </div>
                          {speakerName && (
                            <span className="text-xs bg-slate-200 px-2 py-0.5 rounded font-bold text-slate-700">
                              Orador: {speakerName}
                            </span>
                          )}
                        </div>
                        
                        {/* Render notes preserving formatting o con renglones de cuaderno vacíos si el modo es 'all' */}
                        <RenderFormattedNotes text={noteText} isPdf={true} />
                      </div>
                    );
                  })}
                </div>

                <div className="html2pdf__page-break"></div>
              </div>
            );
          })}

        </div>
      </div>

      {/* --- CENTRO DE DESCARGAS Y EXPORTACIÓN --- */}
      {showPdfGuide && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 print:hidden">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-start border-b pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📥</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Descarga de Apuntes Directa</h3>
                  <p className="text-xs text-slate-500">Genera y descarga tus apuntes de forma inmediata en tu equipo</p>
                </div>
              </div>
              <button 
                onClick={() => setShowPdfGuide(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 my-4">
              
              {/* CONFIGURACIÓN DE MODO EXPORTAR */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <span className="font-bold text-slate-700 block mb-2">📋 Configuración para el archivo PDF:</span>
                <div className="space-y-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input 
                      type="radio" 
                      name="exportMode" 
                      value="all" 
                      checked={exportMode === 'all'} 
                      onChange={() => setExportMode('all')}
                      className="mt-0.5"
                    />
                    <div>
                      <strong className="text-slate-800">Cuaderno Completo (Recomendado)</strong>
                      <p className="text-[10px] text-slate-500">Exporta los 3 días completos. Los discursos vacíos incluirán renglones para escribir a mano.</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input 
                      type="radio" 
                      name="exportMode" 
                      value="notes-only" 
                      checked={exportMode === 'notes-only'} 
                      onChange={() => setExportMode('notes-only')}
                      className="mt-0.5"
                    />
                    <div>
                      <strong className="text-slate-800">Solo mis apuntes escritos</strong>
                      <p className="text-[10px] text-slate-500">Exporta únicamente los temas donde hayas redactado contenido.</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Opción 1: Descargar archivo PDF directo */}
              <div className="p-3 border rounded-xl bg-indigo-50 border-indigo-200 hover:bg-indigo-100/50 transition flex items-start gap-3">
                <div className="text-3xl mt-0.5">📂</div>
                <div className="flex-1">
                  <h4 className="font-bold text-indigo-950 text-xs sm:text-sm flex items-center gap-2">
                    Descargar en Archivo PDF Directo
                    <span className="bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold font-sans">NUEVO</span>
                  </h4>
                  <p className="text-[11px] text-indigo-800 leading-tight mt-0.5">
                    Nuestra tecnología convierte directamente tus notas a un archivo PDF diseñado profesionalmente y lo descarga al instante sin depender de la ventana de impresión.
                  </p>
                  <button
                    onClick={downloadDirectPDF}
                    disabled={pdfGenerating}
                    className="mt-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-xs font-bold px-4 py-1.5 rounded shadow-md flex items-center gap-1"
                  >
                    {pdfGenerating ? 'Procesando Documento...' : 'Descargar PDF Directo'}
                  </button>
                </div>
              </div>

              {/* Opción 2: Descargar archivo TXT inmediato */}
              <div className="p-3 border rounded-xl bg-emerald-50 border-emerald-200 hover:bg-emerald-100/50 transition flex items-start gap-3">
                <div className="text-3xl mt-0.5">📄</div>
                <div className="flex-1">
                  <h4 className="font-bold text-emerald-950 text-xs sm:text-sm">Descargar como Bloc de Notas (.txt)</h4>
                  <p className="text-[11px] text-emerald-800 leading-tight mt-0.5">
                    Descarga rápida e inmediata en un formato de texto compatible con cualquier teléfono celular, tablet o computadora.
                  </p>
                  <button
                    onClick={downloadAsTxt}
                    className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded shadow"
                  >
                    Descargar archivo TXT ahora
                  </button>
                </div>
              </div>

              {/* Opción 3: Copia de Seguridad */}
              <div className="p-3 border rounded-xl bg-amber-50 border-amber-200 hover:bg-amber-100/50 transition flex items-start gap-3">
                <div className="text-3xl mt-0.5">💾</div>
                <div className="flex-1">
                  <h4 className="font-bold text-amber-950 text-xs sm:text-sm">Respaldar / Restaurar datos</h4>
                  <p className="text-[11px] text-amber-800 leading-tight mt-0.5">
                    Exporta un archivo JSON de respaldo para poder cargar tus notas en otros navegadores o teléfonos.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={downloadBackup}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold px-2 py-1 rounded shadow"
                    >
                      Exportar Copia (.json)
                    </button>
                    <label className="bg-slate-700 hover:bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded shadow cursor-pointer text-center">
                      Importar Copia
                      <input
                        type="file"
                        accept=".json"
                        onChange={importBackup}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

            </div>

            <div className="flex gap-3 mt-6 border-t pt-4">
              <button
                onClick={() => setShowPdfGuide(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs transition text-center"
              >
                Cerrar Ventana
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- CONFIRMACIÓN DE REINICIO --- */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 print:hidden">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-red-100">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl mx-auto">
                ⚠️
              </div>
              <h3 className="font-bold text-slate-900 text-base">¿Borrar todos tus apuntes?</h3>
              <p className="text-xs text-slate-500">
                Esta acción borrará permanentemente todos los apuntes de los 3 días de asamblea guardados en tu navegador. Esta acción no se puede deshacer.
              </p>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-lg text-xs transition"
              >
                Cancelar
              </button>
              <button
                onClick={confirmReset}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg text-xs transition"
              >
                Sí, borrar todo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST FLOTANTE */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-slate-950 text-emerald-400 text-xs px-3 py-2 rounded shadow-2xl flex items-center gap-2 border border-slate-800 animate-bounce print:hidden z-50">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      {/* PIE DE PÁGINA */}
      <footer className="bg-slate-950 text-slate-500 py-4 text-center text-[10px] print:hidden">
        <p>Estudio de la Biblia • Asamblea Regional 2026 • “Felices para siempre”</p>
      </footer>
    </div>
  );
}
