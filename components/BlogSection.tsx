'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import {
  ATHLETIC_BLOG,
  BLOG_CATEGORIES,
  BlogArticle,
  FEATURED_BLOG,
  LAZINESS_BLOG,
  RUNNING_BLOG,
  RUNNING_LINKS,
} from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './BlogSection.module.css';

interface BlogSectionProps {
  onOpenArticle: (article: BlogArticle) => void;
}

export default function BlogSection({ onOpenArticle }: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section id="blog" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className={styles.headerRow}>
            <h2 className={styles.heading}>BLOG</h2>
            <button
              type="button"
              className={styles.readAllBtn}
              onClick={() => onOpenArticle(FEATURED_BLOG)}
            >
              Read Our Blog <ArrowRight size={15} />
            </button>
          </div>
        </RevealOnScroll>

        <div className={styles.bento}>
          {/* Row 1: Full-width Featured Post */}
          <RevealOnScroll>
            <article
              className={styles.featuredCard}
              onClick={() => onOpenArticle(FEATURED_BLOG)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenArticle(FEATURED_BLOG);
                }
              }}
            >
              <Image
                src={FEATURED_BLOG.image!}
                alt={FEATURED_BLOG.alt!}
                width={1200}
                height={420}
                className={styles.featuredImg}
              />

              <div className={styles.featuredTab}>
                <div className={styles.meta}>
                  <span className={styles.metaBold}>Category.</span>{' '}
                  <span className={styles.metaMuted}>
                    {FEATURED_BLOG.category} | {FEATURED_BLOG.date}
                  </span>
                </div>
                <h3 className={styles.featuredTitle}>{FEATURED_BLOG.title}</h3>
              </div>
            </article>
          </RevealOnScroll>

          {/* Row 2: Two Equal Cards */}
          <div className={styles.twoCol}>
            <RevealOnScroll>
              <article className={styles.limeCard}>
                <div>
                  <h3 className={styles.limeTitle}>{RUNNING_BLOG.title}</h3>
                  <p className={styles.limeExcerpt}>{RUNNING_BLOG.excerpt}</p>
                </div>

                <div className={styles.linkList}>
                  {RUNNING_LINKS.map((link) => (
                    <button
                      key={link.id}
                      type="button"
                      className={styles.linkRow}
                      onClick={() =>
                        onOpenArticle({
                          id: link.id,
                          title: link.label,
                          category: 'Guides',
                          content:
                            'Precision focus and steady rhythm translate directly across endurance sports and technical movement drills.',
                        })
                      }
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={15} />
                    </button>
                  ))}
                </div>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delay={80}>
              <article
                className={styles.blueCard}
                onClick={() => onOpenArticle(LAZINESS_BLOG)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenArticle(LAZINESS_BLOG);
                  }
                }}
              >
                <h3 className={styles.blueTitle}>{LAZINESS_BLOG.title}</h3>
                <div className={styles.blueImgWrap}>
                  <Image
                    src={LAZINESS_BLOG.image!}
                    alt={LAZINESS_BLOG.alt!}
                    width={420}
                    height={320}
                    className={styles.blueImg}
                  />
                </div>
              </article>
            </RevealOnScroll>
          </div>

          {/* Row 3: Two Equal Cards */}
          <div className={styles.twoCol}>
            <RevealOnScroll>
              <article
                className={styles.darkCard}
                onClick={() => onOpenArticle(ATHLETIC_BLOG)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenArticle(ATHLETIC_BLOG);
                  }
                }}
              >
                <Image
                  src={ATHLETIC_BLOG.image!}
                  alt={ATHLETIC_BLOG.alt!}
                  width={580}
                  height={360}
                  className={styles.darkImg}
                />
                <div className={styles.darkOverlay} />
                <h3 className={styles.darkTitle}>{ATHLETIC_BLOG.title}</h3>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delay={80}>
              <article className={styles.lavenderCard}>
                <div className={styles.tagsWrap}>
                  {BLOG_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        className={`${styles.tagPill} ${
                          isActive ? styles.tagActive : ''
                        }`}
                        onClick={() =>
                          setSelectedCategory((prev) =>
                            prev === category ? null : category
                          )
                        }
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className={styles.categoriesFooter}>
                  <span className={styles.viewAllLabel}>
                    {selectedCategory
                      ? `Category: ${selectedCategory}`
                      : 'View All Categories'}
                  </span>
                  <button
                    type="button"
                    className={styles.catArrowBtn}
                    aria-label="Browse selected blog category"
                    onClick={() =>
                      onOpenArticle({
                        id: 'categories-overview',
                        title: selectedCategory
                          ? `${selectedCategory.toUpperCase()} ARTICLES`
                          : 'ALL BLOG CATEGORIES',
                        category: selectedCategory ?? 'All Topics',
                        content:
                          'Explore evidence-based guides spanning nutrition, bodybuilding, recovery protocols, and everyday athletic lifestyle habits.',
                      })
                    }
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}