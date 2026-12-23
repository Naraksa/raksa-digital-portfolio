import { Component } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import '../styles/ErrorBoundary.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error(`ErrorBoundary caught an error in [${this.props.sectionName || 'Global'}]:`, error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="error-boundary-container">
          <div className="error-boundary-card" role="alert">
            <div className="error-icon-box" aria-hidden="true">
              <AlertTriangle size={24} strokeWidth={1.85} />
            </div>
            <h2 className="error-title">
              {this.props.sectionName ? `Something went wrong in ${this.props.sectionName}` : 'Unexpected Rendering Error'}
            </h2>
            <p className="error-description">
              This section encountered an unexpected error while rendering. You can retry loading it or return to the home page.
            </p>
            <div className="error-actions">
              <button type="button" onClick={this.handleReset} className="btn btn-primary">
                <RotateCcw size={15} strokeWidth={2} />
                <span>Try Again</span>
              </button>
              <a href="/" className="btn btn-secondary">
                <Home size={15} strokeWidth={2} />
                <span>Back to Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
