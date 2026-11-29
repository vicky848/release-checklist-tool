
import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { CREATE_RELEASE } from "../../graphql/mutations";
import { GET_RELEASES } from "../../graphql/queries";
import "./index.css";
;

import './index.css'

function CreateRelease({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    releaseDate: "",
    additionalInfo: "",
  });

  const [createRelease, { loading, error }] = useMutation(
    CREATE_RELEASE,
    {
      refetchQueries: [{ query: GET_RELEASES }],
      onCompleted: () => onClose(),
    }
  );

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    createRelease({
      variables: {
        name: form.name.trim(),
        releaseDate: new Date(form.releaseDate).toISOString(),
        additionalInfo: form.additionalInfo.trim(),
      },
    });
  };

  return (
    <div className="modal-backdrop-custom">
      <div className="create-modal">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <div>
            <span className="modal-icon">🚀</span>
            <h4 className="fw-bold mt-3">Create New Release</h4>
            <p className="text-secondary small mb-0">
              Set up a new software release and track its progress.
            </p>
          </div>

          <button
            className="btn-close"
            onClick={onClose}
            type="button"
          />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Release Name *
            </label>
            <input
              className="form-control custom-input"
              name="name"
              placeholder="e.g. Website Launch v2"
              value={form.name}
              onChange={handleChange}
              maxLength={255}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Release Date *
            </label>
            <input
              type="datetime-local"
              className="form-control custom-input"
              name="releaseDate"
              value={form.releaseDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">
              Additional Information
            </label>
            <textarea
              className="form-control custom-input"
              name="additionalInfo"
              rows="3"
              placeholder="Add release notes or important details..."
              value={form.additionalInfo}
              onChange={handleChange}
            />
          </div>

          {error && (
            <div className="alert alert-danger py-2 small">
              {error.message}
            </div>
          )}

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-light px-4"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Release"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateRelease;
