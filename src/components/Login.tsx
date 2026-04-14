import { useState } from 'react';
import { Lock } from 'lucide-react';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'cuchufletos') {
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-[#2b2b2b] text-white">
      <div className="bg-[#3a3a3a] p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 bg-amber-600/20 rounded-full mb-4">
             <Lock className="w-8 h-8 text-amber-500" />
          </div>
          <h2 className="text-2xl font-bold">Libro Privado</h2>
          <p className="text-gray-400 text-sm mt-1 text-center">Contraseña única para todo el mundo</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Contraseña"
              className={`w-full p-3 rounded-lg bg-[#2b2b2b] border ${error ? 'border-red-500' : 'border-gray-600'} focus:outline-none focus:border-amber-500 placeholder-gray-500 text-white`}
            />
            {error && <p className="text-red-500 text-xs mt-1">Contraseña incorrecta (usa: libro2026)</p>}
          </div>
          <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold p-3 rounded-lg transition-colors">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
