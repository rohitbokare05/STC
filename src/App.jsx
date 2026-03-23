import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProblemStatement from './pages/ProblemStatement';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Placeholder home — replace with your friend's landing page component */}
        <Route
          path="/"
          element={
            <div style={{ color: '#fff', background: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
              <p>Landing page goes here. <a href="/problem-statement" style={{ color: '#FFDDFF' }}>Go to Problem Statements →</a></p>
            </div>
          }
        />
        <Route path="/problem-statement" element={<ProblemStatement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
