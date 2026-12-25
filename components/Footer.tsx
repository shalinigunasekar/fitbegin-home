'use client';

import { FormEvent, useState } from 'react';
import { FOOTER_COMPANY, FOOTER_EXPLORE } from '@/data/homeData';
import styles from './Footer.module.css';

interface FooterProps {
  onOpenCuratorModal: () => void;
}

export default function Footer({ onOpenCuratorModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setSubscribed(false);
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <a href="#home" className={styles.logo}>
              FITBEGIN
            </a>

            <p className={styles.brandDesc}>
              Functional fitness training, strength conditioning, and certified
              coaching—built to help you move better and feel stronger every day.
            </p>

            <div className={styles.statusCard}>
              <span className={styles.statusDot} aria-hidden="true" />
              <div>
                <div className={styles.statusEyebrow}>STUDIO HOURS</div>
                <div className={styles.statusValue}>
                  <span className={styles.statusHighlight}>Mon – Sat</span>{' '}
                  <span>5:30 AM – 10:00 PM</span>
                </div>
              </div>
            </div>

            <div className={styles.socials}>
              <a
                href="#home"
                className={styles.socialBtn}
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="#home"
                className={styles.socialBtn}
                aria-label="LinkedIn"
              >
                in
              </a>
              <a href="#home" className={styles.socialBtn} aria-label="YouTube">
                YT
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className={styles.colHeading}>PROGRAMS</h3>
            <ul className={styles.linkList}>
              {FOOTER_EXPLORE.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={styles.footerLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className={styles.colHeading}>STUDIO</h3>
            <ul className={styles.linkList}>
              {FOOTER_COMPANY.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={styles.footerLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly Fitness Tips Column */}
          <div>
            <h3 className={styles.colHeading}>WEEKLY FITNESS TIPS</h3>
            <p className={styles.signalDesc}>
              Get weekly functional workout guides, nutrition ideas, and new
              bootcamp batch alerts straight to your inbox.
            </p>

            <form
              className={styles.signalForm}
              onSubmit={handleSubmit}
              noValidate
            >
              <label htmlFor="signal-email" className={styles.srOnly}>
                Email address
              </label>
              <input
                id="signal-email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.emailInput}
                aria-invalid={Boolean(error)}
              />
              <button type="submit" className={styles.notifyBtn}>
                Join
              </button>
            </form>

            {error && (
              <p className={styles.formError} role="alert">
                {error}
              </p>
            )}
            {subscribed && (
              <p className={styles.formSuccess} role="status">
                Subscribed! Watch your inbox for our next workout guide.
              </p>
            )}

            <p className={styles.signalNote}>
              No spam. Just practical training and nutrition tips.
            </p>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © 2026 FitBegin Functional Fitness Studio. All rights reserved.
          </p>

          <p className={styles.curatorPrompt}>
            Ready to start training?{' '}
            <button
              type="button"
              className={styles.curatorBtn}
              onClick={onOpenCuratorModal}
            >
              Book a free trial
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}