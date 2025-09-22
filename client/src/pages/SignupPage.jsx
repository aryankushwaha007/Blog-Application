import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const SignupPage = () => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await register(name, email, password);
    setLoading(false);
    if (!res.success) setError(res.message || 'Signup failed');
    else navigate('/', { replace: true });
  };

  return (
    <section className="max-w-[480px] mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={50} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
        </label>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button type="submit" disabled={loading} className="w-full px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60">{loading ? 'Signing up…' : 'Create account'}</button>
      </form>
      <p className="mt-4 text-sm text-gray-600">Already have an account? <Link to="/login" className="text-gray-900 underline">Login</Link></p>
    </section>
  );
};

export default SignupPage;


