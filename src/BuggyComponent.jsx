import "./BuggyComponent.css";

export default function BuggyComponent({ crash }) {
  if (crash) {
    throw new Error("Component crashed intentionally!");
  }

  return (
    <div className="success-box">
      <h3 className="success-message">Component loaded successfully</h3>
      <p className="success-hint">
        Click <strong>'Crash Component'</strong> above to trigger the error boundary.
      </p>
    </div>
  );
}
