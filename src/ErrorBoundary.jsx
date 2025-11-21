// ErrorBoundary.jsx
import React from "react";
import "./ErrorBoundary.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error Logged:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset(); // <-- resets crash in parent
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h2 className="error-title">Something went wrong.</h2>
          <p className="error-paragraph">A component failed to render. Click reload to try again.</p>
          <button className="error-btn" onClick={this.handleReload}>
          
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
