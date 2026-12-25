'use client';

import Image from 'next/image';
import { TRAINERS, TrainerItem } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './TrainersSection.module.css';

interface TrainersSectionProps {
  onSelectTrainer: (trainer: TrainerItem) => void;
}

export default function TrainersSection({
  onSelectTrainer,
}: TrainersSectionProps) {
  return (
    <section id="trainers" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <h2 className="section-title">Our Trainers</h2>
            <p className="section-subtitle">
              Dedicated to helping you achieve your fitness goals with
              personalized guidance and motivation.
            </p>
          </div>
        </RevealOnScroll>

        <div className={styles.grid}>
          {TRAINERS.map((trainer, idx) => (
            <RevealOnScroll key={trainer.id} delay={idx * 80}>
              <button
                type="button"
                className={styles.card}
                onClick={() => onSelectTrainer(trainer)}
                aria-label={`View profile for ${trainer.name}, ${trainer.role}`}
              >
                <div className={styles.domeBackdrop} aria-hidden="true" />
                <div className={styles.dashedRing} aria-hidden="true" />

                <div className={styles.portraitWrap}>
                  <Image
                    src={trainer.image}
                    alt={trainer.alt}
                    width={290}
                    height={310}
                    className={styles.portrait}
                  />
                </div>

                <div className={styles.nameplate}>
                  <h3 className={styles.name}>{trainer.name}</h3>
                  <span className={styles.role}>{trainer.role}</span>
                </div>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}