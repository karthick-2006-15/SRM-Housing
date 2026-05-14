import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError('Invalid login credentials');
    else navigate('/');
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-b from-[#0f172a] to-[#1e293b]">
      <div className="bg-white/10 p-8 rounded-2xl shadow-lg backdrop-blur-lg w-96">
        <h1 className="text-2xl font-bold text-center text-blue-400 mb-6">SRM Housing</h1>
        {error && <p className="text-red-400 mb-2">{error}</p>}
        <input type="email" placeholder="Email ID" value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg mb-4 bg-white/20 placeholder-gray-300 focus:outline-none" />
        <input type="password" placeholder="Password" value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg mb-4 bg-white/20 placeholder-gray-300 focus:outline-none" />
        <button onClick={handleLogin}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 rounded-lg font-semibold hover:opacity-90">
          Sign In
        </button>
        <p className="text-center mt-4 text-sm text-gray-400">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-400 hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}