import { localizedPath, type Locale } from '@/lib/i18n';
import { GITHUB_URL } from '@/lib/site';
import { BookOpen, ChevronDown, CodeXml, GitBranch } from 'lucide-react';
import Link from 'next/link';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Character } from './character';
import type { HomeCopy } from './copy';
import { Particles } from './particles';

export function HeroSection({
  copy,
  locale,
}: {
  copy: HomeCopy;
  locale: Locale;
}) {
  // Use publication order. The pre-release development builds also used 2.x numbers.
  const docs = join(process.cwd(), 'content/docs');
  const changelog = readFileSync(join(docs, 'changelog/index.en.md'), 'utf8');
  const version = changelog.match(/^##[ \t]+(\d+\.\d+\.\d+)[ \t]*$/m)?.[1];
  if (!version) throw new Error('No stable release heading in the DreamGUI changelog');

  const notes = `changelog/release-${version.replace(/\./g, '-')}`;
  const hasNotes = existsSync(join(docs, notes + (locale === 'en' ? '.en.md' : '.md')));
  const releasePath = hasNotes ? `/docs/${notes}` : '/docs/changelog';

  return (
    <section className="dgui-hero" id="overview">
      <div className="dgui-aurora" aria-hidden="true" />
      <Particles />

      <div className="dgui-container dgui-hero-grid">
        <div className="dgui-hero-copy">
          <p className="dgui-kicker">
            <CodeXml aria-hidden="true" />
            {copy.hero.kicker}
          </p>

          <h1>
            {copy.hero.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          <p className="dgui-lead">{copy.hero.lead}</p>

          <div className="dgui-actions">
            <Link className="dgui-btn dgui-btn-primary" href={localizedPath(locale, '/docs')}>
              <BookOpen aria-hidden="true" />
              {copy.hero.primary}
            </Link>
            <a
              className="dgui-btn dgui-btn-ghost"
              href={GITHUB_URL}
              rel="noreferrer"
              target="_blank"
            >
              <GitBranch aria-hidden="true" />
              {copy.hero.secondary}
            </a>
          </div>

          <ul className="dgui-tags" aria-label={copy.hero.versionsLabel}>
            <li>
              <strong>DreamGUI</strong>
              <Link
                href={localizedPath(locale, releasePath)}
                aria-label={`DreamGUI ${version} · ${copy.hero.releaseNotes}`}
              >
                {version}
              </Link>
            </li>
            {copy.versions.map(([label, value]) => (
              <li key={label}>
                <strong>{label}</strong>
                {value}
              </li>
            ))}
          </ul>
        </div>

        <div className="dgui-hero-art">
          <Character alt={copy.hero.artAlt} caption={copy.hero.artCaption} />
        </div>
      </div>

      <a className="dgui-cue" href="#sample">
        {copy.hero.scrollCue}
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
