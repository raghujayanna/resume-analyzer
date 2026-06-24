import { useState } from 'react';
import axios from 'axios';

function ResumeUpload({ setAnalysis, setLoading, loading }) {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('Upload a PDF resume to get started.');

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.type !== 'application/pdf') {
      setMessage('Please select a PDF file.');
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setMessage(selectedFile ? selectedFile.name : 'Upload a PDF resume to get started.');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a resume PDF first.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);
    const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:7000';

    try {
      setLoading(true);
      setMessage('Uploading and analyzing resume...');

      const response = await axios.post(`${apiUrl}/api/resume/analyze`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const analysis = response.data.analysis;
      setAnalysis(analysis);
      setMessage('Analysis complete. Scroll down for results.');
    } catch (error) {
      console.error(error);
      setMessage('Unable to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Resume Upload</p>
        <h2 className="mt-4 text-2xl font-semibold text-white">Upload your PDF resume</h2>
        <p className="mt-2 text-slate-400">We extract text from your PDF and send it to Gemini for feedback.</p>
      </div>

      <div className="mt-8 space-y-4">
        <label className="block rounded-3xl border border-slate-800 bg-slate-950/90 p-4 text-slate-300 transition hover:border-cyan-400">
          <span className="block text-sm font-medium text-slate-300">Select PDF file</span>
          <input type="file" accept="application/pdf" className="mt-3 w-full cursor-pointer text-sm text-slate-300" onChange={handleFileChange} />
        </label>

        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4">
          <p className="text-sm text-slate-400">Selected file</p>
          <p className="mt-2 text-base font-medium text-white">{message}</p>
        </div>

        <button
          type="button"
          onClick={handleUpload}
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      </div>
    </div>
  );
}

export default ResumeUpload;
