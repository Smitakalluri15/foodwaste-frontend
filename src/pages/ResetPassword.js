import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { resetPassword } from '../services/passwordService';

const ResetPassword = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const presetToken = params.get('token') || '';

  const [token, setToken] = useState(presetToken);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await resetPassword(token, password);
      setSuccess('Password updated. Redirecting to login…');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="card" style={{ maxWidth: 420, width: '100%' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Reset password</h2>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
          Paste the reset token you received and set a new password.
        </p>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-info">{success}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Reset token</label>
            <input
              className="form-control"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>New password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
