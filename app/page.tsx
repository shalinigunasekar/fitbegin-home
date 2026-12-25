'use client';

import { useState } from 'react';
import TopBanner from '@/components/TopBanner';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import AboutSection from '@/components/AboutSection';
import FunctionalSection from '@/components/FunctionalSection';
import ServicesSection from '@/components/ServicesSection';
import ClubPromoSection from '@/components/ClubPromoSection';
import TrainersSection from '@/components/TrainersSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogSection from '@/components/BlogSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import BespokeModal, { ModalPayload } from '@/components/BespokeModal';
import { BlogArticle, ServiceItem, TrainerItem } from '@/data/homeData';
import styles from './page.module.css';

export default function HomePage() {
  const [activeModal, setActiveModal] = useState<ModalPayload | null>(null);

  const openBookingModal = (title = 'Book Your Bespoke Call') => {
    setActiveModal({
      kind: 'booking',
      badge: 'FitBegin Coaching',
      title,
      subtitle:
        'Share your fitness goals and preferred schedule. A certified coach will contact you shortly.',
    });
  };

  const handleSelectService = (service: ServiceItem) => {
    setActiveModal({
      kind: 'info',
      badge: 'Program Overview',
      title: service.title,
      subtitle: service.summary,
    });
  };

  const handleSelectTrainer = (trainer: TrainerItem) => {
    setActiveModal({
      kind: 'booking',
      badge: trainer.role,
      title: `Train with ${trainer.name}`,
      subtitle: trainer.specialty,
    });
  };

  const handleOpenArticle = (article: BlogArticle) => {
    setActiveModal({
      kind: 'info',
      badge: article.category,
      title: article.title,
      subtitle: article.content,
    });
  };

  return (
    <>
      <TopBanner
        onClaimOffer={() => openBookingModal('Claim Your Free 7-Day Studio Trial')}
      />
      <Navbar onOpenBespokeModal={() => openBookingModal('Request a Free Consultation')} />

      <main className={styles.main}>
        <HeroSection />
        <FacilitiesSection />
        <AboutSection
          onLearnMore={() =>
            setActiveModal({
              kind: 'info',
              badge: 'Our Philosophy',
              title: 'Train for Life, Not Likes',
              subtitle:
                'FitBegin focuses on purposeful functional training—combining strength, mobility, biomechanics, and supportive coaching to keep you strong outside the gym too.',
            })
          }
        />
        <FunctionalSection
          onBookTrial={() => openBookingModal('Book Your Free Movement Assessment')}
        />
        <ServicesSection onSelectService={handleSelectService} />
        <ClubPromoSection
          onExploreNow={() => openBookingModal('Schedule a Studio Tour')}
        />
        <TrainersSection onSelectTrainer={handleSelectTrainer} />
        <TestimonialsSection />
        <BlogSection onOpenArticle={handleOpenArticle} />
        <FaqSection />
      </main>

      <Footer
        onOpenCuratorModal={() => openBookingModal('Book Your Free Trial Session')}
      />

      <BespokeModal modal={activeModal} onClose={() => setActiveModal(null)} />
    </>
  );
}