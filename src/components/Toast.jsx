import React from "react";
import { useToast } from "../hooks/useToast";

export const Toast = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-0 right-0 z-50 p-4 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${
            toast.type === "success"
              ? "border-c"
              : toast.type === "error"
              ? "border-r"
              : "border-g"
          }`}
          style={{
            animation: "fadeUp 0.3s ease",
          }}
        >
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            style={{
              background: "none",
              border: "none",
              color: "inherit",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};
