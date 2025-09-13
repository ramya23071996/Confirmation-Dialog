import React from 'react';
import '../styles.css'; // Optional CSS for styling

const ConfirmationDialog = ({ message, isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay">
      <div className="dialog-container">
        <p className="dialog-message">{message}</p>
        <div className="dialog-actions">
          <button className="btn btn-confirm" onClick={onConfirm}>Confirm</button>
          <button className="btn btn-cancel" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationDialog;
