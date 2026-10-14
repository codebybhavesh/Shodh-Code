import React, { useEffect, useState } from 'react';
import { FiSearch, FiExternalLink, FiTrash2 } from 'react-icons/fi';
import './Problems.css';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    setBookmarks(stored);
  }, []);

  const removeBookmark = (id) => {
    const next = bookmarks.filter(b => b.id !== id);
    setBookmarks(next);
    localStorage.setItem('bookmarks', JSON.stringify(next));
  };

  const filtered = bookmarks.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.tags || []).some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDifficulty = selectedDifficulty === 'all' || (p.difficulty || '').toLowerCase() === selectedDifficulty;
    const matchesPlatform = selectedPlatform === 'all' || (p.platform || '').toLowerCase() === selectedPlatform;
    return matchesSearch && matchesDifficulty && matchesPlatform;
  });

  return (
    <div className="problems-page">
      <div className="page-header">
        <h1 className="page-title">Bookmarks</h1>
        <p className="page-subtitle">Your bookmarked problems</p>
      </div>

      <div className="filters-section">
        <div className="search-filter">
          <div className="search-container">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search problems by title or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Platform</label>
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Platforms</option>
              <option value="leetcode">LeetCode</option>
              <option value="codeforces">Codeforces</option>
              <option value="geeksforgeeks">GeeksforGeeks</option>
              <option value="hackerrank">HackerRank</option>
              <option value="atcoder">AtCoder</option>
            </select>
          </div>
        </div>
      </div>

      <div className="problems-stats">
        <div className="stat-item">
          <span className="stat-label">Bookmarked</span>
          <span className="stat-value">{bookmarks.length}</span>
        </div>
      </div>

      <div className="problems-list">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔖</div>
            <h3>No bookmarks</h3>
            <p>Add a problem with status "Bookmarked" to see it here</p>
          </div>
        ) : (
          filtered.map((problem) => (
            <div key={problem.id} className="problem-item">
              <div className="problem-main">
                <div className="problem-info">
                  <h3 className="problem-title">{problem.title}</h3>
                  <div className="problem-meta">
                    <span className="problem-platform">{problem.platform}</span>
                    {problem.difficulty && (
                      <span className={`badge badge-${(problem.difficulty || '').toLowerCase()}`}>
                        {problem.difficulty}
                      </span>
                    )}
                    <span className={`problem-status bookmarked`}>★ Bookmarked</span>
                  </div>
                  <div className="problem-tags">
                    {(problem.tags || []).map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                  {problem.notes && (
                    <div className="problem-notes">
                      <strong>Notes:</strong> {problem.notes}
                    </div>
                  )}
                </div>
                <div className="problem-actions">
                  <button className="action-btn" title="Delete bookmark" onClick={() => removeBookmark(problem.id)}>
                    <FiTrash2 />
                  </button>
                  <button className="action-btn" title="View on Platform" onClick={() => {
                    const link = (problem.url || '').trim();
                    if (link) {
                      const safeUrl = link.startsWith('http://') || link.startsWith('https://') ? link : `https://${link}`;
                      window.open(safeUrl, '_blank', 'noopener,noreferrer');
                    } else {
                      alert('No URL available for this problem.');
                    }
                  }}>
                    <FiExternalLink />
                  </button>
                </div>
              </div>
              <div className="problem-footer">
                <span className="problem-date">Added: {problem.date}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Bookmarks;


