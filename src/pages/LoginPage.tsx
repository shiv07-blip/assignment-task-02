import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { LOGIN_MUTATION } from '../apollo/operations/auth';
import { useAuth } from '../context/AuthContext';
import TextInput from '../components/forms/TextInput';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [identifier, setIdentifier] = useState<string>(''); // username or email
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [login, { loading }] = useMutation(LOGIN_MUTATION);
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  const useTestCredentials = () => {
    setIdentifier('test@gmail.com'); // you can also try "testuser"
    setPassword('1234567989');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const { data } = await login({
        variables: {
          input: {
            identifier,
            password
          },
        },
      });
      if (data?.login?.jwt) {
        setAuth(data.login.jwt, data.login.user);
        navigate('/dashboard');
      } else {
        setErrorMsg('Invalid response from server.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Login failed');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: '32px auto' }}>
        <h2>Login</h2>
        <p className="small">Use your email or username and password to sign in.</p>

        <form onSubmit={onSubmit} className="mt-16">
          <TextInput
            label="Email or Username"
            placeholder="test@gmail.com or testuser"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
          <TextInput
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {errorMsg ? <div style={{ color: '#ef4444', marginBottom: 12 }}>{errorMsg}</div> : null}

          <div className="flex mt-16">
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
            <button className="btn" type="button" onClick={useTestCredentials}>
              Use test credentials
            </button>
          </div>
        </form>

        <div className="mt-16 small">
          New here? <Link to="/signup">Create an account</Link>
        </div>

        <div className="mt-16 small">
          Test credentials:
          <ul>
            <li>Username: testuser</li>
            <li>Email: test@gmail.com</li>
            <li>Password: 1234567989</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;