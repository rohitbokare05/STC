import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ProblemStatement.css';

const HEADER_IMAGE_HIGH = 'https://www.figma.com/api/mcp/asset/2838dd46-2253-42a1-a91b-ee54a507555f';
const HEADER_IMAGE_MID = 'https://www.figma.com/api/mcp/asset/5a690804-8a7c-4576-ac1f-ce9a9a444908';
const HEADER_IMAGE_LOW = 'https://www.figma.com/api/mcp/asset/6df8bc13-3854-472f-ae3b-b3839b23bda1';
const HEADER_IMAGE_NO = 'https://www.figma.com/api/mcp/asset/cd6c5e14-8373-41b2-a04c-fe9358f9bd00';
const CARD_LOGO_IMAGE = 'https://www.figma.com/api/mcp/asset/ac881a8c-e12f-4145-accb-a800b8d4ddf5';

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

const ProblemCard = ({ name, category, pdfUrl }) => (
  <div className="problem-card">
    <div className="card-logo-area">
      <img src={CARD_LOGO_IMAGE} alt="" className="card-logo-image" />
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

const ProblemSection = ({ type, description, problems, headerImage }) => {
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
      <div className="section-header">
        <img src={headerImage} alt="" className="section-header-image" />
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

        {totalPages > 1 && (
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
        )}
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
    headerImage: HEADER_IMAGE_HIGH,
    problems: [
      { id: 1, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 2, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 3, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 4, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
    ],
  },
  {
    id: 'mid-prep',
    type: 'MID PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    headerImage: HEADER_IMAGE_MID,
    problems: [
      { id: 1, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 2, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 3, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 4, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
    ],
  },
  {
    id: 'low-prep',
    type: 'LOW PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    headerImage: HEADER_IMAGE_LOW,
    problems: [
      { id: 1, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 2, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 3, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 4, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
    ],
  },
  {
    id: 'no-prep',
    type: 'NO-PREP',
    description:
      'The problem statement drops in early April, with a 2.5–3 week window for complex problem solving.',
    headerImage: HEADER_IMAGE_NO,
    problems: [
      { id: 1, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 2, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 3, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
      { id: 4, name: 'PROBLEM NAME', category: 'Category', pdfUrl: '#' },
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
