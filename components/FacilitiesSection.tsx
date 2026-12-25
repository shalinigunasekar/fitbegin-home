import {
  Dumbbell,
  Lock,
  ShowerHead,
  User,
  Users,
  Utensils,
} from 'lucide-react';
import { FACILITIES, FacilityItem } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './FacilitiesSection.module.css';

function renderFacilityIcon(iconKey: FacilityItem['iconKey'], size = 22) {
  switch (iconKey) {
    case 'trainer':
      return <User size={size} strokeWidth={2} />;
    case 'nutrition':
      return <Utensils size={size} strokeWidth={2} />;
    case 'instruments':
      return <Dumbbell size={size} strokeWidth={2} />;
    case 'shower':
      return <ShowerHead size={size} strokeWidth={2} />;
    case 'locker':
      return <Lock size={size} strokeWidth={2} />;
    case 'community':
      return <Users size={size} strokeWidth={2} />;
  }
}

export default function FacilitiesSection() {
  return (
    <section id="facilities" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <span className="section-eyebrow">WHY CHOOSE US</span>
            <h2 className="section-title">Top Facilities</h2>
            <p className="section-subtitle">
              Discover a wide range of premium amenities designed to enhance your
              workout experience and support your fitness goals perfectly.
            </p>
          </div>
        </RevealOnScroll>

        <div className={styles.grid}>
          {FACILITIES.map((item, idx) => (
            <RevealOnScroll key={item.id} delay={idx * 60}>
              <article className={styles.card}>
                <div className={styles.iconBox} aria-hidden="true">
                  {renderFacilityIcon(item.iconKey, 20)}
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
                <div className={styles.cardWatermark} aria-hidden="true">
                  {renderFacilityIcon(item.iconKey, 86)}
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}