import Link from 'next/link';
import { Button } from '../../components/ui/button';
import styles from './page.module.css';

const features = [
  {
    title: 'Academic Year Management',
    description:
      'Create and manage school sessions with start/end dates. Set active years and organize your academic calendar.',
  },
  {
    title: 'Class Management',
    description:
      'Organise cohorts within each academic year. Assign students and track class-level information.',
  },
  {
    title: 'Student Management',
    description:
      'Register students with unique numbers, names, and class assignments. Filter and search student records.',
  },
  {
    title: 'Subjects & Coefficients',
    description:
      'Maintain a subject catalogue with unique codes. Assign subjects to classes with weighted coefficients.',
  },
  {
    title: 'Marks Entry',
    description:
      'Record assessment scores across three sequences per subject. Decimal scores supported, validated 0-20.',
  },
  {
    title: 'Results & Rankings',
    description:
      'Automatic subject averages, weighted general averages, competition ranking, and performance comments.',
  },
  {
    title: 'Printable Report Cards',
    description:
      'Generate professional, printable student report cards with all sequences, averages, rank, and comments.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Set Up Academic Information',
    description:
      'Create academic years, classes, subjects with coefficients, and enrol students into classes.',
  },
  {
    number: '02',
    title: 'Enter Student Marks',
    description:
      'Record assessment scores for each sequence. The interface guides you through every student and subject.',
  },
  {
    number: '03',
    title: 'View Results & Print Reports',
    description:
      'Automatic calculations produce rankings and report cards ready for printing or distribution.',
  },
];

export default function LandingPage() {
  return (
    <>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo} aria-label="Acadly home">
            <span className={styles.logoMark}>A</span>
            <span className={styles.logoText}>Acadly</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Main navigation">
            <Link href="#features" className={styles.navLink}>
              Features
            </Link>
            <Link href="#about" className={styles.navLink}>
              About
            </Link>
          </nav>
          <div className={styles.navActions}>
            <Link href="/dashboard" className={styles.navLink}>
              Dashboard
            </Link>
            <Link href="/academic-years">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>
                School Marks & Report Cards Management
              </p>
              <h1 id="hero-title" className={styles.heroTitle}>
                Simplifying Academic Management.
              </h1>
              <p className={styles.heroText}>
                Acadly helps schools manage academic years, classes, students,
                subjects, and marks — all the way to professional, printable
                report cards. Built for administrators and teachers.
              </p>
              <div className={styles.heroActions}>
                <Link href="/academic-years">
                  <Button size="lg">Start Free</Button>
                </Link>
                <Link href="#features">
                  <Button variant="secondary" size="lg">
                    Explore Features
                  </Button>
                </Link>
              </div>
              <p className={styles.heroNote}>
                No credit card required · No authentication needed to explore
              </p>
            </div>
            <div className={styles.heroVisual} aria-hidden="true">
              <DashboardPreview />
            </div>
          </div>
        </section>

        <section
          id="features"
          className={styles.features}
          aria-labelledby="features-title"
        >
          <div className={styles.sectionInner}>
            <header className={styles.sectionHeader}>
              <h2 id="features-title" className={styles.sectionTitle}>
                Features
              </h2>
              <p className={styles.sectionText}>
                Everything you need to manage academic records and generate
                reports.
              </p>
            </header>
            <div className={styles.featuresGrid}>
              {features.map((feature, index) => (
                <article key={feature.title} className={styles.featureCard}>
                  <div className={styles.featureIcon}>{index + 1}</div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureText}>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className={styles.howItWorks}
          aria-labelledby="how-title"
        >
          <div className={styles.sectionInner}>
            <header className={styles.sectionHeader}>
              <h2 id="how-title" className={styles.sectionTitle}>
                How It Works
              </h2>
              <p className={styles.sectionText}>
                Three simple steps from setup to professional report cards.
              </p>
            </header>
            <div className={styles.stepsGrid}>
              {steps.map((step) => (
                <article key={step.title} className={styles.stepCard}>
                  <div className={styles.stepNumber}>{step.number}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="cta-title">
          <div className={styles.ctaInner}>
            <h2 id="cta-title" className={styles.ctaTitle}>
              Ready to simplify academic management?
            </h2>
            <p className={styles.ctaText}>
              Join schools using Acadly to streamline marks entry, rankings, and
              report cards.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/academic-years">
                <Button size="lg">Get Started Free</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" size="lg">
                  View Dashboard Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer} role="contentinfo">
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Link
              href="/"
              className={styles.footerLogo}
              aria-label="Acadly home"
            >
              <span className={styles.logoMark}>A</span>
              <span className={styles.logoText}>Acadly</span>
            </Link>
            <p className={styles.footerTagline}>
              Simplifying Academic Management.
            </p>
          </div>
          <nav className={styles.footerNav} aria-label="Footer navigation">
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>Product</h4>
              <ul>
                <li>
                  <Link href="/academic-years">Academic Years</Link>
                </li>
                <li>
                  <Link href="/classes">Classes</Link>
                </li>
                <li>
                  <Link href="/students">Students</Link>
                </li>
                <li>
                  <Link href="/subjects">Subjects</Link>
                </li>
                <li>
                  <Link href="/marks">Marks Entry</Link>
                </li>
                <li>
                  <Link href="/reports">Reports</Link>
                </li>
              </ul>
            </div>
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>Resources</h4>
              <ul>
                <li>
                  <Link href="#features">Features</Link>
                </li>
                <li>
                  <Link href="#about">How It Works</Link>
                </li>
                <li>
                  <Link href="/dashboard">Dashboard Demo</Link>
                </li>
              </ul>
            </div>
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>Company</h4>
              <ul>
                <li>
                  <Link href="#">About</Link>
                </li>
                <li>
                  <Link href="#">Contact</Link>
                </li>
              </ul>
            </div>
          </nav>
          <div className={styles.footerBottom}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} Acadly. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

function DashboardPreview() {
  return (
    <div className={styles.preview}>
      <div className={styles.previewHeader}>
        <div className={styles.previewDots}>
          <span />
          <span />
          <span />
        </div>
        <span className={styles.previewTitle}>Dashboard — Acadly</span>
      </div>
      <div className={styles.previewContent}>
        <div className={styles.previewSidebar}>
          <div className={styles.previewBrand}>
            <span className={styles.previewLogoMark}>A</span>
            <span>Acadly</span>
          </div>
          <nav className={styles.previewNav}>
            {[
              'Dashboard',
              'Academic Years',
              'Classes',
              'Students',
              'Subjects',
              'Marks',
              'Reports',
            ].map((item, i) => (
              <div
                key={item}
                className={`${styles.previewNavItem} ${
                  i === 0 ? styles.previewNavActive : ''
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.previewMain}>
          <div className={styles.previewTopbar}>
            <span className={styles.previewPageTitle}>Dashboard</span>
            <div className={styles.previewUser}>AD Administrator</div>
          </div>
          <div className={styles.previewGrid}>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTitle}>Academic Years</div>
              <div className={styles.previewCardDesc}>
                Create sessions, set active year
              </div>
              <div className={styles.previewCardAction}>Open</div>
            </div>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTitle}>Classes</div>
              <div className={styles.previewCardDesc}>
                Organise cohorts per year
              </div>
              <div className={styles.previewCardAction}>Open</div>
            </div>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTitle}>Students</div>
              <div className={styles.previewCardDesc}>
                Enrol and manage learners
              </div>
              <div className={styles.previewCardAction}>Open</div>
            </div>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTitle}>Subjects</div>
              <div className={styles.previewCardDesc}>
                Catalogue with coefficients
              </div>
              <div className={styles.previewCardAction}>Open</div>
            </div>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTitle}>Marks</div>
              <div className={styles.previewCardDesc}>
                Record three sequences per subject
              </div>
              <div className={styles.previewCardAction}>Open</div>
            </div>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTitle}>Reports</div>
              <div className={styles.previewCardDesc}>
                Rankings & printable report cards
              </div>
              <div className={styles.previewCardAction}>Open</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
