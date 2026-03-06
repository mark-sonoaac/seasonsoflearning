import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function PinModal({ isOpen, action, onClose }) {
  const { currentUser } = useAuth();
  const { clockIn, clockOut } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setPin('');
      setError('');
      modalRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const VALID_PIN = currentUser?.employeeId;
  const dots = '•'.repeat(pin.length) + '·'.repeat(7 - pin.length);

  function handleKey(digit) {
    if (pin.length >= 7) return;
    setPin(p => p + digit);
    setError('');
  }

  function handleBackspace() {
    setPin(p => p.slice(0, -1));
  }

  function handleSubmit() {
    if (pin.length < 7) {
      setError('Please enter all 7 digits.');
      return;
    }
    if (pin === VALID_PIN) {
      if (action === 'in') clockIn(currentUser.id);
      else clockOut(currentUser.id);
      setPin('');
      setAttempts(0);
      onClose(true);
    } else {
      const next = attempts + 1;
      setAttempts(next);
      setPin('');
      setError(next >= 5 ? 'Too many failed attempts. Contact admin.' : `Incorrect PIN. ${5 - next} attempts remaining.`);
    }
  }

  function handleKeyDown(e) {
    if (e.key >= '0' && e.key <= '9') handleKey(e.key);
    else if (e.key === 'Backspace') handleBackspace();
    else if (e.key === 'Enter') handleSubmit();
    else if (e.key === 'Escape') { setPin(''); onClose(false); }
  }

  return (
    <div
      className="modal-backdrop open"
      onClick={e => { if (e.target === e.currentTarget) { setPin(''); onClose(false); } }}
    >
      <div className="modal" ref={modalRef} tabIndex={-1} onKeyDown={handleKeyDown}>
        <div className="modal-title">{action === 'in' ? 'Clock In' : 'Clock Out'}</div>
        <div className="modal-sub">Enter your 7-digit Employee ID</div>
        <div className="pin-display">{dots}</div>
        {error && <div className="pin-error">{error}</div>}
        <div className="pin-grid">
          {['1','2','3','4','5','6','7','8','9'].map(d => (
            <button key={d} className="pin-key" onClick={() => handleKey(d)}>{d}</button>
          ))}
          <button className="pin-key del" onClick={handleBackspace}>⌫</button>
          <button className="pin-key" onClick={() => handleKey('0')}>0</button>
          <button className="pin-key submit" onClick={handleSubmit}>✓</button>
        </div>
        <button className="modal-close" onClick={() => { setPin(''); onClose(false); }}>Cancel</button>
      </div>
    </div>
  );
}
