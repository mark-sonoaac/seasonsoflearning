import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useClock } from '../../hooks/useClock';
import PinModal from './PinModal';
import TimeLog from './TimeLog';

export default function ClockPanel() {
  const { currentUser } = useAuth();
  const { isUserClockedIn } = useApp();
  const { time, date } = useClock();
  const [modalOpen, setModalOpen] = useState(false);
  const [pinAction, setPinAction] = useState('in');
  const [tick, setTick] = useState(0);

  const clockedIn = isUserClockedIn(currentUser?.id);

  function openModal(action) {
    setPinAction(action);
    setModalOpen(true);
  }

  function handleModalClose(success) {
    setModalOpen(false);
    if (success) setTick(n => n + 1);
  }

  return (
    <div>
      <div className="page-title">Clock In / Out</div>

      <div className="clock-banner">
        <div>
          <div className="status-label">Current Time</div>
          <div className="time-display">{time}</div>
          <div className="status-label" style={{ marginTop: 4 }}>{date}</div>
          <div className="status-label" style={{ marginTop: 8 }}>
            Status: <strong>{clockedIn ? 'Clocked In' : 'Clocked Out'}</strong>
          </div>
        </div>
        <button
          className={`btn-clock${clockedIn ? ' out' : ''}`}
          onClick={() => openModal(clockedIn ? 'out' : 'in')}
        >
          {clockedIn ? 'Clock Out' : 'Clock In'}
        </button>
      </div>

      <TimeLog key={tick} />
      <PinModal isOpen={modalOpen} action={pinAction} onClose={handleModalClose} />
    </div>
  );
}
