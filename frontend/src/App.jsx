import React, { useState } from 'react';
import axios from 'axios';
import { BookOpen, AlertCircle, CheckCircle, Rocket, Loader2 } from 'lucide-react';

export default function App() {
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!resume || !jd) return alert("Please paste both Resume and JD!");
    setLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/analyze', {
        resume_text: resume,
        jd_text: jd
      });
      // FastAPI returns a stringified JSON from Groq, so we parse it
      setResult(JSON.parse(response.data));
    } catch (error) {
      console.error("Error:", error);
      alert("Backend not running or Error processing request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Catalyst <span style={{color: '#3b82f6'}}>AI Agent</span></h1>
        <p style={styles.subtitle}>Conversational Skill Assessment & Learning Path</p>
      </header>

      <main style={styles.main}>
        {/* Input Section */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <label style={styles.label}>📄 Candidate Resume</label>
            <textarea 
              style={styles.textarea} 
              placeholder="Paste resume text here..." 
              onChange={(e) => setResume(e.target.value)}
            />
          </div>
          <div style={styles.card}>
            <label style={styles.label}>💼 Job Description</label>
            <textarea 
              style={styles.textarea} 
              placeholder="Paste JD text here..." 
              onChange={(e) => setJd(e.target.value)}
            />
          </div>
        </div>

        <button 
          onClick={handleAnalyze} 
          disabled={loading}
          style={{...styles.button, opacity: loading ? 0.7 : 1}}
        >
          {loading ? <Loader2 style={styles.spin} /> : <Rocket size={20} />}
          {loading ? 'Analyzing Proficiency...' : 'Start AI Assessment'}
        </button>

        {/* Results Section */}
        {result && (
          <div style={styles.resultContainer}>
            <div style={styles.bentoGrid}>
              
              {/* Missing Skills Card */}
              <div style={{...styles.bentoCard, gridColumn: 'span 1'}}>
                <h3 style={styles.cardTitle}><AlertCircle color="#ef4444" /> Skill Gaps</h3>
                <div style={styles.tagContainer}>
                  {result.missing_skills.map((skill, i) => (
                    <span key={i} style={styles.tag}>{skill}</span>
                  ))}
                </div>
              </div>

              {/* Interview Questions Card */}
              <div style={{...styles.bentoCard, gridColumn: 'span 1'}}>
                <h3 style={styles.cardTitle}><CheckCircle color="#10b981" /> Interview Prep</h3>
                <ul style={styles.list}>
                  {result.interview_questions.map((q, i) => (
                    <li key={i} style={styles.listItem}>{q}</li>
                  ))}
                </ul>
              </div>

              {/* Learning Plan Card - Full Width */}
              <div style={{...styles.bentoCard, gridColumn: 'span 2'}}>
                <h3 style={styles.cardTitle}><BookOpen color="#3b82f6" /> Personalised Learning Plan</h3>
                <p style={styles.planText}>{result.learning_plan}</p>
              </div>

            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px', fontFamily: 'Inter, sans-serif' },
  header: { textAlign: 'center', marginBottom: '40px' },
  title: { fontSize: '2.5rem', fontWeight: '800', color: '#1e293b', margin: '0' },
  subtitle: { color: '#64748b', fontSize: '1.1rem' },
  main: { maxWidth: '1000px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' },
  card: { display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontWeight: '600', color: '#475569', fontSize: '0.9rem' },
  textarea: { height: '250px', padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '0.95rem', resize: 'none', backgroundColor: 'white', transition: 'border 0.2s' },
  button: { width: '100%', padding: '16px', borderRadius: '12px', backgroundColor: '#1e293b', color: 'white', border: 'none', fontWeight: '600', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  resultContainer: { marginTop: '40px' },
  bentoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
  bentoCard: { backgroundColor: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', border: '1px solid #f1f5f9' },
  cardTitle: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', fontWeight: '700', marginBottom: '15px', color: '#1e293b' },
  tagContainer: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  tag: { backgroundColor: '#fee2e2', color: '#991b1b', padding: '6px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' },
  list: { paddingLeft: '20px', color: '#475569' },
  listItem: { marginBottom: '10px', lineHeight: '1.5' },
  planText: { whiteSpace: 'pre-line', color: '#475569', lineHeight: '1.6' },
  spin: { animation: 'spin 1s linear infinite' }
};