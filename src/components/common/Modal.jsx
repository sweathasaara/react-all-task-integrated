import { FiX } from "react-icons/fi";

const Modal = ({ isOpen, children, onClose, title }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="icon-button" onClick={onClose} title="Close">
            <FiX />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
};

export default Modal;
