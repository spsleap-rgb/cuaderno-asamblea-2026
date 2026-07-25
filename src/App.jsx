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
      { id: 'v1', time: '9:20 AM', title: 'Video musical y cántico 160 con oración' },
      { id: 'v2', time: '9:40 AM', title: 'Discurso del Presidente: ¿Es realista la idea de ser felices para siempre?', verse: 'Salmo 16:11; 100:2' },
      { id: 'v3', time: '10:10 AM', title: 'Producción audiovisual: Las buenas noticias según Jesús - Episodio 4 "Para eso he venido"', verse: 'Mateo 4:23-25; 8:1-4, 14-17; 9:1-17; 12:1-21; Marcos 1:21-3:19; Lucas 4:31-44; 5:12-6:16; Juan 5:1-47' },
      { id: 'v4', time: '11:05 AM', title: 'Cántico 17 y anuncios' },
      
      // Serie de Discursos 1 - Viernes Mañana
      { id: 'v5_1', time: '11:15 AM', title: 'Serie de discursos: ¡Las profecías sobre el Mesías se cumplieron! — "Él mismo tomó nuestras enfermedades"', verse: 'Mateo 8:16, 17; Salmo 32:1, 2; Isaías 53:4, 5', isSeries: true, seriesTitle: '¡Las profecías sobre el Mesías se cumplieron!' },
      { id: 'v5_2', time: '11:30 AM', title: 'Serie de discursos: ¡Las profecías sobre el Mesías se cumplieron! — "No discutirá"', verse: 'Mateo 12:15-21; Isaías 42:1-4', isSeries: true, seriesTitle: '¡Las profecías sobre el Mesías se cumplieron!' },
      { id: 'v5_3', time: '11:50 AM', title: 'Serie de discursos: ¡Las profecías sobre el Mesías se cumplieron! — "Nunca les hablaba sin utilizar alguna comparación"', verse: 'Mateo 13:34, 35; Salmo 78:2', isSeries: true, seriesTitle: '¡Las profecías sobre el Mesías se cumplieron!' },
      
      { id: 'v6', time: '12:10 PM', title: 'Cántico 14 e intermedio' },
      { id: 'v7', time: '1:35 PM', title: 'Video musical y cántico 23' },
      { id: 'v8', time: '1:50 PM', title: '¿Qué enseñó Jesús sobre el sábado?', verse: 'Mateo 12:1-14; Juan 5:1-17' },
      
      // Serie de Discursos 2 - Viernes Tarde
      { id: 'v9_1', time: '2:10 PM', title: 'Serie de discursos: Imitemos a los que sirvieron a Jesús — Los apóstoles', verse: 'Lucas 6:13, 15, 16', isSeries: true, seriesTitle: 'Imitemos a los que sirvieron a Jesús' },
      { id: 'v9_2', time: '2:30 PM', title: 'Serie de discursos: Imitemos a los que sirvieron a Jesús — Muchas mujeres', verse: 'Mateo 27:55; Marcos 15:40; Lucas 8:1-3', isSeries: true, seriesTitle: 'Imitemos a los que sirvieron a Jesús' },
      
      { id: 'v10', time: '2:50 PM', title: 'Cántico 76 y anuncios' },
      { id: 'v11', time: '3:00 PM', title: '“Felices los que lavan sus túnicas largas”', verse: 'Apocalipsis 7:9, 10, 13-15; 22:14; Juan 5:24-29' },
      { id: 'v12', time: '3:30 PM', title: 'Cántico 155 y oración de conclusión' }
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
      { id: 's1', time: '9:20 AM', title: 'Video musical y cántico 111 con oración' },
      { id: 's2', time: '9:40 AM', title: '“Él tomó la palabra y se puso a enseñarles”', verse: 'Mateo 5:1, 2' },
      { id: 's3', time: '9:50 AM', title: 'Producción audiovisual: Las buenas noticias según Jesús - Episodio 5 "Impactados con su manera de enseñar"', verse: 'Mateo 5:3-7:29; Lucas 6:17-49' },
      { id: 's4', time: '10:25 AM', title: 'Cántico 89 y anuncios' },
      { id: 's5', time: '10:35 AM', title: 'Cuatro enemigos de la felicidad', verse: 'Lucas 6:24-26' },
      { id: 's6', time: '10:50 AM', title: '¿Puede ver el principio detrás de la ley?', verse: 'Mateo 5:17-48' },
      
      // Serie de Discursos 1 - Sábado Mañana
      { id: 's7_1', time: '11:15 AM', title: 'Serie de discursos: Lecciones sobre la tierra en la que vivió Jesús — La sal y la luz', verse: 'Mateo 5:13-16', isSeries: true, seriesTitle: 'Lecciones sobre la tierra en la que vivió Jesús' },
      { id: 's7_2', time: '11:28 AM', title: 'Serie de discursos: Lecciones sobre la tierra en la que vivió Jesús — Las plantas y los animales', verse: 'Génesis 1:28, 29; Mateo 6:19, 26, 28; 7:6, 10, 15, 16', isSeries: true, seriesTitle: 'Lecciones sobre la tierra en la que vivió Jesús' },
      
      { id: 's8', time: '11:40 AM', title: 'Discurso de Bautismo: “Tu Padre, que mira en secreto, te lo pagará”', verse: 'Mateo 6:6' },
      { id: 's9', time: '12:10 PM', title: 'Cántico 51 e intermedio' },
      { id: 's10', time: '1:35 PM', title: 'Video musical y cántico 125' },
      
      // Serie de Discursos 2 - Sábado Tarde (Las Bienaventuranzas)
      { id: 's11_1', time: '1:50 PM', title: 'Serie: Felices... los que reconocen sus necesidades espirituales', verse: 'Mateo 5:3', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_2', time: '2:00 PM', title: 'Serie: Felices... los que se lamentan', verse: 'Mateo 5:4', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_3', time: '2:10 PM', title: 'Serie: Felices... los que son apacibles', verse: 'Mateo 5:5', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_4', time: '2:20 PM', title: 'Serie: Felices... los que tienen hambre y sed de justicia', verse: 'Mateo 5:6', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_5', time: '2:30 PM', title: 'Serie: Felices... los que son misericordiosos', verse: 'Mateo 5:7', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_6', time: '2:40 PM', title: 'Serie: Felices... los que tienen un corazón puro', verse: 'Mateo 5:8', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_7', time: '2:50 PM', title: 'Serie: Felices... los que fomentan la paz', verse: 'Mateo 5:9', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_8', time: '3:00 PM', title: 'Serie: Felices... los que han sido perseguidos por causa de la justicia', verse: 'Mateo 5:10', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      { id: 's11_9', time: '3:10 PM', title: 'Serie: Felices... ustedes cuando la gente los insulte', verse: 'Mateo 5:11, 12', isSeries: true, seriesTitle: 'Serie de discursos: Felices...' },
      
      { id: 's12', time: '3:20 PM', title: 'Cántico 81 y anuncios' },
      { id: 's13', time: '3:30 PM', title: '¿Por qué se angustian?', verse: 'Mateo 6:19-33' },
      { id: 's14', time: '3:55 PM', title: '“Entren por la puerta angosta”', verse: 'Mateo 7:1-5, 12-14, 16-18, 24-27' },
      { id: 's15', time: '4:30 PM', title: 'Cántico 21 y oración de conclusión' }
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
      { id: 'd1', time: '9:20 AM', title: 'Video musical y cántico 68 con oración' },
      
      // Serie de Discursos - Domingo Mañana
      { id: 'd2_1', time: '9:40 AM', title: 'Serie de discursos: Lecciones de las comparaciones de Jesús — Los cuatro tipos de terreno', verse: 'Mateo 13:18-23', isSeries: true, seriesTitle: 'Lecciones de las comparaciones de Jesús' },
      { id: 'd2_2', time: '9:55 AM', title: 'Serie de discursos: Lecciones de las comparaciones de Jesús — El trigo y la mala hierba', verse: 'Mateo 13:24-30', isSeries: true, seriesTitle: 'Lecciones de las comparaciones de Jesús' },
      { id: 'd2_3', time: '10:10 AM', title: 'Serie de discursos: Lecciones de las comparaciones de Jesús — El grano de mostaza', verse: 'Mateo 13:31, 32', isSeries: true, seriesTitle: 'Lecciones de las comparaciones de Jesús' },
      { id: 'd2_4', time: '10:25 AM', title: 'Serie de discursos: Lecciones de las comparaciones de Jesús — La levadura', verse: 'Mateo 13:33', isSeries: true, seriesTitle: 'Lecciones de las comparaciones de Jesús' },
      { id: 'd2_5', time: '10:40 AM', title: 'Serie de discursos: Lecciones de las comparaciones de Jesús — La red de pesca', verse: 'Mateo 13:47-50', isSeries: true, seriesTitle: 'Lecciones de las comparaciones de Jesús' },
      
      { id: 'd3', time: '11:00 AM', title: 'Cántico 64 y anuncios' },
      { id: 'd4', time: '11:10 AM', title: 'Discurso Público: ¿Ha encontrado el tesoro?', verse: 'Mateo 13:44-46' },
      { id: 'd5', time: '11:40 AM', title: 'Resumen de La Atalaya' },
      { id: 'd6', time: '12:10 PM', title: 'Cántico 140 e intermedio' },
      { id: 'd7', time: '1:35 PM', title: 'Video musical y cántico 108' },
      { id: 'd8', time: '1:50 PM', title: 'Producción audiovisual: Las buenas noticias según Jesús - Episodio 6 "¿Eres tú el que tiene que venir?"', verse: 'Mateo 8:5-13; 11:2-30; 12:22-13:53; Marcos 3:19-4:34; Lucas 7:1-8:21' },
      { id: 'd9', time: '2:35 PM', title: 'Cántico 120 y anuncios' },
      { id: 'd10', time: '2:45 PM', title: '¿Qué hemos aprendido?' },
      { id: 'd11', time: '2:55 PM', title: '“Felices los ojos de ustedes, que ven”', verse: 'Mateo 7:1-5; 13:16, 17; Lucas 6:46-49; 10:21; Juan 17:6; Santiago 1:22-25' },
      { id: 'd12', time: '3:45 PM', title: 'Cántico 163 y oración de conclusión' }
    ]
  }
};

const SVGIconSet = {
  CoverArt: () => (
    <div className="w-full h-80 bg-gradient-to-br from-amber-800 via-amber-900 to-slate-950 p-6 flex flex-col justify-between text-white relative overflow-hidden shadow-inner">
      <div className="absolute -right-12 -bottom-12 w-56 h-56 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -left-12 -top-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex justify-between items-start z-10">
        <span className="bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
          Asamblea Regional 2026
        </span>
        <div className="bg-[#4a6b82] text-white p-1.5 rounded font-serif font-extrabold text-[11px] leading-tight text-center shadow-md">
          JW<br/>.ORG
        </div>
      </div>

      <div className="z-10 my-4 space-y-2">
        <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest block">Cuaderno de Apuntes</span>
        <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-amber-100 drop-shadow-md leading-none">
          “Felices<br/>para siempre”
        </h2>
        <p className="text-xs text-amber-200/80 font-medium pt-1">
          Guía interactiva para discursos y meditación personal
        </p>
      </div>

      <div className="z-10 text-[10px] text-amber-300/80 italic border-t border-amber-500/30 pt-2 flex justify-between items-center">
        <span>Mateo 5:3 • Hechos 20:35 • Mateo 13:16</span>
        <span className="font-bold font-sans bg-amber-500/30 px-2 py-0.5 rounded text-amber-200">2026</span>
      </div>
    </div>
  ),
  SpiritualNeeds: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-600 fill-current">
      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="5" opacity="0.2"/>
      <path d="M50 18 C38 32 28 48 28 62 A22 22 0 0 0 72 62 C72 48 62 32 50 18 Z" fill="currentColor"/>
    </svg>
  ),
  Generosity: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-amber-600 fill-current">
      <path d="M50 18 L61 38 L84 42 L67 58 L71 81 L50 70 L29 81 L33 58 L16 42 L39 38 Z" fill="currentColor"/>
    </svg>
  ),
  HeavenlyVision: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-sky-600 fill-current">
      <path d="M50 18 A32 32 0 0 1 82 50 A32 32 0 0 1 50 82 A32 32 0 0 1 18 50 A32 32 0 0 1 50 18 Z" fill="none" stroke="currentColor" strokeWidth="7"/>
      <circle cx="50" cy="50" r="16" fill="currentColor"/>
    </svg>
  )
};

const RenderFormattedNotes = ({ text, isPdf = false }) => {
  if (!text || text.trim() === '') {
    if (isPdf) {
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
        
        const parts = cleanLine.split(/(==(?:yellow|green|blue|pink|orange):.*?==|\*\*.*?\*\*|\[.*?\])/g);
        const renderedParts = parts.map((part, pIdx) => {
          if (part.startsWith('==') && part.endsWith('==')) {
            const inner = part.slice(2, -2);
            const colorMatch = inner.match(/^(yellow|green|blue|pink|orange):(.*)$/);
            if (colorMatch) {
              const [, color, content] = colorMatch;
              const colorClasses = {
                yellow: 'bg-yellow-200 text-yellow-950 px-1 rounded',
                green: 'bg-emerald-200 text-emerald-950 px-1 rounded',
                blue: 'bg-sky-200 text-sky-950 px-1 rounded',
                pink: 'bg-pink-200 text-pink-950 px-1 rounded',
                orange: 'bg-amber-200 text-amber-950 px-1 rounded'
              };
              return <mark key={pIdx} className={colorClasses[color] || 'bg-yellow-200 px-1 rounded'}>{content}</mark>;
            }
          }
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={pIdx} className="font-bold">{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('[') && part.endsWith(']')) {
            return <span key={pIdx} className="text-indigo-600 font-semibold px-0.5">{part}</span>;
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
  const [fontSize, setFontSize] = useState('base'); // 'sm', 'base', 'lg', 'xl', '2xl'
  const [fontFamily, setFontFamily] = useState('roboto'); // 'roboto', 'sans', 'serif', 'mono', 'handwriting'
  const [toastMessage, setToastMessage] = useState('');
  
  const [mobilePage, setMobilePage] = useState('editor'); // 'program' o 'editor'
  
  const [exportMode, setExportMode] = useState('all');
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  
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
      const savedFontFamily = localStorage.getItem('jw_2026_binder_font');
      const savedFontSize = localStorage.getItem('jw_2026_binder_font_size');
      if (savedNotes) setNotes(JSON.parse(savedNotes));
      if (savedSpeakers) setSpeakers(JSON.parse(savedSpeakers));
      if (savedPaperStyle) setPaperStyle(savedPaperStyle);
      if (savedFontFamily) setFontFamily(savedFontFamily);
      if (savedFontSize) setFontSize(savedFontSize);
    } catch (e) {
      console.error('Error al cargar datos locales', e);
    }

    if (!window.html2pdf) {
      const script = document.createElement('script');
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.async = true;
      script.onload = () => setPdfLibReady(true);
      script.onerror = () => console.error("No se pudo cargar html2pdf.");
      document.body.appendChild(script);
    } else {
      setPdfLibReady(true);
    }
  }, []);

  const changeFontFamily = (family) => {
    setFontFamily(family);
    localStorage.setItem('jw_2026_binder_font', family);
    showToast(`Fuente: ${family.toUpperCase()}`);
  };

  const changeFontSize = (size) => {
    setFontSize(size);
    localStorage.setItem('jw_2026_binder_font_size', size);
  };

  const injectText = (format, color = 'yellow') => {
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
      case 'highlight': formatted = `==${color}:${selected || 'texto resaltado'}==`; break;
      default: return;
    }

    const updatedText = text.substring(0, start) + formatted + text.substring(end);
    handleNoteChange(selectedTalk.id, updatedText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + formatted.length, start + formatted.length);
    }, 50);
  };

  const downloadDirectPDF = () => {
    if (!window.html2pdf) {
      showToast("Cargando motor de PDF, intenta en un momento...");
      return;
    }

    setPdfGenerating(true);
    setShowPdfGuide(false);
    showToast("Generando archivo PDF...");

    const element = printAreaRef.current;
    
    const opt = {
      margin:       [0.4, 0.4, 0.4, 0.4],
      filename:     exportMode === 'all' ? 'Cuaderno_Asamblea_2026_Completo.pdf' : 'Mis_Apuntes_Asamblea_2026.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { 
        scale: 2, 
        useCORS: true, 
        letterRendering: true,
        scrollY: 0,
        scrollX: 0
      },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    window.html2pdf().from(element).set(opt).save()
      .then(() => {
        setPdfGenerating(false);
        showToast("¡PDF descargado con éxito!");
      })
      .catch((err) => {
        console.error("Error al generar el PDF:", err);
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

      if (!response.ok) throw new Error('Error de conexión.');
      const result = await response.json();
      const reflection = result.candidates?.[0]?.content?.parts?.[0]?.text || "Reflexión no disponible.";

      const currentText = notes[selectedTalk.id] || "";
      const appendStr = currentText ? "\n\n💡 [Idea de Meditación]:\n" : "💡 [Idea de Meditación]:\n";
      handleNoteChange(selectedTalk.id, currentText + appendStr + reflection.trim());
    } catch (err) {
      setApiError("No se pudo conectar para obtener la meditación. Intenta de nuevo.");
    } finally {
      setApiLoading(false);
    }
  };

  const getProgressCount = () => {
    return Object.values(notes).filter(n => n && n.trim().length > 0).length;
  };

  const confirmReset = () => {
    setNotes({});
    setSpeakers({});
    localStorage.removeItem('jw_2026_binder_notes');
    localStorage.removeItem('jw_2026_binder_speakers');
    setShowResetConfirm(false);
    showToast('¡Se han borrado todos tus apuntes!');
  };

  const fontFamilyClasses = {
    roboto: 'font-sans',
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
    handwriting: 'font-serif italic'
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 font-sans flex flex-col justify-between relative overflow-x-hidden">
      
      {/* TEXTURA DE FONDO */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-25 pointer-events-none"></div>

      {/* HEADER */}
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
                📖 Ver Libro
              </button>
              <button 
                onClick={() => setShowPdfGuide(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1.5 transition shadow-lg"
              >
                📥 Descargar PDF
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

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex items-center justify-center z-10">
        
        {/* VISTA PORTADA */}
        {currentPage === 'cover' && (
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border-4 border-slate-950 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300 print:hidden">
            <div className="relative">
              <SVGIconSet.CoverArt />
              <div className="p-6 bg-slate-900 text-center flex flex-col items-center">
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

        {/* VISTA CUADERNO INTERACTIVO */}
        {currentPage === 'notebook' && (
          <div className="w-full flex flex-col items-center">
            
            {/* PESTAÑAS */}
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

            {/* BINDER REALISTA */}
            <div className="w-full max-w-5xl bg-[#4b3525] p-2 sm:p-4 md:p-5 rounded-2xl shadow-2xl border-2 sm:border-4 border-amber-950 relative">
              
              {/* SELECTOR MÓVIL */}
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

              <div className="grid md:grid-cols-2 bg-[#fdfaf2] rounded-lg shadow-inner relative overflow-hidden min-h-[500px] md:min-h-[580px] gap-px border border-stone-400">

                {/* IZQUIERDA: PROGRAMA */}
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

                    <div className="w-full h-16 sm:h-20 mb-3 flex items-center justify-center rounded-lg border border-stone-200 bg-white shadow-inner p-2">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                        {activeDay === 'viernes' && <SVGIconSet.SpiritualNeeds />}
                        {activeDay === 'sabado' && <SVGIconSet.Generosity />}
                        {activeDay === 'domingo' && <SVGIconSet.HeavenlyVision />}
                      </div>
                      <div className="ml-3 flex-1 text-left">
                        <h4 className="text-xs font-bold text-stone-800 uppercase">Tema Ilustrado</h4>
                        <p className="text-[10px] text-stone-500 leading-tight">
                          {activeDay === 'viernes' && 'Enfoque en reconocer nuestras necesidades de guía espiritual.'}
                          {activeDay === 'sabado' && 'Dedicación activa a servir y mostrar amor generoso.'}
                          {activeDay === 'domingo' && 'Visualizar la maravillosa recompensa del Reino de Dios.'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[280px] sm:max-h-[240px] overflow-y-auto pr-1">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block border-b border-stone-200 pb-1">
                        Programa de Discursos
                      </span>
                      <div className="space-y-1">
                        {PROGRAM_DATA[activeDay].talks.map((talk) => {
                          const isSelected = selectedTalk.id === talk.id;
                          const hasNotes = notes[talk.id] && notes[talk.id].trim().length > 0;
                          return (
                            <button
                              key={talk.id}
                              onClick={() => handleTalkSelect(talk)}
                              className={`w-full text-left p-2 rounded text-xs transition flex items-start gap-2 border ${talk.isSeries ? 'ml-1 border-amber-300' : ''} ${isSelected ? 'bg-amber-950 text-white border-amber-950 shadow' : 'bg-[#fffdf9] text-stone-700 hover:bg-stone-100 border-stone-200'}`}
                            >
                              <div className="mt-0.5 flex-shrink-0">
                                {hasNotes ? (
                                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-bold">✓</span>
                                ) : (
                                  <span className="w-3.5 h-3.5 rounded-full bg-stone-300 text-stone-500 flex items-center justify-center text-[9px] font-bold">•</span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                {talk.isSeries && (
                                  <span className="text-[9px] uppercase font-extrabold text-amber-600 block leading-none mb-0.5">
                                    {talk.seriesTitle}
                                  </span>
                                )}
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
                    Toca un discurso para redactar tus notas.
                  </div>
                </div>

                {/* DERECHA: APUNTES */}
                <div className={`${mobilePage === 'editor' ? 'block' : 'hidden'} md:block p-3 sm:p-5 bg-white flex flex-col justify-between`}>
                  <div>
                    <div className="flex justify-between items-start mb-2 border-b border-stone-100 pb-2">
                      <div className="flex-1">
                        {selectedTalk.isSeries && (
                          <span className="text-[9px] uppercase font-extrabold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded mr-1">
                            {selectedTalk.seriesTitle}
                          </span>
                        )}
                        <span className="text-[9px] uppercase font-bold text-amber-800">HOJA DE APUNTES</span>
                        <h3 className="font-bold text-stone-900 text-xs sm:text-sm mt-0.5 leading-snug">
                          {selectedTalk.title}
                        </h3>
                        {selectedTalk.verse && (
                          <span className="text-xs text-indigo-600 font-medium block">Lectura: {selectedTalk.verse}</span>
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

                    {/* BARRA HERRAMIENTAS */}
                    <div className="flex flex-col gap-1.5 mb-2 bg-stone-100 p-1.5 rounded border border-stone-200">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <div className="flex items-center gap-1">
                          <button onClick={() => injectText('bold')} className="bg-white hover:bg-stone-200 px-2 py-0.5 rounded text-xs font-bold border border-stone-300">B</button>
                          <button onClick={() => injectText('italic')} className="bg-white hover:bg-stone-200 px-2 py-0.5 rounded text-xs italic border border-stone-300">I</button>
                          <button onClick={() => injectText('bullet')} className="bg-white hover:bg-stone-200 px-2 py-0.5 rounded text-xs border border-stone-300">• Lista</button>
                          <button onClick={() => injectText('verse')} className="bg-white hover:bg-stone-200 px-1.5 py-0.5 rounded text-[10px] border border-stone-300">[Texto]</button>
                        </div>

                        <button
                          onClick={() => getAIReflection(selectedTalk.title)}
                          disabled={apiLoading}
                          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-[10px] px-2 py-0.5 rounded font-bold transition shadow-sm"
                        >
                          {apiLoading ? 'Cargando...' : '✨ Apoyo inteligente'}
                        </button>
                      </div>

                      {/* RESALTADORES */}
                      <div className="flex items-center gap-1 border-t border-stone-200 pt-1">
                        <span className="text-[10px] font-bold text-stone-600 mr-1">Resaltar:</span>
                        <button onClick={() => injectText('highlight', 'yellow')} className="w-5 h-5 rounded-full bg-yellow-300 hover:scale-110 transition border border-yellow-500 shadow-sm" title="Amarillo"></button>
                        <button onClick={() => injectText('highlight', 'green')} className="w-5 h-5 rounded-full bg-emerald-300 hover:scale-110 transition border border-emerald-500 shadow-sm" title="Verde"></button>
                        <button onClick={() => injectText('highlight', 'blue')} className="w-5 h-5 rounded-full bg-sky-300 hover:scale-110 transition border border-sky-500 shadow-sm" title="Azul"></button>
                        <button onClick={() => injectText('highlight', 'pink')} className="w-5 h-5 rounded-full bg-pink-300 hover:scale-110 transition border border-pink-500 shadow-sm" title="Rosa"></button>
                        <button onClick={() => injectText('highlight', 'orange')} className="w-5 h-5 rounded-full bg-amber-300 hover:scale-110 transition border border-amber-500 shadow-sm" title="Naranja"></button>
                      </div>

                      {/* FUENTES Y TAMAÑO */}
                      <div className="flex flex-wrap items-center justify-between gap-1 border-t border-stone-200 pt-1">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-bold text-stone-600">Fuente:</span>
                          <select 
                            value={fontFamily}
                            onChange={(e) => changeFontFamily(e.target.value)}
                            className="text-[10px] bg-white border border-stone-300 rounded px-1 py-0.5 font-semibold text-stone-800"
                          >
                            <option value="roboto">Roboto / Sans</option>
                            <option value="serif">Serif (Clásica)</option>
                            <option value="mono">Monospace</option>
                            <option value="handwriting">Manuscrita</option>
                          </select>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-bold text-stone-600">Tamaño:</span>
                          <button 
                            onClick={() => changeFontSize(fontSize === '2xl' ? 'xl' : fontSize === 'xl' ? 'lg' : fontSize === 'lg' ? 'base' : 'sm')}
                            className="bg-white hover:bg-stone-200 px-1.5 py-0.5 rounded text-[11px] font-bold border border-stone-300"
                          >
                            A-
                          </button>
                          <span className="text-[10px] font-extrabold text-amber-800 uppercase px-1">
                            {fontSize}
                          </span>
                          <button 
                            onClick={() => changeFontSize(fontSize === 'sm' ? 'base' : fontSize === 'base' ? 'lg' : fontSize === 'lg' ? 'xl' : '2xl')}
                            className="bg-white hover:bg-stone-200 px-1.5 py-0.5 rounded text-[11px] font-bold border border-stone-300"
                          >
                            A+
                          </button>
                        </div>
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
                        className={`w-full min-h-[320px] sm:min-h-[260px] md:min-h-[220px] max-h-[500px] p-3 focus:outline-none resize-y leading-loose transition-all duration-150
                          ${fontFamilyClasses[fontFamily] || fontFamilyClasses.roboto}
                          ${fontSize === 'sm' ? 'text-xs' : fontSize === 'base' ? 'text-sm' : fontSize === 'lg' ? 'text-base' : fontSize === 'xl' ? 'text-lg' : 'text-xl'}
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

                    <span className="text-[10px] text-stone-400">Guardado local activo</span>
                  </div>

                </div>

              </div>
            </div>

            <div className="mt-4 text-center text-xs text-slate-300 flex flex-wrap justify-center items-center gap-4 bg-slate-950 px-4 py-2 rounded-full border border-slate-800 shadow-lg">
              <span>📝 Apuntes guardados: <strong>{getProgressCount()}</strong> partes</span>
              <span>•</span>
              <button 
                onClick={() => setShowResetConfirm(true)}
                className="text-red-400 hover:text-red-300 font-bold underline cursor-pointer"
              >
                Limpiar datos
              </button>
            </div>

          </div>
        )}

        {/* VISTA RESUMEN COMPLETO */}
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
                  className="bg-[#1e293b] hover:bg-slate-800 text-white px-3 py-1.5 rounded text-xs font-bold transition flex items-center gap-1 shadow"
                >
                  📥 Descargar PDF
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
                          <div>
                            {talk.isSeries && (
                              <span className="text-[10px] font-bold text-amber-800 uppercase block">
                                {talk.seriesTitle}
                              </span>
                            )}
                            <h3 className="font-bold text-slate-800 text-sm">{talk.title} {talk.verse && <span className="text-indigo-600 font-semibold">({talk.verse})</span>}</h3>
                          </div>
                          {speakerName && (
                            <span className="text-xs font-semibold bg-stone-200 text-stone-800 px-2 py-0.5 rounded">
                              Orador: {speakerName}
                            </span>
                          )}
                        </div>
                        <div className="mt-2">
                          <RenderFormattedNotes text={noteText} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ÁREA OCULTA PARA PDF */}
      <div style={{ position: 'absolute', left: '-9999px', top: '0px', width: '794px', height: 'auto', overflow: 'visible', zIndex: -1000, background: 'white' }}>
        <div ref={printAreaRef} className="w-[794px] bg-white p-8 text-slate-900 space-y-6 font-sans">
          <div className="h-[1050px] flex flex-col justify-between items-center border-4 border-amber-800 p-12 text-center rounded-lg relative bg-slate-50">
            <div className="text-center space-y-4 pt-16">
              <div className="bg-[#4a6b82] text-white p-3 rounded font-serif font-extrabold text-2xl leading-tight text-center w-24 mx-auto shadow-md">
                JW<br/>.ORG
              </div>
              <h2 className="text-amber-800 text-sm font-black tracking-widest uppercase mt-4">ASAMBLEA REGIONAL</h2>
              <h1 className="text-6xl font-serif font-black text-slate-900 leading-none">“Felices<br/>para siempre”</h1>
              <p className="text-slate-500 text-lg italic mt-4">Cuaderno de Apuntes Personal de la Asamblea 2026</p>
            </div>
            <div className="html2pdf__page-break"></div>
          </div>
        </div>
      </div>

      {/* MODAL DESCARGAS */}
      {showPdfGuide && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 print:hidden">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-start border-b pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📥</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Descarga de Apuntes</h3>
                  <p className="text-xs text-slate-500">Obtén tu copia en PDF o formato TXT</p>
                </div>
              </div>
              <button onClick={() => setShowPdfGuide(false)} className="text-slate-400 hover:text-slate-600 text-lg font-bold">✕</button>
            </div>

            <div className="space-y-3">
              <button
                onClick={downloadDirectPDF}
                disabled={pdfGenerating}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-2.5 rounded-xl text-xs transition shadow flex justify-center items-center gap-2"
              >
                {pdfGenerating ? 'Procesando Documento...' : 'Descargar PDF Directo'}
              </button>

              <button
                onClick={downloadAsTxt}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow"
              >
                Descargar Texto Plano (.txt)
              </button>

              <button
                onClick={downloadBackup}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow"
              >
                Exportar Copia (.json)
              </button>
            </div>

            <button
              onClick={() => setShowPdfGuide(false)}
              className="w-full mt-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs transition text-center"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL CONFIRMACIÓN BORRADO */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 print:hidden">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <div className="text-center space-y-3">
              <span className="text-3xl">⚠️</span>
              <h3 className="font-bold text-slate-900 text-base">¿Borrar todos los apuntes?</h3>
              <p className="text-xs text-slate-500">Esta acción borrará tus datos guardados localmente.</p>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowResetConfirm(false)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-lg text-xs">Cancelar</button>
              <button onClick={confirmReset} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg text-xs">Sí, borrar</button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-slate-950 text-emerald-400 text-xs px-3 py-2 rounded shadow-2xl flex items-center gap-2 border border-slate-800 animate-bounce z-50">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          {toastMessage}
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-500 py-3 text-center text-[10px] print:hidden">
        <p>Asamblea Regional 2026 • “Felices para siempre”</p>
      </footer>
    </div>
  );
}
