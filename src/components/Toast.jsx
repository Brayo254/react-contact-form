import React, { useEffect } from "react";
import { FaCheck } from "react-icons/fa";

const Toast = ({ message, duration, visible, onClose }) => {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, visible, onClose]);
  if (!visible) return null;
  return (
    <div className="toast-container">
      <div className="toast-icon">
        <FaCheck />
      </div>
      <div className="toast-message">
        <p>{message} </p>
      </div>
    </div>
  );
};

export default Toast;
