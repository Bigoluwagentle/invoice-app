import React, { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import "../styles/DeleteModal.css";

export default function DeleteModal({ invoiceId, onConfirm, onCancel }) {
  const { isDark } = useTheme();
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();

    function handleKey(e) {
      if (e.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onCancel();
  }

  return (
    <div
      className={`modal-overlay ${isDark ? "overlay-dark" : "overlay-light"}`}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={`modal-box ${isDark ? "modal-dark" : "modal-light"}`}>
        <h2 id="modal-title" className="modal-title">Confirm Deletion</h2>
        <p className="modal-body">
          Are you sure you want to delete invoice #{invoiceId}? This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button
            ref={cancelRef}
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}