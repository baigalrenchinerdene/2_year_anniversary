import { useState } from 'react';
import { Heart, Lock, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function LoginGate() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError('И-мэйл эсвэл нууц үг буруу байна. Зөвхөн бид хоёрт л түлхүүр нь бий!');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#fdf8f5] via-[#faeae5] to-[#f5dcd6]">
      <div className="w-full max-w-md bg-white/85 backdrop-blur-md rounded-3xl shadow-xl border border-rose-100 p-8 sm:p-10">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 mb-4 shadow-inner">
            <Heart className="w-7 h-7 fill-rose-500" />
          </div>
          <h1 className="text-3xl font-bold text-[#292524]">Бидний жижигхэн ертөнц</h1>
          <p className="text-sm text-stone-500 mt-2">
            Хоёр жилийн ойн хуудсаа нээхийн тулд хувийн бүртгэлээрээ нэвтэрнэ үү.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              И-мэйл хаяг
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-stone-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              Нууц үг
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-stone-800"
            />
          </div>

          {error && (
            <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-medium shadow-md shadow-rose-200 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-4 h-4" />}
            {loading ? 'Нээж байна...' : 'Дурсамжаа нээх'}
          </button>
        </form>
      </div>
    </div>
  );
}