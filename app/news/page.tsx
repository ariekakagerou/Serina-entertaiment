import Link from 'next/link';
import { api } from '@/services/api';
import { formatDotDate } from '@/lib/utils';

export default async function NewsPage() {
  const articles = await api.news.getAll();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-24 max-w-5xl">
      {/* Header matching minimalist agency layout */}
      <div className="border-b border-foreground pb-3">
        <h1 className="font-sans text-3xl sm:text-4xl font-bold uppercase tracking-[0.18em] text-foreground">
          NEWS
        </h1>
      </div>

      {/* Editorial News List */}
      <ul className="divide-y divide-border">
        {articles.map((news) => (
          <li key={news.id}>
            <Link
              href={`/news/${news.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10 py-6 sm:py-7 px-1 hover:bg-secondary/35 transition-colors"
            >
              <time
                dateTime={news.date}
                className="inline-block bg-foreground text-background px-4 py-1 text-xs font-mono tracking-wider shrink-0 w-fit min-w-[116px] text-center"
              >
                {formatDotDate(news.date)}
              </time>
              <span className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-relaxed">
                {news.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
