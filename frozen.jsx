// Frozen variation builders — utilitarian system.

function FrozenDashboard({ user, items, sharePanelState, hideShareCta, query }) {
  // sharePanelState: null | 'empty' | 'filled' | 'success'
  const slug = (sharePanelState === 'filled' || sharePanelState === 'success')
    ? 'design-review-may-04' : '';
  const fileName = sharePanelState && sharePanelState !== 'empty' ? 'design-review.html' : null;
  const titleText = sharePanelState && sharePanelState !== 'empty' ? 'design review' : '';

  return (
    <div className="app">
      <div className="shell">
        <header className="topbar">
          <div className="wordmark">
            <span className="logo">R</span>
            rollout
            <span className="env">internal</span>
          </div>
          <div className="who">
            <span>{user.email}</span>
            <span className="avatar">{user.initials}</span>
          </div>
        </header>

        <div className="heading">
          <div>
            <h1>Presentations</h1>
            <div className="sub">{items.length} shared · /{user.id}</div>
          </div>
          {!hideShareCta && !sharePanelState && (
            <button className="btn">
              Share new <span className="kbd" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.3)', background: 'transparent' }}>N</span>
            </button>
          )}
        </div>

        {sharePanelState && (
          <div className="share-panel-anim open">
            <div>
              <div className="share-panel">
                <div className="share-panel-head">
                  <div className="t">
                    {sharePanelState === 'success' ? 'Shared' : 'Share new presentation'}
                    {sharePanelState !== 'success' && <span className="badge">POST /presentations</span>}
                  </div>
                  <button className="x"><Icon.X /></button>
                </div>
                <div className="share-panel-inner">
                  {sharePanelState !== 'success' && (
                    <>
                      <div className={'dropzone' + (fileName ? ' has-file' : '')}>
                        <div className="dz-left">
                          <div className="dz-icon">html</div>
                          <div>
                            <div className="dz-title">
                              {fileName || 'Drop .html file or click to browse'}
                            </div>
                            <div className="dz-meta">
                              {fileName ? '142 KB · ready to upload' : 'single self-contained file'}
                            </div>
                          </div>
                        </div>
                        {fileName && (
                          <button className="btn-ghost" style={{ height: 24, padding: '0 8px', borderRadius: 3, fontSize: 11, border: '1px solid var(--hairline-strong)' }}>
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="fields">
                        <div className="field">
                          <label>Name</label>
                          <div className="input" style={{ color: titleText ? 'var(--ink)' : 'var(--muted-2)' }}>
                            {titleText || 'give it a name'}
                          </div>
                        </div>
                        <div className="field">
                          <label>URL</label>
                          <div className="preview">
                            rollout.company.com/{user.id}/<span className="slug">{slug || 'slug'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="share-actions">
                        <div className="hint">URL will be copied to your clipboard.</div>
                        <div className="actions">
                          <button className="btn btn-ghost">Cancel</button>
                          <button className="btn btn-accent" disabled={sharePanelState === 'empty'}>Share</button>
                        </div>
                      </div>
                    </>
                  )}

                  {sharePanelState === 'success' && (
                    <div className="success">
                      <div className="ok">
                        <span className="check">✓</span>
                        <span>Presentation shared. URL copied to clipboard.</span>
                      </div>
                      <div className="url-pill">
                        <span className="url">
                          https://<span className="em">rollout.company.com/{user.id}/{slug}</span>
                        </span>
                        <button className="copied">
                          <Icon.Copy /> copied
                        </button>
                      </div>
                      <div className="share-actions">
                        <div className="hint">Anyone at the company with the link can view.</div>
                        <div className="actions">
                          <button className="btn btn-ghost">Done</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="toolbar">
          <div className="search">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="7" cy="7" r="4.5"/>
              <path d="M10.5 10.5L13.5 13.5" strokeLinecap="round"/>
            </svg>
            <input placeholder="Filter presentations…" defaultValue={query || ''} readOnly />
          </div>
          <div className="stats">{items.length} {items.length === 1 ? 'presentation' : 'presentations'}</div>
        </div>

        {items.length > 0 ? (
          <div className="list">
            <div className="list-head">
              <div>Name</div>
              <div>URL</div>
              <div>Shared</div>
              <div className="col-num">Views</div>
              <div>Last viewed</div>
              <div></div>
            </div>
            {items.map(p => (
              <div className="row" key={p.id}>
                <div className="name">
                  <div className="title">{p.title}</div>
                </div>
                <div className="slug-col">/{user.id}/{p.slug}</div>
                <div className="col muted">{p.uploaded}</div>
                <div className="col num">{p.views.toLocaleString()}</div>
                <div className="col muted">{p.lastViewed}</div>
                <div></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>No presentations yet</h2>
            <p>Drop your first .html file to get a shareable link.</p>
            <button className="btn">Share new</button>
          </div>
        )}

        <footer className="foot">
          <span>rollout v0.4.2 · sso · {user.email}</span>
          <span>docs · api · help</span>
        </footer>
      </div>
    </div>
  );
}

window.FrozenDashboard = FrozenDashboard;
