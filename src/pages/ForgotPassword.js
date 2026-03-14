import React, { useState } from 'react';
import { requestReset } from '../services/passwordService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setToken('');
    setLoading(true);
    try {
      const res = await requestReset(email);
      setSuccess('Reset link generated. Check your email (or use the token below).');
      if (res?.token) setToken(res.token); // demo helper
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="card" style={{ maxWidth: 420, width: '100%' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Forgot password</h2>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
          Enter your email to receive a reset link.
        </p>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-info">{success}</div>}
        {token && (
          <div className="alert alert-info" style={{ wordBreak: 'break-all' }}>
            Demo token: {token}
          </div>
        )}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
