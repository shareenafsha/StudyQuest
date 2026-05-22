import React, { useRef, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { aiAPI } from "../services/api";

export const PDFUploader = ({ onQuestionsGenerated, onLoadingChange }) => {
  const { token } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [numQuestions, setNumQuestions] = useState(5);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      if (files[0].type === "application/pdf") {
        setSelectedFile(files[0]);
      } else {
        showToast("Please upload a PDF file", "error");
      }
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    } else {
      showToast("Please select a valid PDF file", "error");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      showToast("Please select a PDF file", "error");
      return;
    }

    setLoading(true);
    onLoadingChange?.(true);

    try {
      const result = await aiAPI.generateFromPDF(selectedFile, numQuestions, token);
      if (result.success) {
        showToast("Questions generated from PDF!", "success");
        onQuestionsGenerated(result.questions, "pdf");
        setSelectedFile(null);
      }
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to generate questions", "error");
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: "16px" }}>
      <h3 className="fw7 mb12" style={{ fontSize: "14px", letterSpacing: "1px" }}>📄 Upload PDF Notes</h3>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="opt"
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "120px",
          cursor: "pointer",
          borderStyle: dragActive ? "solid" : "dashed",
          borderColor: dragActive ? "var(--c)" : "var(--bdr)",
          background: dragActive ? "rgba(0,224,192,.05)" : "var(--surf)",
        }}
      >
        <div style={{ fontSize: "24px" }}>📎</div>
        <div style={{ fontSize: "13px", marginTop: "8px", textAlign: "center" }}>
          {selectedFile ? (
            <div>
              <div style={{ color: "var(--c)" }}>✓ {selectedFile.name}</div>
              <div style={{ fontSize: "11px", color: "var(--dm)", marginTop: "4px" }}>
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
          ) : (
            <div>
              <div>Drag & drop PDF here or click to browse</div>
              <div style={{ fontSize: "11px", color: "var(--dm)", marginTop: "4px" }}>
                Max 10MB
              </div>
            </div>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileSelect}
        style={{ display: "none" }}
      />

      <div className="rowf g12 mt12" style={{ alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: "12px", color: "var(--dm)", marginBottom: "6px", display: "block" }}>
            Number of Questions
          </label>
          <select
            value={numQuestions}
            onChange={(e) => setNumQuestions(parseInt(e.target.value))}
            disabled={loading}
          >
            {[3, 5, 7, 10].map((n) => (
              <option key={n} value={n}>
                {n} Questions
              </option>
            ))}
          </select>
        </div>
        <button
          className="btn bc"
          onClick={handleUpload}
          disabled={!selectedFile || loading}
          style={{ marginTop: "22px" }}
        >
          {loading ? "Generating..." : "Generate Questions"}
        </button>
      </div>
    </div>
  );
};
