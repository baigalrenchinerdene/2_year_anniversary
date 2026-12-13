import { useEffect, useState } from 'react';
import { Heart, LogOut, Mail, Sparkles, X, Calendar, MapPin } from 'lucide-react';
import { supabase } from './lib/supabase';
import LoginGate from './components/LoginGate';
import RelationshipTimer from './components/RelationshipTimer';
import {
  ANNIVERSARY_CONFIG,
  MEMORIES,
  LOVE_LETTER,
  OPEN_WHEN_NOTES,
  REASONS_I_LOVE_YOU,
} from './data/anniversaryContent';

export default function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [photoUrls, setPhotoUrls] = useState({});
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const [reasonIndex, setReasonIndex] = useState(0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;

    async function fetchSignedPhotos() {
      const paths = MEMORIES.map((m) => m.fileName);
      const { data, error } = await supabase.storage
        .from('memories')
        .createSignedUrls(paths, 3600);

      if (!error && data) {
        const urlMap = {};
        data.forEach((item) => {
          if (item.signedUrl) {
            urlMap[item.path] = item.signedUrl;
          }
        });
        setPhotoUrls(urlMap);
      }
    }

    fetchSignedPhotos();
  }, [session]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const nextReason = () => {
    setReasonIndex((prev) => (prev + 1) % REASONS_I_LOVE_YOU.length);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdf8f5]">
        <Heart className="w-8 h-8 text-rose-400 animate-pulse fill-rose-400" />
      </div>
    );
  }

  if (!session) {
    return <LoginGate />;
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Дээд цэс */}
      <nav className="sticky top-0 z-30 bg-[#fdf8f5]/80 backdrop-blur-md border-b border-rose-100/70">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-500 font-serif font-bold text-lg">
            <Heart className="w-5 h-5 fill-rose-500" />
            <span>2 жил</span>
          </div>
          <button
            onClick={handleSignOut}
            className="text-xs font-medium text-stone-500 hover:text-rose-500 flex items-center gap-1.5 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Гарах
          </button>
        </div>
      </nav>

      {/* Эхлэл хэсэг ба Хугацаа тоолуур */}
      <header className="max-w-4xl mx-auto px-5 pt-14 pb-16 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-600 text-xs font-semibold uppercase tracking-widest mb-4">
          Хоёр жилийн ойн баярын мэнд
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#292524] tracking-tight">
          {ANNIVERSARY_CONFIG.coupleTitle}
        </h1>
        <p className="text-stone-500 text-base sm:text-lg mt-4 max-w-xl mx-auto">
          {ANNIVERSARY_CONFIG.subtitle}
        </p>

        <RelationshipTimer startDate={ANNIVERSARY_CONFIG.startDate} />
      </header>

      {/* Дурсамжийн зургийн цомог */}
      <section className="max-w-5xl mx-auto px-5 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#292524]">Нандин мөчүүд</h2>
          <p className="text-stone-500 text-sm mt-2">Дурсамжаа томруулж харахын тулд зураг дээр дарна уу</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMORIES.map((memory) => (
            <button
              key={memory.id}
              onClick={() => setSelectedMemory(memory)}
              className="group bg-white p-3.5 pb-6 rounded-2xl shadow-md hover:shadow-xl border border-stone-100 transition-all duration-300 hover:-translate-y-1 text-left cursor-pointer"
            >
              <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-rose-50 mb-4">
                {photoUrls[memory.fileName] ? (
                  <img
                    src={photoUrls[memory.fileName]}
                    alt={memory.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-stone-400 p-4 text-center">
                    Зураг ачааллаж байна...
                  </div>
                )}
              </div>
              <p className="text-xs font-semibold text-rose-500 uppercase tracking-wider">
                {memory.date}
              </p>
              <p className="text-sm text-stone-700 font-medium mt-1 line-clamp-2">
                {memory.caption}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Сэтгэлийн захидал */}
      <section className="max-w-3xl mx-auto px-5 py-14">
        <div className="bg-white rounded-3xl shadow-lg border border-rose-100 p-8 sm:p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold text-[#292524]">Чамд бичсэн захидал</h2>

          {!letterOpen ? (
            <div className="mt-6">
              <p className="text-stone-500 text-sm mb-6">
                Хоёр жилийн ойд зориулан чамдаа бичсэн сэтгэлийн үгс.
              </p>
              <button
                onClick={() => setLetterOpen(true)}
                className="px-7 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-medium shadow-md shadow-rose-200 transition cursor-pointer"
              >
                Захидал нээх
              </button>
            </div>
          ) : (
            <div className="mt-8 text-left space-y-5 text-stone-700 leading-relaxed border-t border-rose-100 pt-8">
              <p className="font-serif italic text-xl text-[#292524]">{LOVE_LETTER.greeting}</p>
              {LOVE_LETTER.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <div className="pt-4">
                <p className="text-stone-500">{LOVE_LETTER.signOff}</p>
                <p className="font-serif text-2xl font-bold text-rose-500 mt-1">
                  {LOVE_LETTER.signature}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* "Нээгээрэй..." дугтуй болон Хайрлах шалтгаанууд */}
      <section className="max-w-5xl mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/90 rounded-3xl p-7 border border-rose-100 shadow-sm">
          <h3 className="text-2xl font-bold text-[#292524] mb-2">Нээгээрэй...</h3>
          <p className="text-xs text-stone-500 mb-5">Тохирох үедээ дугтуй дээр дарж уншаарай</p>
          <div className="space-y-3">
            {OPEN_WHEN_NOTES.map((note) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className="w-full p-4 rounded-2xl bg-[#fdf8f5] hover:bg-rose-50 border border-rose-100 flex items-center justify-between text-left transition cursor-pointer"
              >
                <span className="font-medium text-stone-700 text-sm">{note.label}</span>
                <Mail className="w-4 h-4 text-rose-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-500 to-rose-400 text-white rounded-3xl p-7 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-100 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Жижигхэн зүйлс</span>
            </div>
            <h3 className="text-2xl font-bold text-white mt-2">Чамд хайртай шалтгаанууд</h3>
            <p className="font-serif italic text-xl sm:text-2xl text-white mt-6 leading-relaxed">
              "{REASONS_I_LOVE_YOU[reasonIndex]}"
            </p>
          </div>

          <button
            onClick={nextReason}
            className="mt-8 self-start px-5 py-2.5 rounded-full bg-white text-rose-500 text-sm font-semibold hover:bg-rose-50 transition cursor-pointer"
          >
            Өөр шалтгаан харах
          </button>
        </div>
      </section>

      {/* Spotify дуу тоглуулагч */}
      {ANNIVERSARY_CONFIG.spotifyEmbedUrl && (
        <section className="max-w-2xl mx-auto px-5 pt-8">
          <iframe
            className="rounded-2xl shadow-sm"
            src={ANNIVERSARY_CONFIG.spotifyEmbedUrl}
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Бидний дуу"
          />
        </section>
      )}

      {/* Зураг томруулж харах цонх */}
      {selectedMemory && (
        <div
          onClick={() => setSelectedMemory(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="relative bg-stone-900 max-h-[65vh] flex items-center justify-center">
              <img
                src={photoUrls[selectedMemory.fileName]}
                alt={selectedMemory.caption}
                className="max-h-[65vh] w-auto object-contain"
              />
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-xs text-rose-500 font-semibold">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {selectedMemory.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {selectedMemory.location}
                </span>
              </div>
              <p className="text-stone-800 text-base mt-2 leading-relaxed">
                {selectedMemory.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* "Нээгээрэй..." зурвасын цонх */}
      {activeNote && (
        <div
          onClick={() => setActiveNote(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl border border-rose-100"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-500">
                {activeNote.label}
              </span>
              <button
                onClick={() => setActiveNote(null)}
                className="text-stone-400 hover:text-stone-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-stone-700 leading-relaxed">{activeNote.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}