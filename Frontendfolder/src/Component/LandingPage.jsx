
import React, { useState } from 'react';
import './LandingPage.css';

export default function LandingPage({ onOpenAuth, onOpenIde }) {
  const [suggestionStatus, setSuggestionStatus] = useState('pending');
  const [prStatus, setPrStatus] = useState('pending');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="landing-backdrop">
      <div className="browser-shell">
       
        <header className="landing-nav">
          <div
            className="brand-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            
            <span>DevLens AI</span>
          </div>

          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#integrations">Pricing</a>
            <a href="#footer">Docs</a>
            <button className="btn-dark btn-nav" onClick={onOpenAuth}>
              Get Started
            </button>
          </nav>
        </header>

       
        <section className="hero-section">
          <div className="hero-copy">
            <p className="powered-top">Powered by Devlens AI</p>
            <h1>Automated Code Review, Powered By AI</h1>
            <p>Smarter, faster code analysis and bug detection powered by AI.</p>
            <div className="hero-actions">
              <button className="btn-dark" onClick={onOpenAuth}>
                Start Free Trial
              </button>
              <button className="btn-outline" onClick={onOpenIde}>
                Watch Demo
              </button>
            </div>
          </div>

          <div className="hero-visual">
          
            <div className="mini-window diff-window">
              <div className="mini-chrome">
                <div className="traffic-lights small">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <div className="mini-url">reviewai.dev/diff</div>
              </div>
              <div className="diff-toolbar">
                <span className="diff-file">src/refactor/engine.ts</span>
                <span className="diff-stats">
                  <em className="stat-del">-3</em> <em className="stat-add">+6</em>
                </span>
              </div>
              <div className="diff-split">
                <div className="diff-col">
                  <div className="diff-line"><span>1</span><code>function parseTree(node) &#123;</code></div>
                  <div className="diff-line"><span>2</span><code>  if (!node) return null;</code></div>
                  <div className="diff-line removed"><span>3</span><code>- const res = scanLegacy(node);</code></div>
                  <div className="diff-line removed"><span>4</span><code>- return res.items.map(x =&gt; x);</code></div>
                  <div className="diff-line"><span>5</span><code>&#125;</code></div>
                  <div className="diff-line"><span>6</span><code>export default parseTree;</code></div>
                  <div className="diff-line"><span>7</span><code>async function getUsers() &#123;</code></div>
                  <div className="diff-line"><span>8</span><code>  const response = await fetch(&quot;/api/users&quot;);</code></div>
                  <div className="diff-line removed"><span>9</span><code>- if (!response.ok) throw new Error(&quot;Failed&quot;);</code></div>
                  <div className="diff-line removed"><span>10</span><code>- const data = await response.json();</code></div>
                  <div className="diff-line"><span>11</span><code>  data.forEach(user =&gt; &#123;</code></div>
                  <div className="diff-line"><span>12</span><code>    console.log(user.name, user.email);</code></div>
                  <div className="diff-line"><span>13</span><code>  &#125;);</code></div>
                  <div className="diff-line"><span>14</span><code>&#125;</code></div>
                  <div className="diff-line"><span>15</span><code>getUsers();</code></div>
                </div>
                <div className="diff-col">
                  <div className="diff-line"><span>1</span><code>function parseTree(node: AST) &#123;</code></div>
                  <div className="diff-line"><span>2</span><code>  if (!node?.body) return [];</code></div>
                  <div className="diff-line added"><span>3</span><code>+ const res = scanFast(node);</code></div>
                  <div className="diff-line added"><span>4</span><code>+ return res.items.filter(Boolean);</code></div>
                  <div className="diff-line added"><span>5</span><code>+ // O(n) memoized lookup</code></div>
                  <div className="diff-line"><span>6</span><code>&#125;</code></div>
                  <div className="diff-line"><span>7</span><code>async function getUsers() &#123;</code></div>
                  <div className="diff-line"><span>8</span><code>  const response = await fetch(&quot;/api/users&quot;);</code></div>
                  <div className="diff-line added"><span>9</span><code>+ const res = scanFast(node);</code></div>
                  <div className="diff-line added"><span>10</span><code>+ return res.items.filter(Boolean);</code></div>
                  <div className="diff-line added"><span>11</span><code>+ // O(n) memoized lookup</code></div>
                  <div className="diff-line"><span>12</span><code>  data.forEach(user =&gt; &#123;</code></div>
                  <div className="diff-line"><span>13</span><code>    console.log(&quot;Name:&quot;, user.name);</code></div>
                  <div className="diff-line"><span>14</span><code>  &#125;);</code></div>
                  <div className="diff-line"><span>15</span><code>&#125;</code></div>
                </div>
              </div>
            </div>

           
            <div className="ai-suggestion-card">
              <div className="ai-card-header">
                <span className="sparkle-icon">✦</span>
                <strong>AI Suggestion</strong>
              </div>
              <p>Refactoring suggestion logic with instant AI improvements.</p>
              {suggestionStatus === 'pending' ? (
                <div className="ai-card-actions">
                  <button
                    className="btn-dark btn-xs"
                    onClick={() => setSuggestionStatus('accepted')}
                  >
                    Accept
                  </button>
                  <button
                    className="btn-outline btn-xs"
                    onClick={() => setSuggestionStatus('ignored')}
                  >
                    Ignore
                  </button>
                </div>
              ) : (
                <div className="ai-card-feedback">
                  <span>
                    {suggestionStatus === 'accepted'
                      ? '✓ Patch applied to branch'
                      : 'Suggestion dismissed'}
                  </span>
                  <button onClick={() => setSuggestionStatus('pending')}>Undo</button>
                </div>
              )}
            </div>
          </div>
        </section>

        
        <section className="features-grid" id="features">
          <article className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2l1.88 1.88" />
                <path d="M14.12 3.88L16 2" />
                <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
                <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
                <path d="M12 20v-9" />
                <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
                <path d="M6 13H2" />
                <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
                <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
                <path d="M22 13h-4" />
                <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
              </svg>
            </div>
            <h3>Automated Bug Detection</h3>
            <p>Detect issues and code smells before they reach production.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h3>Security Scanning</h3>
            <p>Find vulnerabilities and compliance risks automatically.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="18" r="3" />
                <circle cx="6" cy="6" r="3" />
                <path d="M6 21V9a9 9 0 0 0 9 9" />
              </svg>
            </div>
            <h3>Refactoring Suggestions</h3>
            <p>Optimize and streamline logic with instant AI improvements.</p>
          </article>
        </section>

     
        <section className="logo-strip">
          <div className="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.15v3.19c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>GitHub</span>
          </div>
          <div className="partner-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.65 14.39 12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94Z" />
            </svg>
            <span>GitLab</span>
          </div>
          <div className="partner-logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 0 1 4 0v5a2 2 0 1 1-4 0v-5zM9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 0 1 0 4H4a2 2 0 1 1 0-4h5zm9 2a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 0 1-4 0V4a2 2 0 1 1 4 0v5zm-2 9a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 0 1 0-4h5a2 2 0 1 1 0 4h-5z" />
            </svg>
            <span>slack</span>
          </div>
          <div className="partner-logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>partners</span>
          </div>
        </section>

       
        <section className="integrations-section" id="integrations">
          <div className="integrations-copy">
            <h2>
              Integrates with
              <br />
              GitHub &amp; GitLab
            </h2>
            <p className="integrations-lead">
              Integrates seamlessly with GitHub notifications, pull requests, and
              automated branch review checks.
            </p>

            <div className="integration-item">
              <h4>Custom Rulesets</h4>
              <p>
                Configure team-specific rules to catch vulnerabilities, enforce style
                guides, and verify compliance checks.
              </p>
            </div>

            <div className="integration-item">
              <h4>Code Refactoring</h4>
              <p>
                Automatically optimize and streamline complex logic with instant AI
                improvements right inside your pull requests.
              </p>
            </div>
          </div>

          <div className="integrations-visual">
            <div className="mini-window pr-window">
              <div className="mini-chrome">
                <div className="traffic-lights small">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <div className="mini-url">github.com/org/app/pull/42</div>
              </div>

              <div className="pr-header-bar">
                <div className="pr-brand">
                  
                  <strong>ReviewAI</strong>
                  <span className="pr-crumb">Branch checking</span>
                </div>
                <span className="pr-status-pill">Checks passed</span>
              </div>

              <div className="pr-body">
                <aside className="pr-sidebar">
                  <div className="pr-side-item active">Changed files (3)</div>
                  <div className="pr-side-item">Security alerts (0)</div>
                  <div className="pr-side-item">Suggestions (2)</div>
                </aside>

                <div className="pr-content">
                  <div className="pr-code-block">
                    <div className="diff-line removed"><code>- const token = req.query.key;</code></div>
                    <div className="diff-line added"><code>+ const token = req.headers[&apos;x-api-key&apos;];</code></div>
                  </div>
                  <div className="pr-comment-box">
                    <div className="pr-comment-meta">
                      <span className="bot-badge">AI</span>
                      <strong>ReviewAI Bot</strong>
                      <span>commented just now</span>
                    </div>
                    <p>Move sensitive credentials out of query parameters to headers.</p>
                    <div className="pr-comment-actions">
                      {prStatus === 'pending' ? (
                        <>
                          <button onClick={() => setPrStatus('accepted')}>Accept</button>
                          <button onClick={() => setPrStatus('ignored')}>Ignore</button>
                        </>
                      ) : (
                        <span className="pr-applied">
                          {prStatus === 'accepted' ? '✓ Committed suggestion' : 'Dismissed'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-tooltip">
              Interactive webhook notifications and branch checking.
            </div>
          </div>
        </section>

       
        <section className="partner-proof">
          <p className="proof-label">PartnerProof Strip</p>
          <div className="logo-strip wide">
            <span className="partner-logo bold">GitHub</span>
            <span className="partner-logo">GitLab</span>
            <span className="partner-logo bold">slack</span>
            <span className="partner-logo">partner.io</span>
            <span className="partner-logo bold">GitHub</span>
            <span className="partner-logo">ComputeAI</span>
          </div>
        </section>

        <footer className="landing-footer" id="footer">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <div className="brand-logo light">
                
                <span>Devlens AI</span>
              </div>
              <p>Building the future of code analysis.</p>
              <div className="social-row">
                <a href="#footer" aria-label="GitHub">G</a>
                <a href="#footer" aria-label="X">𝕏</a>
                <a href="#footer" aria-label="LinkedIn">in</a>
              </div>
            </div>

            <div className="footer-col">
              <h5>Product</h5>
              <a href="#features">Features</a>
              <a href="#integrations">Pricing</a>
              <a href="#footer">Roadmap</a>
            </div>

            <div className="footer-col">
              <h5>Resources</h5>
              <a href="#footer">Docs</a>
              <a href="#footer">API</a>
              <a href="#footer">Changelog</a>
            </div>

            <div className="footer-col">
              <h5>Company</h5>
              <a href="#footer">About</a>
              <a href="#footer">Blog</a>
              <a href="#footer">Careers</a>
            </div>

            <div className="footer-newsletter">
              <h5>Subscribe to our newsletter</h5>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit">Subscribe</button>
              </form>
              {subscribed && (
                <span className="subscribe-note">Thanks for subscribing!</span>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 DevlensAI. All rights reserved.</span>
            <div className="footer-legal">
              <a href="#footer">Privacy Policy</a>
              <a href="#footer">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}