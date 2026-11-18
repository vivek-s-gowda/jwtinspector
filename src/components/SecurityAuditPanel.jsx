// day-12-jwtinspector/src/components/SecurityAuditPanel.jsx
import React from 'react';
import { auditJwtSecurity } from '../jwtEngine.js';

export function SecurityAuditPanel({ parsedJwt, secret }) {
  const issues = auditJwtSecurity(parsedJwt, secret);
  const criticalCount = issues.filter((i) => i.level === 'critical').length;
  const warningCount = issues.filter((i) => i.level === 'warning').length;

  return (
    <div className="panel-card">
      <div className="panel-title">
        <span>SecOps Vulnerability Audit</span>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {criticalCount > 0 && (
            <span style={{ fontSize: '0.7rem', background: 'rgba(225, 29, 72, 0.2)', color: '#f87171', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
              {criticalCount} critical
            </span>
          )}
          {warningCount > 0 && (
            <span style={{ fontSize: '0.7rem', background: 'rgba(245, 158, 11, 0.2)', color: '#fde68a', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
              {warningCount} warn
            </span>
          )}
        </div>
      </div>

      {issues.length === 0 ? (
        <div style={{
          padding: '1rem',
          background: 'rgba(52, 211, 153, 0.1)',
          border: '1px solid rgba(52, 211, 153, 0.3)',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#34d399',
          fontSize: '0.8rem'
        }}>
          ✓ Token passes standard SecOps & RFC 7519 security checks
        </div>
      ) : (
        <div>
          {issues.map((issue, idx) => (
            <div key={idx} className={`issue-card ${issue.level}`}>
              <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>
                {issue.level === 'critical' ? '🚨 ' : '⚠️ '}
                {issue.title}
              </div>
              <p style={{ opacity: 0.9 }}>{issue.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SecurityAuditPanel;
