import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { REGISTER_MUTATION } from '../apollo/operations/auth';
import { useAuth } from '../context/AuthContext';
import TextInput from '../components/forms/TextInput';
import { Link, useNavigate } from 'react-router-dom';

const SignupPage: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  // Defaults requested
  const [role] = useState<string>('sailor');
  const [confirmed] = useState<boolean>(true);

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [register, { loading }] = useMutation(REGISTER_MUTATION);
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const { data } = await register({
        variables: {
          input: {
            username,
            email,
            password,
            // role,
            // confirmed,
          },
        },
      });
      if (data?.register?.jwt) {
        setAuth(data.register.jwt, data.register.user);
        navigate('/dashboard');
      } else {
        setErrorMsg('Invalid response from server.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Signup failed');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: '32px auto' }}>
        <h2>Create account</h2>
        <p className="small">Sign up to access your dashboard.</p>

        <form onSubmit={onSubmit} className="mt-16">
          <TextInput
            label="Username"
            placeholder="e.g. testuser"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <TextInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextInput
            label="Password"
            type="password"
            placeholder="Choose a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="mt-16 small">
            Defaults being used on signup: Role = <strong>sailor</strong>, Confirmed = <strong>true</strong>
          </div>

          {errorMsg ? <div style={{ color: '#ef4444', marginTop: 12 }}>{errorMsg}</div> : null}

          <div className="mt-16">
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </div>
        </form>

        <div className="mt-16 small">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;