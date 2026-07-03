import React, { useState, useEffect } from 'react';
import axios from 'axios';
const API_BASE_URL = window.location.hostname === 'localhost' ? 'http://localhost:8080' : 'https://my-portfolio-backend-1fbr.onrender.com';

function Admin() {
    const [message, setMessage] = useState('');

    // 1. MASTER FORMS STATES FOR ALL PORTFOLIO DATA
    const [profile, setProfile] = useState({ name: '', title: '', about_text: '', skills: '', email: '', github: '' });
    const [newProject, setNewProject] = useState({ title: '', description: '', image_url: '', live_link: '', github_link: '' });
    const [newCert, setNewCert] = useState({ name: '', issuer: '', date: '', download_url: '' });
    const [newExp, setNewExp] = useState({ year: '', role: '', company: '', desc: '' });
    

    // 2. FETCH CORE DATA UPON PANEL BOOTUP
    useEffect(() => {
        axios.get(`${API_BASE_URL}/api/profile`)
            .then(res => {
                setProfile({
                    name: res.data.name,
                    title: res.data.title,
                    about_text: res.data.about_text,
                    skills: res.data.skills.join(', '),
                    email: res.data.contact.email,
                    github: res.data.contact.github
                });
            })
            .catch(() => setMessage('⚠️ Fetch issue with profile core elements.'));
    }, []);

    // 3. CORE PROFILE SUBMISSION
    const handleProfileSubmit = (e) => {
        e.preventDefault();
        const payload = {
            name: profile.name,
            title: profile.title,
            about_text: profile.about_text,
            skills: profile.skills.split(',').map(s => s.trim()),
            experience: [], // Maintained dynamically via its dedicated card form below
            contact: { email: profile.email, github: profile.github }
        };
        axios.post(`${API_BASE_URL}/api/profile/update`, payload)
            .then(() => flashMessage('🎉 Global text variables updated!'))
            .catch(() => flashMessage('❌ Profile update failed.'));
    };

    // 4. DYNAMIC PROJECTS ADDITION
    const handleProjectSubmit = (e) => {
        e.preventDefault();
        axios.post(`${API_BASE_URL}/api/projects`, newProject)
            .then(() => {
                flashMessage('🚀 New project card added live!');
                setNewProject({ title: '', description: '', image_url: '', live_link: '', github_link: '' });
            })
            .catch(() => flashMessage('❌ Failed to push project details.'));
    };

    const handleImageUpload = async (e, type) => {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];

        const formData = new FormData();
        formData.append('file', file);

        flashMessage('⏳ Uploading your system file...');

        try {
            const res = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (type === 'project') {
                setNewProject({ ...newProject, image_url: res.data.image_url });
                flashMessage('✅ Project image uploaded successfully!');
            } else if (type === 'cert') {
                setNewCert({ ...newCert, download_url: res.data.image_url });
                flashMessage('✅ Certificate image uploaded successfully!');
            }
        } catch (err) {
            flashMessage('❌ File upload failed. Check backend storage path.');
        }
    };
    // 5. DYNAMIC CERTIFICATIONS ADDITION
    const handleCertSubmit = (e) => {
        e.preventDefault();
        // Match exactly the keys your backend expects
        const certPayload = {
            name: newCert.name,
            issuer: newCert.issuer,
            date: newCert.date,
            download_url: newCert.download_url
        };
        axios.post(`${API_BASE_URL}/api/certifications`, certPayload)
            .then(() => {
                flashMessage('🏆 Certification item saved to MongoDB!');
                setNewCert({ name: '', issuer: '', date: '', download_url: '' });
            })
            .catch(() => flashMessage('❌ Failed to append certification.'));
    };

    // Helper function to auto-clear banners
    const flashMessage = (msg) => {
        setMessage(msg);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto', color: '#e2e8f0', backgroundColor: '#0f172a', fontFamily: 'sans-serif', minHeight: '100vh' }}>
            <h1 style={{ textAlign: 'center', color: '#38bdf8', marginBottom: '30px' }}>Portfolio Command Center</h1>

            {message && <div style={{ color: '#34d399', fontWeight: 'bold', background: '#1e293b', padding: '15px', borderRadius: '6px', marginBottom: '25px', border: '1px solid #34d399', textAlign: 'center' }}>{message}</div>}

            {/* --- FORM MODULE 1: BIO, ABOUT & HEADERS --- */}
            <section style={sectionBox}>
                <h2 style={sectionTitle}>1. Edit Base Branding & About Text</h2>
                <form onSubmit={handleProfileSubmit}>
                    <label style={labelStyle}>Full Display Name</label>
                    <input style={inputStyle} type="text" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} required />

                    <label style={labelStyle}>Professional Sub-Title</label>
                    <input style={inputStyle} type="text" value={profile.title} onChange={e => setProfile({ ...profile, title: e.target.value })} required />

                    <label style={labelStyle}>About/Bio Summary Block</label>
                    <textarea style={{ ...inputStyle, height: '100px' }} value={profile.about_text} onChange={e => setProfile({ ...profile, about_text: e.target.value })} required />

                    <label style={labelStyle}>Skills Badges (Comma Separated)</label>
                    <input style={inputStyle} type="text" value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} required />

                    <label style={labelStyle}>Contact Email</label>
                    <input style={inputStyle} type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} required />

                    <label style={labelStyle}>GitHub Account URL</label>
                    <input style={inputStyle} type="text" value={profile.github} onChange={e => setProfile({ ...profile, github: e.target.value })} required />

                    <button style={{ ...btnStyle, backgroundColor: '#0284c7' }} type="submit">Save Core Settings</button>
                </form>
            </section>

            {/* --- FORM MODULE 2: PROJECTS & MEDIA LINKS --- */}
            {/* --- MODULE 2: PROJECTS WITH FILE SELECTOR --- */}
            <section style={sectionBox}>
                <h2>2. Upload a New Project Card</h2>
                <form onSubmit={handleProjectSubmit}>
                    <label style={labelStyle}>Project Name</label>
                    <input style={inputStyle} type="text" value={newProject.title} onChange={e => setNewProject({ ...newProject, title: e.target.value })} required />

                    <label style={labelStyle}>Project Description</label>
                    <textarea style={{ ...inputStyle, height: '60px' }} value={newProject.description} onChange={e => setNewProject({ ...newProject, description: e.target.value })} required />

                    {/* 🔴 THIS IS THE MISSING BUTTON CHOOSE SYSTEM FILE SECTION 🔴 */}
                    <label style={labelStyle}>Select Project Photo from Your System</label>
                    <input
                        style={{ ...inputStyle, background: '#1e293b', border: '1px dashed #475569', padding: '15px' }}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, 'project')}
                    />
                    {newProject.image_url && <p style={{ fontSize: '12px', color: '#34d399' }}>Uploaded Path: {newProject.image_url}</p>}

                    <label style={labelStyle}>Live Link</label>
                    <input style={inputStyle} type="text" value={newProject.live_link} onChange={e => setNewProject({ ...newProject, live_link: e.target.value })} />

                    <label style={labelStyle}>GitHub Source Link</label>
                    <input style={inputStyle} type="text" value={newProject.github_link} onChange={e => setNewProject({ ...newProject, github_link: e.target.value })} />

                    <button style={{ ...btnStyle, backgroundColor: '#16a34a' }} type="submit">Add Project Live</button>
                </form>
            </section>
            {/* --- FORM MODULE 3: CERTIFICATIONS --- */}
            <section style={sectionBox}>
                <h2 style={sectionTitle}>3. Register a New Certification</h2>
                <form onSubmit={handleCertSubmit}>
                    <label style={labelStyle}>Certification Title</label>
                    <input style={inputStyle} type="text" placeholder="Deep Learning Specialization" value={newCert.name} onChange={e => setNewCert({ ...newCert, name: e.target.value })} required />

                    <label style={labelStyle}>Issuing Institute / Credential Entity</label>
                    <input style={inputStyle} type="text" placeholder="Coursera / Stanford University" value={newCert.issuer} onChange={e => setNewCert({ ...newCert, issuer: e.target.value })} required />

                    <label style={labelStyle}>Date of Achievement</label>
                    <input style={inputStyle} type="text" placeholder="June 2026" value={newCert.date} onChange={e => setNewCert({ ...newCert, date: e.target.value })} required />

                    <label style={labelStyle}>Certificate Media Image or View URL</label>
                    <input style={inputStyle} type="text" placeholder="https://w3.org or hosted certificate image link" value={newCert.download_url} onChange={e => setNewCert({ ...newCert, download_url: e.target.value })} />

                    <button style={{ ...btnStyle, backgroundColor: '#ea580c' }} type="submit">Publish Certificate</button>
                </form>
            </section>
        </div>
    );
}

// Visual layout helper design models
const sectionBox = { padding: '25px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', marginBottom: '35px' };
const sectionTitle = { fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#f8fafc', borderBottom: '1px solid #334155', paddingBottom: '10px' };
const labelStyle = { display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '14px', color: '#94a3b8' };
const hintStyle = { fontSize: '12px', color: '#38bdf8', display: 'block', marginTop: '-12px', marginBottom: '12px' };
const inputStyle = { width: '100%', padding: '10px', marginTop: '2px', marginBottom: '18px', borderRadius: '4px', border: '1px solid #475569', backgroundColor: '#0f172a', color: '#fff', boxSizing: 'border-box' };
const btnStyle = { width: '100%', padding: '12px', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', marginTop: '5px', transition: 'all 0.2s' };

export default Admin;