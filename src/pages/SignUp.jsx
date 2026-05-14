import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill out all fields.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } }
    });
    if (error) setError(error.message);
    else navigate('/');
    setLoading(false);
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-b from-[#0f172a] to-[#1e293b]">
      <div className="bg-white/10 p-8 rounded-2xl shadow-lg backdrop-blur-lg w-96">
        <h1 className="text-2xl font-bold text-center text-blue-400 mb-6">Create Account</h1>
        {error && <p className="text-red-400 mb-3 text-sm">{error}</p>}
        <form onSubmit={handleSignUp} className="space-y-4">
          <input type="text" placeholder="Your Name" value={name}
            onChange={e => setName(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none" required />
          <input type="email" placeholder="Email ID" value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none" required />
          <input type="password" placeholder="Password (min 6 characters)" value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none" required />
          <button type="submit" disabled={loading}
            className={`w-full bg-gradient-to-r from-green-500 to-blue-500 py-3 rounded-lg font-semibold hover:opacity-90 ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-400 hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}