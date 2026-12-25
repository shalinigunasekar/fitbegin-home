'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './ServicesSection.module.css';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <h2 className="section-title">Services</h2>
            <p className="section-subtitle">
              Train smarter, eat better, and recover faster with our complete
              range of services.
            </p>
          </div>
        </RevealOnScroll>

        <div className={styles.grid}>
          {SERVICES.map((service, idx) => (
            <RevealOnScroll key={service.id} delay={idx * 70}>
              <article
                className={styles.card}
                style={{ backgroundColor: service.bgColor }}
              >
                <div
                  className={`${styles.imageWrap} ${
                    service.curveVariant === 'leftDip'
                      ? styles.leftDip
                      : styles.rightRise
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={320}
                    height={260}
                    className={styles.image}
                  />
                </div>

                <div className={styles.footer}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <button
                    type="button"
                    className={styles.arrowBtn}
                    onClick={() => onSelectService(service)}
                    aria-label={`Explore ${service.title}`}
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}