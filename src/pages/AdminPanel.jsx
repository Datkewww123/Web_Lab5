import { useState } from "react";
import Modal from "../components/Modal/Modal";

function AdminPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{ padding: 40 }}
      onClick={() => console.log("Parent clicked")}
    >
      <h1>Admin Panel</h1>

      <button onClick={() => setOpen(true)}>
        Open Modal
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <h2>Portal Modal</h2>
          <p>This modal is rendered using React Portal.</p>

          <button onClick={() => alert("Clicked inside modal")}>
            Click inside modal
          </button>
        </Modal>
      )}
    </div>
  );
}

export default AdminPanel;