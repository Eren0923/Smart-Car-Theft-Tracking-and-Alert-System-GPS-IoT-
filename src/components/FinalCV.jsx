import React from 'react';
import profileData from '../data/profile.json';
import { generatePDF } from '../utils/pdf';

export default function FinalCV({ progress }) {
  const [showFull, setShowFull] = React.useState(false);

  // Check if enough levels are completed
  const completedCount = Object.values(progress).filter(p => p.status === 'completed').length;
  const isUnlocked = completedCount >= 6; // Requirement from JSON

  if (!isUnlocked) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h4>🔒 المحتوى مقفل</h4>
        <p>يجب إكمال 6 مستويات على الأقل لفتح السيرة الذاتية الكاملة.</p>
        <p>المستويات المكتملة: {completedCount} / 6</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
        <button className="btn" onClick={() => generatePDF('cv-content')} style={{ marginRight: '1rem' }}>
          تحميل PDF
        </button>
        <button className="btn" onClick={() => setShowFull(!showFull)}>
          {showFull ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}
        </button>
      </div>

      <div
        id="cv-content"
        style={{
          background: 'white',
          padding: '2rem',
          color: '#333',
          textAlign: 'right',
          border: '1px solid #ddd',
          borderRadius: '8px'
        }}
      >
        <header style={{ borderBottom: '2px solid #333', paddingBottom: '1rem', marginBottom: '2rem' }}>
          <h1>{profileData.name}</h1>
          <h3>{profileData.headline}</h3>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            {profileData.location} | {profileData.contact.email} | {profileData.contact.linkedin}
          </div>
        </header>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>نبذة عني</h3>
          <p>{profileData.about}</p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>الخبرة</h3>
          {profileData.experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{exp.title}</strong>
                <span>{exp.years}</span>
              </div>
              <div>{exp.company}</div>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>التعليم</h3>
          {profileData.education.map(edu => (
            <div key={edu.id} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{edu.degree}</strong>
                <span>{edu.year}</span>
              </div>
              <div>{edu.school}</div>
            </div>
          ))}
        </section>

        <section>
          <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>المهارات</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {profileData.skills.map(skill => (
              <span key={skill.id} style={{ background: '#eee', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
