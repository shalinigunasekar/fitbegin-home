import Image from 'next/image';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './TestimonialsSection.module.css';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <h2 className="section-title">Testimonial</h2>
            <p className="section-subtitle">
              See what our customers have to say about their experience working
              with us.
            </p>
          </div>
        </RevealOnScroll>

        <div className={styles.grid}>
          {TESTIMONIALS.map((item, idx) => (
            <RevealOnScroll key={item.id} delay={idx * 80}>
              <article className={`${styles.card} ${styles[item.theme]}`}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>

                <div className={styles.avatarWrap}>
                  <Image
                    src={item.avatar}
                    alt={item.alt}
                    width={92}
                    height={92}
                    className={styles.avatar}
                  />
                </div>

                <blockquote className={styles.quote}>{item.quote}</blockquote>

                <div
                  className={styles.stars}
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      size={16}
                      fill="#f59e0b"
                      color="#f59e0b"
                    />
                  ))}
                </div>

                <div className={styles.author}>
                  <div className={styles.name}>{item.name}</div>
                  <div className={styles.role}>{item.role}</div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}