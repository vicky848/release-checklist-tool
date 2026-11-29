import { useMutation } from "@apollo/client/react";
import { TOGGLE_RELEASE_STEP } from "../../graphql/mutations";
import { GET_RELEASES } from "../../graphql/queries";

function ReleaseChecklist({ release }) {
  const [toggleStep, { loading, error }] = useMutation(TOGGLE_RELEASE_STEP, {
    refetchQueries: [{ query: GET_RELEASES }],
    onError: (error) => console.error("Checklist error:", error),
  });

  const completedSteps = release.completedSteps || [];
  const steps = release.steps || [];

  const totalSteps = steps.length;
  const completedCount = completedSteps.length;

  const progress = totalSteps
    ? Math.round((completedCount / totalSteps) * 100)
    : 0;
  const handleToggle = (index) => {
    toggleStep({
      variables: {
        id: String(release.id),
        stepIndex: index,
      },
    });
  };

  return (
    <div className="release-checklist mt-3">
      {/* Checklist Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <strong>Release Checklist</strong>

        <span className="badge bg-primary-subtle text-primary">
          {completedCount}/{totalSteps} completed
        </span>
      </div>

      {/* Checklist Progress */}
      <div className="progress mb-2" style={{ height: "9px" }}>
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${progress}%` }}
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>

      <div className="d-flex justify-content-between mb-3">
        <small className="text-secondary">Overall progress</small>

        <strong className="small">{progress}%</strong>
      </div>

      {/* Checklist Items */}
      <div className="d-flex flex-column gap-2">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index);

          return (
            <div
              key={index}
              className="d-flex align-items-center gap-3 p-2"
              style={{
                background: isCompleted ? "#f0fdf4" : "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                transition: "all 0.2s ease",
              }}
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                disabled={loading}
                aria-label={`${isCompleted ? "Uncheck" : "Complete"} ${step}`}
                aria-pressed={isCompleted}
                style={{
                  width: "22px",
                  height: "22px",
                  minWidth: "22px",
                  border: isCompleted
                    ? "2px solid #198754"
                    : "2px solid #64748b",
                  borderRadius: "5px",
                  background: isCompleted ? "#198754" : "#ffffff",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "15px",
                  fontWeight: "bold",
                  padding: 0,
                }}
              >
                {isCompleted ? "✓" : ""}
              </button>

              <span
                style={{
                  color: isCompleted ? "#8490a2" : "#263449",
                  textDecoration: isCompleted ? "line-through" : "none",
                  fontSize: "14px",
                }}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger mt-3 mb-0">
          Failed to update checklist: {error.message}
        </div>
      )}
    </div>
  );
}

export default ReleaseChecklist;
