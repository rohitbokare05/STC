import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ProblemStatement.css';

/* ─── Icons ─────────────────────────────────────────────── */

const ArrowRight = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path
      d="M10 20H30M30 20L22 12M30 20L22 28"
      stroke="white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowLeft = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path
      d="M30 20H10M10 20L18 12M10 20L18 28"
      stroke="white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ExploreArrow = () => (
  <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
    <path
      d="M1 9H23M23 9L15 1M23 9L15 17"
      stroke="white"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PdfArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M7 17L17 7M17 7H7M17 7V17"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ─── Problem Card ───────────────────────────────────────── */

const ProblemCard = ({ name, category, pdfUrl, logoColor }) => (
  <div className="problem-card">
    <div className="card-logo-area" style={{ background: logoColor || 'rgba(255,255,255,0.05)' }}>
      <div className="card-logo-inner">
        <div className="logo-placeholder-ring" />
        <div className="logo-placeholder-bar" />
      </div>
    </div>

    <div className="card-content">
      <span className="card-category-badge">{category}</span>
      <h3 className="card-problem-name">{name}</h3>
      <a href={pdfUrl} className="view-pdf-btn" target="_blank" rel="noopener noreferrer">
        <span>View PDF</span>
        <PdfArrow />
      </a>
    </div>
  </div>
);

/* ─── Problem Section ────────────────────────────────────── */

const ProblemSection = ({ type, description, problems, bgClass }) => {
  const [startIndex, setStartIndex] = useState(0);
  const totalPages = Math.ceil(problems.length / 2);
  const currentPage = Math.floor(startIndex / 2);

  const visibleProblems = problems.slice(startIndex, startIndex + 2);

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex((prev) => prev - 2);
  };

  const handleNext = () => {
    if (startIndex + 2 < problems.length) setStartIndex((prev) => prev + 2);
  };

  return (
    <div className="problem-section">
      {/* Header strip */}
      <div className={`section-header ${bgClass}`}>
        <div className="header-overlay" />
        <div className="header-text">
          <h2 className="section-type">{type}</h2>
        </div>
        <button className="explore-btn">
          Explore <ExploreArrow />
        </button>
      </div>

      {/* Body */}
      <div className="section-body">
        <p className="section-description">{description}</p>

        <div className="cards-wrapper">
          <button
            className="nav-arrow"
            onClick={handlePrev}
            disabled={startIndex === 0}
            aria-label="Previous"
          >
            <ArrowLeft />
          </button>

          <div className="cards-row">
            {visibleProblems.map((p) => (
              <ProblemCard key={p.id} {...p} />
            ))}
            {/* Placeholder if odd number */}
            {visibleProblems.length < 2 && <div className="card-placeholder" />}
          </div>

          <button
            className="nav-arrow"
            onClick={handleNext}
            disabled={startIndex + 2 >= problems.length}
            aria-label="Next"
          >
            <ArrowRight />
          </button>
        </div>

        {/* Pagination dots */}
        <div className="pagination-dots">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              className={`dot ${i === currentPage ? 'active' : ''}`}
              onClick={() => setStartIndex(i * 2)}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Data ───────────────────────────────────────────────── */

const problemData = [
  {
    id: 'high-prep',
    type: 'HIGH PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    bgClass: 'bg-high-prep',
    problems: [
      { id: 1, name: 'SMART CITY SOLUTION', category: 'Smart Cities', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 2, name: 'AI IN HEALTHCARE', category: 'Healthcare', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
      { id: 3, name: 'GREEN ENERGY GRID', category: 'Sustainability', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 4, name: 'EDU TECH PLATFORM', category: 'Education', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
    ],
  },
  {
    id: 'mid-prep',
    type: 'MID PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    bgClass: 'bg-mid-prep',
    problems: [
      { id: 1, name: 'BLOCKCHAIN FINANCE', category: 'FinTech', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 2, name: 'CYBER SECURITY', category: 'Security', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
      { id: 3, name: 'AGRI TECH CONNECT', category: 'Agriculture', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 4, name: 'DRONE LOGISTICS', category: 'Logistics', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
    ],
  },
  {
    id: 'low-prep',
    type: 'LOW PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    bgClass: 'bg-low-prep',
    problems: [
      { id: 1, name: 'WATER MANAGEMENT', category: 'Environment', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 2, name: 'WASTE TO ENERGY', category: 'Sustainability', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
      { id: 3, name: 'TRAFFIC AI CONTROL', category: 'Urban Tech', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 4, name: 'MENTAL HEALTH APP', category: 'Healthcare', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
    ],
  },
  {
    id: 'no-prep',
    type: 'NO-PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    bgClass: 'bg-no-prep',
    problems: [
      { id: 1, name: 'RAPID PROTOTYPE', category: 'Innovation', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 2, name: 'OPEN CHALLENGE', category: 'Open Track', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
      { id: 3, name: 'QUICK HACK', category: 'General', pdfUrl: '#', logoColor: 'rgba(92,52,215,0.3)' },
      { id: 4, name: 'FLASH BUILD', category: 'Speed Round', pdfUrl: '#', logoColor: 'rgba(35,27,57,0.6)' },
    ],
  },
];

/* ─── Page ───────────────────────────────────────────────── */

const ProblemStatement = () => {
  return (
    <div className="ps-page">
      <Navbar activePage="problems" />

      <div className="ps-content">
        <h1 className="ps-heading">PROBLEM STATEMENTS</h1>

        <div className="ps-sections">
          {problemData.map((section) => (
            <ProblemSection key={section.id} {...section} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProblemStatement;
