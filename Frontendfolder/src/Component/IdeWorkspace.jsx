import React, { useState } from 'react';
import axios from 'axios';
import './IdeWorkspace.css';
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

const API_URL = 'http://localhost:3000/ai/get-review';

export default function CodeReviewPage({ user, onBackToHome }) {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [review, setReview] = useState('');
  const [error, setError] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [copied, setCopied] = useState(false);

  const codeLines = code.split('\n');

  async function reviewCode() {
    if (!code.trim()) {
      setError('Please enter or paste some code before running a review.');
      setReview('');
      setIsDrawerOpen(true);
      return;
    }

    setIsScanning(true);
    setError('');
    setReview('');
    setIsDrawerOpen(true);

    try {
      const response = await axios.post(API_URL, {
        code,
        language,
      });

      const data = response.data;
      const reviewText =
        typeof data === 'string'
          ? data
          : data?.review || data?.result || data?.message || JSON.stringify(data, null, 2);

      setReview(reviewText);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        'Failed to connect to the review server.';
      setError(`Review failed: ${message}`);
    } finally {
      setIsScanning(false);
    }
  }

  const handleCopyReview = () => {
    if (!review) return;
    navigator.clipboard.writeText(review);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="cr-page">
    
      <header className="cr-navbar">
        <div className="cr-nav-left">
          <div className="cr-brand">
            <span>DevLens AI</span>
          </div>
          <span className="cr-divider">/</span>
          <span className="cr-workspace-label">Code Review Studio</span>
        </div>

        <div className="cr-nav-right">
          <select
            className="cr-lang-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select Language"
          >
            <option value="JavaScript">JavaScript</option>
            <option value="TypeScript">TypeScript</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
            <option value="C++">C++</option>
          </select>

          {user && <span className="cr-user-chip">{user.email}</span>}

          {onBackToHome && (
            <button type="button" className="cr-btn-ghost" onClick={onBackToHome}>
              ← Back
            </button>
          )}
        </div>
      </header>

      {/* Main Editor */}
      <main className="cr-main">
        <div className="cr-editor-card">
          <div className="cr-editor-body">
            <div className="cr-line-numbers" aria-hidden="true">
              {codeLines.map((_, index) => (
                <span key={index}>{index + 1}</span>
              ))}
            </div>
            <textarea
              className="cr-code-input"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste or write your code here to inspect for bugs, security issues, and improvements..."
              spellCheck={false}
            />
          </div>
        </div>

        <div className="cr-editor-footer">
          <div className="cr-footer-meta">
            <span>{language}</span>
            <span>•</span>
            <span>{codeLines.length} lines</span>
            <span>•</span>
            <span>{code.length} chars</span>
          </div>

          <div className="cr-footer-actions">
            <div className="cr-editor-tools">
              <button
                type="button"
                className="cr-tool-btn"
                onClick={() => {
                  setCode('');
                  setReview('');
                  setError('');
                }}
              >
                Clear
              </button>
            </div>

            <button
              type="button"
              className="cr-btn-primary"
              disabled={isScanning}
              onClick={reviewCode}
            >
              {isScanning ? (
                <>
                  <span className="cr-spinner" />
                  Reviewing Code...
                </>
              ) : (
                <>
                  <span className="cr-sparkle">✦</span>
                  Review Code &amp; Find Bugs
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* Right-Side  */}
      <div
        className={`bug-drawer-overlay ${isDrawerOpen ? 'open' : ''}`}
        onClick={() => setIsDrawerOpen(false)}
      />

      <aside className={`bug-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <div className="bug-drawer-header">
          <div>
            <div className="bug-drawer-eyebrow">DevLens AI </div>
            <h2 className="bug-drawer-title">Code Review Report</h2>
          </div>
          <button
            type="button"
            className="bug-drawer-close"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close review sidebar"
          >
            ✕
          </button>
        </div>

        <div className="bug-drawer-body">
          {isScanning && (
            <div className="review-status-box">
              <span className="cr-spinner" />
              <p>Analyzing your {language} code with AI...</p>
            </div>
          )}

          {!isScanning && error && (
            <div className="review-error-box">
              <strong>Error</strong>
              <p>{error}</p>
            </div>
          )}

          {!isScanning && !error && review && (
            <div className="review-output">
              <Markdown
              rehypePlugins={[ rehypeHighlight ]}
              >{review }</Markdown>
            </div>
          )}

          {!isScanning && !error && !review && (
            <div className="review-status-box">
              <p>Click "Review Code &amp; Find Bugs" to get an AI review.</p>
            </div>
          )}
        </div>

        <div className="bug-drawer-footer">
          <button
            type="button"
            className="cr-btn-secondary"
            onClick={() => setIsDrawerOpen(false)}
          >
            Close
          </button>
          <button
            type="button"
            className="cr-btn-primary"
            onClick={handleCopyReview}
            disabled={!review || isScanning}
          >
            {copied ? 'Copied!' : 'Copy Review'}
          </button>
        </div>
      </aside>
    </div>
  );
}