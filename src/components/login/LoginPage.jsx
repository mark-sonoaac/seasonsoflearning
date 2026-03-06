import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useClock } from '../../hooks/useClock';

export default function LoginPage() {
  const { login } = useAuth();
  const { time, date } = useClock();
  const [loginCode, setLoginCode] = useState('');
  const [passcode, setPasscode]   = useState('');
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!loginCode || !passcode) {
      setError('Please enter your login code and passcode.');
      return;
    }
    setLoading(true);
    const result = login(loginCode, passcode);
    setLoading(false);
    if (!result.success) {
      setError(result.error);
      setPasscode('');
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>Seasons of Learning</div>
        <div style={styles.subtitle}>Summer Camp Management Portal</div>

        <div style={styles.clock}>
          <div style={styles.time}>{time}</div>
          <div style={styles.dateStr}>{date}</div>
          <div style={styles.location}>Newark, NJ</div>
        </div>

        <hr style={styles.divider} />

        <form onSubmit={handleSubmit} autoComplete="off">
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Login Code</label>
            <input
              style={styles.input}
              type="text"
              placeholder="e.g. O1000001"
              value={loginCode}
              onChange={e => setLoginCode(e.target.value)}
              autoCapitalize="none"
              spellCheck={false}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Passcode</label>
            <input
              style={styles.input}
              type="password"
              placeholder="Enter passcode"
              value={passcode}
              onChange={e => setPasscode(e.target.value)}
            />
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button
            type="submit"
            style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.footer}>
          Seasons of Learning &nbsp;&middot;&nbsp; Newark, NJ &nbsp;&middot;&nbsp; 973-399-7000
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#fdf6fb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  card: {
    background: '#fff',
    borderRadius: 14,
    boxShadow: '0 4px 40px rgba(233,30,140,0.13)',
    border: '1px solid #f0d0e8',
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
    textAlign: 'center',
  },
  logo: {
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    fontSize: '1.7rem',
    color: '#e91e8c',
    letterSpacing: '-0.01em',
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    fontSize: '0.78rem',
    color: '#8a6b7e',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    marginBottom: 20,
  },
  clock: {
    marginBottom: 20,
  },
  time: {
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    fontSize: '1.6rem',
    color: '#2d1a26',
    lineHeight: 1.2,
  },
  dateStr: {
    fontFamily: 'Georgia, serif',
    fontSize: '0.82rem',
    color: '#8a6b7e',
    marginTop: 2,
  },
  location: {
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    fontSize: '0.7rem',
    color: '#e91e8c',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginTop: 4,
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #f0d0e8',
    margin: '20px 0',
  },
  fieldGroup: {
    textAlign: 'left',
    marginBottom: 14,
  },
  label: {
    display: 'block',
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    fontSize: '0.78rem',
    color: '#8a6b7e',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    border: '2px solid #f0d0e8',
    borderRadius: 8,
    fontFamily: 'Georgia, serif',
    fontSize: '0.92rem',
    color: '#2d1a26',
    background: '#fff',
    outline: 'none',
    boxSizing: 'border-box',
    minHeight: 44,
    transition: 'border-color 0.15s',
  },
  btn: {
    width: '100%',
    padding: '12px',
    background: '#e91e8c',
    color: '#fff',
    border: 'none',
    borderRadius: 50,
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    fontSize: '0.95rem',
    cursor: 'pointer',
    marginTop: 6,
    minHeight: 48,
    boxShadow: '0 2px 12px rgba(233,30,140,0.25)',
    transition: 'background 0.15s',
  },
  error: {
    background: '#ffe5e5',
    color: '#b71c1c',
    border: '1px solid #f5c0c0',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: '0.8rem',
    fontFamily: "'Times New Roman', Times, serif",
    fontWeight: 700,
    marginBottom: 10,
    textAlign: 'left',
  },
  footer: {
    marginTop: 24,
    fontSize: '0.7rem',
    color: '#8a6b7e',
    fontFamily: "'Times New Roman', Times, serif",
  },
};
