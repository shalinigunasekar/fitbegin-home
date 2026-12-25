'use client';

import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import styles from './BespokeModal.module.css';

export interface ModalPayload {
  kind: 'booking' | 'info';
  title: string;
  subtitle: string;
  badge?: string;
}

interface BespokeModalProps {
  modal: ModalPayload | null;
  onClose: () => void;
}

interface BespokeModalContentProps {
  modal: ModalPayload;
  onClose: () => void;
}

function BespokeModalContent({ modal, onClose }: BespokeModalContentProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Personal Training');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bespoke-modal-title"
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {modal.badge && <span className={styles.badge}>{modal.badge}</span>}
        <h2 id="bespoke-modal-title" className={styles.title}>
          {modal.title}
        </h2>
        <p className={styles.subtitle}>{modal.subtitle}</p>

        {modal.kind === 'info' ? (
          <div className={styles.infoActions}>
            <button type="button" className={styles.primaryBtn} onClick={onClose}>
              Back to Page
            </button>
          </div>
        ) : submitted ? (
          <div className={styles.successBox}>
            <CheckCircle2 size={32} color="#16a34a" />
            <p>
              Thanks, <strong>{name}</strong>! Our concierge will reach out to{' '}
              <strong>{email}</strong> about <strong>{goal}</strong>.
            </p>
            <button type="button" className={styles.primaryBtn} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="modal-name">Full Name</label>
              <input
                id="modal-name"
                type="text"
                placeholder="Alex Morgan"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="modal-email">Email Address</label>
              <input
                id="modal-email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="modal-goal">Primary Interest</label>
              <select
                id="modal-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option value="Personal Training">Personal Training</option>
                <option value="Assessments">Assessments</option>
                <option value="Group Fitness Classes">
                  Group Fitness Classes
                </option>
                <option value="Nutrition Coaching">Nutrition Coaching</option>
              </select>
            </div>

            {error && (
              <p className={styles.errorText} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className={styles.primaryBtn}>
              Request Callback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function BespokeModal({ modal, onClose }: BespokeModalProps) {
  if (!modal) return null;

  return (
    <BespokeModalContent
      key={`${modal.kind}-${modal.title}`}
      modal={modal}
      onClose={onClose}
    />
  );
}