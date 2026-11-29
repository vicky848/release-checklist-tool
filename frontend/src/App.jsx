
import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_RELEASES } from "./graphql/queries";
import {
  UPDATE_RELEASE_INFO,
  DELETE_RELEASE,
} from "./graphql/mutations";
import CreateRelease from "./components/CreateRelease";
import ReleaseChecklist from "./components/ReleaseChecklist";

function App() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingReleaseId, setEditingReleaseId] = useState(null);
  const [additionalInfo, setAdditionalInfo] = useState("");

  const { loading, error, data } = useQuery(GET_RELEASES);

  const [updateReleaseInfo, { loading: updating }] = useMutation(
    UPDATE_RELEASE_INFO,
    {
      refetchQueries: [{ query: GET_RELEASES }],
      onCompleted: () => {
        setEditingReleaseId(null);
        setAdditionalInfo("");
      },
    }
  );

  const [deleteRelease, { loading: deleting }] = useMutation(
    DELETE_RELEASE,
    {
      refetchQueries: [{ query: GET_RELEASES }],
    }
  );

  const releases = data?.releases || [];

  const totalReleases = releases.length;

  const plannedReleases = releases.filter(
    (release) => release.status === "planned"
  ).length;

  const ongoingReleases = releases.filter(
    (release) => release.status === "ongoing"
  ).length;

  const completedReleases = releases.filter(
    (release) => release.status === "done"
  ).length;

  const handleEdit = (release) => {
    setEditingReleaseId(release.id);
    setAdditionalInfo(release.additionalInfo || "");
  };

  const handleCancelEdit = () => {
    setEditingReleaseId(null);
    setAdditionalInfo("");
  };

  const handleSaveEdit = async (id) => {
    try {
      await updateReleaseInfo({
        variables: {
          id: String(id),
          additionalInfo,
        },
      });
    } catch (err) {
      console.error("Failed to update release:", err);
    }
  };

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await deleteRelease({
        variables: {
          id: String(id),
        },
      });

      if (editingReleaseId === id) {
        handleCancelEdit();
      }
    } catch (err) {
      console.error("Failed to delete release:", err);
      alert("Failed to delete release. Please try again.");
    }
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-5">
        <div>
          <span className="text-primary fw-semibold small">
            RELEASE MANAGEMENT
          </span>
          <h2 className="fw-bold mt-2 mb-1">Release Dashboard</h2>
          <p className="text-secondary mb-0">
            Manage your releases and track deployment progress.
          </p>
        </div>

        <button
          className="btn btn-primary px-4 py-2"
          onClick={() => setShowCreateModal(true)}
        >
          + Create Release
        </button>
      </div>

      {/* Statistics */}
      <div className="row g-3 mb-5">
        <StatCard title="Total Releases" value={totalReleases} />
        <StatCard title="Planned" value={plannedReleases} />
        <StatCard title="Ongoing" value={ongoingReleases} />
        <StatCard title="Completed" value={completedReleases} />
      </div>

      {/* Release List */}
      <div className="card border-0 shadow-sm p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5 className="fw-bold mb-1">Your Releases</h5>
            <p className="text-secondary small mb-0">
              Overview of all your software releases.
            </p>
          </div>

          <span className="badge bg-primary-subtle text-primary">
            {totalReleases} Releases
          </span>
        </div>

        {loading && (
          <p className="text-secondary">Loading releases...</p>
        )}

        {error && (
          <div className="alert alert-danger">
            Failed to load releases: {error.message}
          </div>
        )}

        {!loading && !error && releases.length === 0 && (
          <div className="text-center py-5">
            <div className="fs-1 mb-3">🚀</div>
            <h5 className="fw-bold">No releases yet</h5>
            <p className="text-secondary">
              Create your first release to start tracking progress.
            </p>
            <button
              className="btn btn-primary px-4"
              onClick={() => setShowCreateModal(true)}
            >
              Create Your First Release
            </button>
          </div>
        )}

        {!loading &&
          !error &&
          releases.map((release) => {
            const completedCount = release.completedSteps?.length || 0;
            const totalSteps = release.steps?.length || 0;

            const progress = totalSteps
              ? (completedCount / totalSteps) * 100
              : 0;

            const isEditing = editingReleaseId === release.id;

            return (
              <div className="release-card mb-3" key={release.id}>
                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <div>
                    <h6 className="fw-bold mb-1">{release.name}</h6>

                    <p className="text-secondary small mb-2">
                      Release date:{" "}
                      {new Date(release.releaseDate).toLocaleString()}
                    </p>
                  </div>

                  <StatusBadge status={release.status} />
                </div>

                {/* Additional Information */}
                {isEditing ? (
                  <div className="mb-3">
                    <label className="form-label fw-semibold small">
                      Additional Information
                    </label>

                    <textarea
                      className="form-control mb-2"
                      rows="3"
                      value={additionalInfo}
                      onChange={(e) => setAdditionalInfo(e.target.value)}
                      placeholder="Enter additional information..."
                    />

                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleSaveEdit(release.id)}
                        disabled={updating}
                      >
                        {updating ? "Saving..." : "Save Changes"}
                      </button>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={handleCancelEdit}
                        disabled={updating}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3 flex-wrap">
                    <p className="small text-secondary mb-0">
                      {release.additionalInfo ||
                        "No additional information"}
                    </p>

                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => handleEdit(release)}
                      >
                        Edit Info
                      </button>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() =>
                          handleDelete(release.id, release.name)
                        }
                        disabled={deleting}
                      >
                        {deleting ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Release Progress */}
                <div className="d-flex justify-content-between small mb-2">
                  <span className="fw-semibold">
                    Release progress
                  </span>

                  <span className="text-secondary">
                    {completedCount}/{totalSteps} steps
                    ({Math.round(progress)}%)
                  </span>
                </div>

                <div className="progress" style={{ height: "9px" }}>
                  <div
                    className="progress-bar"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Interactive Checklist */}
                <ReleaseChecklist release={release} />
              </div>
            );
          })}
      </div>

      {/* Create Release Modal */}
      {showCreateModal && (
        <CreateRelease
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="col-6 col-lg-3">
      <div className="card stat-card border-0 shadow-sm p-3">
        <p className="text-secondary small mb-2">{title}</p>
        <h3 className="fw-bold mb-0">{value}</h3>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    planned: "bg-secondary-subtle text-secondary",
    ongoing: "bg-warning-subtle text-dark",
    done: "bg-success-subtle text-success",
  };

  return (
    <span className={`badge px-3 py-2 ${styles[status] || "bg-secondary"}`}>
      {status.toUpperCase()}
    </span>
  );
}

export default App;
