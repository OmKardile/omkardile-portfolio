import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { applications } from '@/data/applications';
import { projects, site } from '@/data/site';
import { buildScans } from '@/data/builds';

export const dynamicParams = false;

/* /for/[slug] — the per-application pages from [1.6.0]: one page per
   target, built from one data file (src/data/applications.ts), noindex
   and outside the sitemap. The slug names which application the page was
   written for — counting waits for the analytics work. Unlisted is not
   private, so everything here is constructive, public-documentation-only,
   and the proofs are projects already verified from their repos.

   [1.6.2] refinement pass, from the rendered-page audit (desktop + 375px):
   1. the title block stops cramming three jobs into one paragraph — H1,
      then the role on its own line, then the format line, with the
      specimen disclosure set apart in small muted text;
   2. the three proofs become cards — border, stack chips instead of a
      dash-joined line, the verified-scan line in its own mono row, and a
      links row so a reader can open the live products, not just the repos;
   3. the notes hang properly — a two-column grid puts the body under the
      title, not under the number, on every width;
   4. the honesty footer stops being a wall — three scannable mono rows;
   5. the header labels wrap instead of colliding on narrow screens.
   The verifier (scripts/verify-for-pages.py) still holds the page to its
   exact phrases: SPECIMEN · NOT AN APPLICATION, CLAIMS NOTHING, THREE
   NOTES ON, verified from the repo manifest, /resume.pdf, noindex. */

export async function generateStaticParams() {
  return applications.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = applications.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: `For ${a.company} — ${a.role}`,
    description: `Omkar Kardile's page for the ${a.role} application at ${a.company}: three notes on ${a.product} and the shipped proofs that match the role.`,
    robots: { index: false, follow: false },
  };
}

const RULE: React.CSSProperties = {
  border: 'none',
  borderTop: '1px dashed var(--line-strong)',
  margin: '1.6rem 0',
};

const label: React.CSSProperties = {
  fontSize: '0.62rem',
  letterSpacing: '0.14em',
  color: 'var(--muted)',
  fontFamily: 'var(--mono)',
};

const chip: React.CSSProperties = {
  fontFamily: 'var(--mono)',
  fontSize: '0.68rem',
  border: '1px solid var(--line)',
  borderRadius: '999px',
  padding: '0.1rem 0.55rem',
  color: 'var(--muted)',
  whiteSpace: 'nowrap',
};

const card: React.CSSProperties = {
  border: '1px solid var(--line)',
  borderRadius: '10px',
  padding: 'clamp(0.9rem, 2.5vw, 1.15rem)',
  marginBlock: '0.9rem',
};

export default async function ForPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = applications.find((x) => x.slug === slug);
  if (!a) notFound();

  const proofs = a.proofs.map((s) => {
    const p = projects.find((x) => x.slug === s);
    if (!p) throw new Error(`application ${a.slug} references unknown proof ${s}`);
    return { p, scan: buildScans.find((b) => b.slug === s) };
  });

  // The Drive link, back by request [1.6.2]: the resume people click is the
  // Drive file, taken from site.ts's socials so it can't drift from the nav,
  // the home CTA and the receipt. The on-site /resume.pdf stays for parsers.
  const resumeDrive =
    site.socials?.find((s) => s.label === 'Resume')?.href ?? '/resume.pdf';

  return (
    <section className="section container" aria-labelledby="for-title">
      <div style={{ maxWidth: '42rem', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            rowGap: '0.25rem',
            columnGap: '1rem',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <p style={{ ...label, margin: 0 }}>
            {a.status === 'application' ? 'UNLISTED · FOR ONE READER' : 'SPECIMEN · NOT AN APPLICATION · UNLISTED'}
          </p>
          <p style={{ ...label, margin: 0 }}>
            {a.status === 'application' && a.sent ? `SENT ${a.sent}` : 'NO DATE — CLAIMS NOTHING'}
          </p>
        </div>
        <hr style={RULE} />
        <h1 id="for-title" style={{ fontSize: 'clamp(1.6rem, 5vw, 2rem)', letterSpacing: '-0.01em', margin: 0 }}>
          For {a.company}
        </h1>
        <p style={{ margin: '0.45rem 0 0', fontSize: '0.98rem', fontWeight: 600 }}>{a.role}</p>
        <p style={{ color: 'var(--muted)', margin: '0.3rem 0 0', fontSize: '0.92rem' }}>
          Three notes on {a.product}, written from its public documentation — and the three
          shipped proofs that match the role.
        </p>
        {a.status !== 'application' && (
          <p style={{ ...label, margin: '0.9rem 0 0', lineHeight: 1.7, letterSpacing: '0.08em', fontSize: '0.6rem' }}>
            A SPECIMEN PAGE — THE FORMAT A REAL APPLICATION GETS, SEEDED ON PRODUCTS THIS
            WORK ALREADY OVERLAPS.
          </p>
        )}
        <hr style={RULE} />
        <p style={{ margin: 0, fontSize: '1.02rem' }}>{a.fit}</p>
        <hr style={RULE} />

        <p style={label}>THREE NOTES ON {a.product.toUpperCase()}</p>
        <div style={{ marginTop: '0.9rem', display: 'grid', rowGap: '1.2rem' }}>
          {a.notes.map((n, i) => (
            <div
              key={n.title}
              style={{ display: 'grid', gridTemplateColumns: '2.1rem 1fr', columnGap: '0.35rem' }}
            >
              <span
                className="mono"
                style={{ color: 'var(--muted)', fontSize: '0.72rem', paddingTop: '0.15rem' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h2 style={{ fontSize: '1.02rem', margin: 0, fontWeight: 600 }}>{n.title}</h2>
                <p
                  style={{
                    margin: '0.35rem 0 0',
                    color: 'var(--muted)',
                    fontSize: '0.92rem',
                    lineHeight: 1.6,
                  }}
                >
                  {n.note}
                </p>
              </div>
            </div>
          ))}
        </div>
        <hr style={RULE} />

        <p style={label}>THE PROOFS THAT MATCH THIS ROLE</p>
        {proofs.map(({ p, scan }) => (
          <div key={p.slug} style={card}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                rowGap: '0.2rem',
                columnGap: '1rem',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <strong style={{ fontSize: '1rem' }}>{p.title.split(' — ')[0]}</strong>
              <span style={{ ...label, color: 'var(--green)', whiteSpace: 'nowrap' }}>
                ● {p.status.toUpperCase()} · {p.year}
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.55rem' }}>
              {p.stack.split(' · ').map((s) => (
                <span key={s} style={chip}>
                  {s}
                </span>
              ))}
            </div>
            {scan && (
              <p style={{ ...label, margin: '0.6rem 0 0', color: 'var(--green)' }}>
                ● verified from the repo manifest: {scan.files} tracked files
              </p>
            )}
            <p style={{ margin: '0.55rem 0 0', fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.6 }}>
              {p.summary}
            </p>
            <p
              style={{
                margin: '0.6rem 0 0',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.3rem 1.1rem',
                fontSize: '0.85rem',
              }}
            >
              {p.links?.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" data-hint={`${l.label} · new tab`}>
                  {l.label} ↗
                </a>
              ))}
            </p>
          </div>
        ))}
        <hr style={RULE} />

        <p style={{ margin: 0, fontSize: '0.95rem' }}>
          The resume is{' '}
          <a href={resumeDrive} target="_blank" rel="noopener noreferrer" data-hint="The resume">
            on Google Drive
          </a>{' '}
          — one page, rendered from the same data files this site renders from. The forwardable
          version of the proofs is{' '}
          <Link href="/receipt" data-hint="The candidate receipt">
            /receipt
          </Link>
          . Questions worth more than a form answer: {site.email}
        </p>
        <hr style={RULE} />
        <div style={{ display: 'grid', rowGap: '0.3rem' }}>
          <p style={{ ...label, margin: 0 }}>UNLISTED BY DESIGN — NOINDEX, OUTSIDE THE SITEMAP</p>
          <p style={{ ...label, margin: 0 }}>
            UNLISTED IS NOT PRIVATE, SO THE NOTES STAY CONSTRUCTIVE AND PUBLIC-INFO ONLY
          </p>
          <p style={{ ...label, margin: 0 }}>
            EMAIL LINK SCANNERS CAN INFLATE ANYTHING THIS PAGE COUNTS, SO IT COUNTS NOTHING
          </p>
        </div>
      </div>
    </section>
  );
}
