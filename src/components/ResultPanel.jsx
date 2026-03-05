import React from 'react';
import './ResultPanel.css';

const ResultPanel = ({ results }) => {
  if (!results || results.length === 0) {
    return (
      <div className="result-panel empty">
        Click Run to execute sample testcases
      </div>
    );
  }

  const passedCount = results.filter(r => r.passed).length;

  return (
    <div className="result-panel">
      <div className="summary">
        <span className={passedCount === results.length ? 'success' : 'failure'}>
          {passedCount}/{results.length} Testcases Passed
        </span>
      </div>

      <div className="results-list">
        {results.map((result, index) => (
          <div key={index} className={`result-item ${result.passed ? 'passed' : 'failed'}`}>
            <div className="result-header">
              <span className="status-icon">
                {result.passed ? '✓' : '✗'}
              </span>
              <span className="testcase-name">
                Testcase {result.testcaseIndex + 1}
              </span>
              {result.executionTime && (
                <span className="execution-time">
                  {result.executionTime}ms
                </span>
              )}
            </div>

            {result.error && (
              <div className="error-message">
                Error: {result.error}
              </div>
            )}

            {!result.passed && !result.error && (
              <div className="diff">
                <div className="expected">
                  <strong>Expected:</strong>
                  <pre>{result.expected}</pre>
                </div>
                <div className="actual">
                  <strong>Actual:</strong>
                  <pre>{result.actual}</pre>
                </div>
              </div>
            )}

            {result.input && (
              <div className="input">
                <strong>Input:</strong>
                <pre>{result.input}</pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultPanel;