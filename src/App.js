import React, { useState } from 'react';
import ConfirmationDialog from './components/ConfirmationDialog';
import './styles.css';

function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleDeleteClick = () => {
    setIsDialogOpen(true);
  };

  const handleConfirm = () => {
    setIsDialogOpen(false);
    alert('Action confirmed!');
    // Proceed with the confirmed action (e.g., delete)
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    alert('Action cancelled!');
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Confirmation Dialog Demo</h1>
      <button 
        onClick={handleDeleteClick} 
        style={{ padding: '10px 16px', fontSize: '1rem', cursor: 'pointer' }}
      >
        Delete Item
      </button>

      <ConfirmationDialog
        message="Are you sure you want to delete this item?"
        isOpen={isDialogOpen}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
}

export default App;
