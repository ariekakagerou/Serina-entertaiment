import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react';
import { api } from '@/services/api';
import { Button } from '@/components/ui/button';

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await api.news.getById(slug);

  if (!article) {
    notFound();
  }

  const bodyParagraphs =
    article.paragraphs && article.paragraphs.length > 0
      ? article.paragraphs
      : [article.content];

  return (
    <article className="container mx-auto px-4 py-10 sm:py-14 max-w-4xl">
      <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/news"
          className="text-xs uppercase tracking-widest font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>
        <span className="text-[11px] font-mono uppercase tracking-widest text-champagne">
          {article.categoryLabel || article.category}
        </span>
      </div>

      <header className="space-y-5 mb-10">
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-primary" /> {article.date}
          </span>
          {article.readTime && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-champagne" /> {article.readTime}
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-bold leading-tight">
          {article.title}
        </h1>
      </header>

      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-border mb-12 shadow-lg bg-secondary">
        <Image
          src={article.thumbnail}
          alt={article.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      <div className="space-y-6 text-base sm:text-lg leading-relaxed text-muted-foreground font-light border-b border-border pb-12 mb-12">
        {bodyParagraphs.map((para, i) => (
          <p key={i} className={i === 0 ? 'text-foreground font-normal text-xl leading-relaxed' : ''}>
            {para}
          </p>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-champagne mb-1">
            Press &amp; Talent Inquiries
          </p>
          <p className="font-heading text-xl font-bold">
            Need Press Stills or Interview Scheduling?
          </p>
        </div>
        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
          <Link href="/contact" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto rounded-full text-xs uppercase tracking-widest cursor-pointer">
              <Share2 className="w-3.5 h-3.5 mr-2" /> Press Office
            </Button>
          </Link>
          <Link href="/booking" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto bg-primary text-primary-foreground rounded-full text-xs uppercase tracking-widest cursor-pointer">
              Book Talent
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
