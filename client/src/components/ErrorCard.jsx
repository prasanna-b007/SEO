import { Link } from "react-router-dom";

function ErrorCard({ message, onRetry }) {
  return (
    <div className="error-card">
      <div className="error-icon">⚠</div>
      <h2 className="error-title">Analysis Failed</h2>
      <p className="error-message">{message || "An unexpected error occurred while analyzing the website."}</p>
      
      <div className="error-actions">
        {onRetry && (
          <button className="btn btn-primary" onClick={onRetry}>
            Try Again
          </button>
        )}
        <Link to="/" className="btn btn-secondary">
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default ErrorCard;
