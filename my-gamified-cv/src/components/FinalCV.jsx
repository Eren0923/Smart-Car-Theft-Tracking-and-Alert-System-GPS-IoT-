import React from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { exportProgress } from '../utils/storage';

const FinalCV = ({ data, isCompleted, onComplete }) => {

    // In a real app, you would pass the full state (profile + progress) to populate this
    const handleDownloadPDF = async () => {
        const element = document.getElementById('cv-content');
        if (!element) return;

        try {
            const canvas = await html2canvas(element, { scale: 2 });
            const imgData = canvas.toDataURL('image/png');

            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('cv.pdf');
        } catch (err) {
            console.error('PDF Generation failed', err);
        }
    };

    return (
        <div style={{ padding: '2rem', border: '2px solid gold', borderRadius: '8px', background: '#fffbeb' }}>
            <h2 style={{ textAlign: 'center', color: '#d97706' }}>🎉 مبروك! لقد أتممت التحدي</h2>
            <p style={{ textAlign: 'center' }}>إليك السيرة الذاتية الكاملة</p>

            <div id="cv-content" style={{ background: 'white', padding: '2rem', margin: '2rem 0', border: '1px solid #ccc' }}>
                <h1 style={{ textAlign: 'center' }}>المايسترو</h1>
                <p style={{ textAlign: 'center' }}>مهندس برمجيات | React & Node.js</p>
                <hr style={{ margin: '1rem 0' }} />

                <h3>الخبرات</h3>
                <ul>
                    <li>مهندس برمجيات أول - شركة تقنية كبرى</li>
                </ul>

                <h3>التعليم</h3>
                <ul>
                    <li>ماجستير هندسة برمجيات - 2021</li>
                    <li>بكالوريوس علوم حاسب - 2018</li>
                </ul>

                 <h3>المهارات</h3>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>CSS</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={handleDownloadPDF} style={{ padding: '0.75rem 1.5rem', background: '#d97706', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    تحميل PDF
                </button>
                <button onClick={() => alert('مشاركة الرابط قريباً!')} style={{ padding: '0.75rem 1.5rem', border: '1px solid #d97706', background: 'transparent', color: '#d97706', borderRadius: '4px', cursor: 'pointer' }}>
                    مشاركة الإنجاز
                </button>
            </div>
        </div>
    );
};

export default FinalCV;
