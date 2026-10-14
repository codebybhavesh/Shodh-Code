import React, { useState, useEffect } from 'react';
import { FiTrendingUp, FiStar, FiClock, FiTarget, FiExternalLink, FiPlus, FiCheck } from 'react-icons/fi';
import api from '../services/api';
import './Recommendations.css';

const Recommendations = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingId, setAddingId] = useState(null);
  const [addedIds, setAddedIds] = useState(new Set());

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const response = await api.getRecommendations();
      
      const recommendationsData = (response.items || []).map((item, index) => ({
        id: item._id,
        problemId: item.problemId,
        title: item.title,
        platform: item.platform,
        difficulty: item.difficulty,
        url: item.url,
        similarity: Math.random() * 0.3 + 0.7, // Mock similarity score
        reason: `Recommended based on your ${(response.tagsUsed && response.tagsUsed[0]) || 'coding'} practice`,
        tags: item.tags || [],
        estimatedTime: `${Math.floor(Math.random() * 30) + 15}-${Math.floor(Math.random() * 30) + 30} min`,
        priority: index < 2 ? 'high' : index < 4 ? 'medium' : 'low'
      }));
      
      setRecommendations(recommendationsData);
    } catch (err) {
      console.error('Failed to fetch recommendations:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Helper to build a platform search URL when item has no direct URL
  const getPlatformUrl = (rec) => {
    if (rec.url && rec.url.trim()) {
      const u = rec.url.trim();
      return u.startsWith('http://') || u.startsWith('https://') ? u : `https://${u}`;
    }
    const plat = (rec.platform || '').toLowerCase();
    const encodedTitle = encodeURIComponent(rec.title);
    if (plat.includes('leetcode')) {
      return `https://leetcode.com/problemset/all/?search=${encodedTitle}`;
    }
    if (plat.includes('codeforces')) {
      return `https://codeforces.com/problemset?search=${encodedTitle}`;
    }
    if (plat.includes('geeks')) {
      return `https://www.geeksforgeeks.org/explore?page=1&search=${encodedTitle}`;
    }
    return `https://www.google.com/search?q=${encodeURIComponent(rec.platform + ' ' + rec.title + ' problem')}`;
  };

  const handleViewOnPlatform = (rec) => {
    const targetUrl = getPlatformUrl(rec);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleAddToProblems = async (rec) => {
    try {
      setAddingId(rec.id);
      const problemId = rec.problemId || `${(rec.platform || 'code').toLowerCase()}-${rec.title.toLowerCase().replace(/\s+/g, '-')}`;
      
      await api.addSolvedProblem({
        problemId,
        title: rec.title,
        tags: rec.tags,
        difficulty: rec.difficulty,
        platform: rec.platform,
        url: rec.url || getPlatformUrl(rec),
        dateSolved: new Date().toISOString()
      });

      setAddedIds(prev => new Set(prev).add(rec.id));
    } catch (err) {
      console.error('Failed to add problem:', err);
      if (err.message && err.message.toLowerCase().includes('already')) {
        setAddedIds(prev => new Set(prev).add(rec.id));
      } else {
        alert(err.message || 'Failed to add problem');
      }
    } finally {
      setAddingId(null);
    }
  };

  const handleSkip = (id) => {
    setRecommendations(prev => prev.filter(r => r.id !== id));
  };

  const categories = [
    { id: 'all', name: 'All Recommendations' },
    { id: 'similar', name: 'Similar Problems' },
    { id: 'next-level', name: 'Next Level' },
    { id: 'weak-areas', name: 'Weak Areas' }
  ];

  const difficulties = [
    { id: 'all', name: 'All Difficulties' },
    { id: 'easy', name: 'Easy' },
    { id: 'medium', name: 'Medium' },
    { id: 'hard', name: 'Hard' }
  ];

  const filteredRecommendations = recommendations.filter(rec => {
    const matchesCategory = selectedCategory === 'all' || rec.reason.includes(selectedCategory);
    const matchesDifficulty = selectedDifficulty === 'all' || rec.difficulty.toLowerCase() === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'var(--danger-color)';
      case 'medium': return 'var(--warning-color)';
      case 'low': return 'var(--success-color)';
      default: return 'var(--text-muted)';
    }
  };

  const getSimilarityColor = (similarity) => {
    if (similarity >= 0.9) return 'var(--success-color)';
    if (similarity >= 0.8) return 'var(--warning-color)';
    return 'var(--text-muted)';
  };

  if (loading) {
    return (
      <div className="recommendations-page">
        <div className="page-header">
          <h1 className="page-title">AI Recommendations</h1>
          <p className="page-subtitle">Smart problem suggestions based on your learning pattern</p>
        </div>
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading recommendations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recommendations-page">
        <div className="page-header">
          <h1 className="page-title">AI Recommendations</h1>
          <p className="page-subtitle">Smart problem suggestions based on your learning pattern</p>
        </div>
        <div className="error-state">
          <p>Error loading recommendations: {error}</p>
          <button onClick={fetchRecommendations} className="btn btn-primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations-page">
      <div className="page-header">
        <h1 className="page-title">AI Recommendations</h1>
        <p className="page-subtitle">Smart problem suggestions based on your learning pattern</p>
      </div>

      <div className="recommendations-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <FiTrendingUp />
          </div>
          <h3>Recommended Today</h3>
          <div className="stat-value">{recommendations.length}</div>
          <div className="stat-change">
            Based on your recent activity
          </div>
        </div>
      </div>

      <div className="filters-section">
        <div className="filter-controls">
          <div className="filter-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="filter-select"
            >
              {difficulties.map(difficulty => (
                <option key={difficulty.id} value={difficulty.id}>{difficulty.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="recommendations-list">
        {filteredRecommendations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎯</div>
            <h3>No recommendations found</h3>
            <p>Try selecting different category or difficulty filters</p>
          </div>
        ) : (
          filteredRecommendations.map((rec) => {
            const isAdded = addedIds.has(rec.id);
            const isAdding = addingId === rec.id;
            return (
              <div key={rec.id} className="recommendation-card">
                <div className="recommendation-header">
                  <div className="recommendation-title">
                    <h3>{rec.title}</h3>
                    <div className="recommendation-meta">
                      <span className="platform">{rec.platform}</span>
                      <span className={`badge badge-${rec.difficulty.toLowerCase()}`}>
                        {rec.difficulty}
                      </span>
                    </div>
                  </div>
                  <div className="recommendation-score">
                    <div className="similarity-score">
                      <span className="score-label">Similarity</span>
                      <span 
                        className="score-value"
                        style={{ color: getSimilarityColor(rec.similarity) }}
                      >
                        {Math.round(rec.similarity * 100)}%
                      </span>
                    </div>
                    <div className="priority-indicator">
                      <FiStar 
                        style={{ color: getPriorityColor(rec.priority) }}
                      />
                    </div>
                  </div>
                </div>

                <div className="recommendation-content">
                  <div className="recommendation-reason">
                    <strong>Why recommended:</strong> {rec.reason}
                  </div>
                  
                  <div className="recommendation-tags">
                    {rec.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="recommendation-details">
                    <div className="detail-item">
                      <FiClock />
                      <span>Estimated time: {rec.estimatedTime}</span>
                    </div>
                    <div className="detail-item">
                      <FiTarget />
                      <span>Priority: {rec.priority}</span>
                    </div>
                  </div>
                </div>

                <div className="recommendation-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleAddToProblems(rec)}
                    disabled={isAdding || isAdded}
                  >
                    {isAdded ? (
                      <>
                        <FiCheck /> Added to Solved
                      </>
                    ) : isAdding ? (
                      'Adding...'
                    ) : (
                      <>
                        <FiPlus /> Add to Solved Problems
                      </>
                    )}
                  </button>

                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleViewOnPlatform(rec)}
                  >
                    <FiExternalLink /> View on Platform
                  </button>

                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleSkip(rec.id)}
                  >
                    Skip for Now
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="ai-insights">
        <div className="insights-header">
          <h2>AI Learning Insights</h2>
          <p>Based on your problem-solving patterns</p>
        </div>
        
        <div className="insights-grid">
          <div className="insight-card">
            <h3>Strong Areas</h3>
            <ul>
              <li>Array manipulation (85% success rate)</li>
              <li>String problems (78% success rate)</li>
              <li>Easy difficulty problems (92% success rate)</li>
            </ul>
          </div>
          
          <div className="insight-card">
            <h3>Areas for Improvement</h3>
            <ul>
              <li>Dynamic Programming (45% success rate)</li>
              <li>Tree traversal (52% success rate)</li>
              <li>Medium difficulty problems (65% success rate)</li>
            </ul>
          </div>
          
          <div className="insight-card">
            <h3>Recommended Focus</h3>
            <ul>
              <li>Practice more DP problems</li>
              <li>Work on tree-based algorithms</li>
              <li>Gradually increase difficulty</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;