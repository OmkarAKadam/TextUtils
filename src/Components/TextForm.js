import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");
  const [findWord, setFindWord] = useState("");
  const [replaceWord, setReplaceWord] = useState("");

  const handleUpperCase = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase!", "success");
  };

  const handleLowerCase = () => {
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercase!", "success");
  };

  const handleClearText = () => {
    setText("");
    props.showAlert("Text Cleared!", "success");
  };

  const handleCapitalizeWords = () => {
    setText(text.replace(/\b\w/g, (char) => char.toUpperCase()));
    props.showAlert("Capitalized!", "success");
  };

  const handleRemoveExtraSpaces = () => {
    setText(text.replace(/\s+/g, " ").trim());
    props.showAlert("Extra spaces removed!", "success");
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied to clipboard!", "success");
  };

  const handleFindReplace = () => {
    const regex = new RegExp(findWord, "gi");
    setText(text.replace(regex, replaceWord));
    props.showAlert("Text replaced!", "success");
  };

  const handleSentenceCase = () => {
    if (text.length === 0) return;
    setText(text.charAt(0).toUpperCase() + text.slice(1).toLowerCase());
    props.showAlert("Sentence case applied!", "success");
  };

  const handleSpeak = () => {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
  };

  const handleStopSpeak = () => {
    window.speechSynthesis.cancel();
  };

  const handleOnChange = (e) => setText(e.target.value);

  const cardStyle = {
    backgroundColor: props.mode === "dark" ? "#1e1e1e" : "#ffffff",
    color: props.mode === "dark" ? "#ffffff" : "#000000",
    borderRadius: "10px",
    boxShadow:
      props.mode === "dark"
        ? "0 0 12px rgba(255,255,255,0.4)"
        : "0 4px 15px rgba(0,0,0,0.3)",
  };

  const previewStyle = {
    height: "250px",
    overflowY: "auto",
    backgroundColor: props.mode === "dark" ? "#2a2a2a" : "#f8f9fa",
    color: props.mode === "dark" ? "#f1f1f1" : "#000",
    borderRadius: "5px",
    padding: "10px",
  };

  const wordCount =
    text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;

  return (
    <div className="container my-4">
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card h-100" style={cardStyle}>
            <div className="card-body">
              <h4>Enter Text</h4>

              <textarea
                className="form-control my-3"
                rows="5"
                value={text}
                onChange={handleOnChange}
                placeholder="Enter text here..."
                style={{
                  backgroundColor: props.mode === "dark" ? "#2a2a2a" : "#fff",
                  color: props.mode === "dark" ? "#fff" : "#000",
                }}
              />

              <div className="d-flex flex-wrap gap-2">
                <button disabled={!text} className="btn btn-primary" onClick={handleUpperCase}>Uppercase</button>
                <button disabled={!text} className="btn btn-primary" onClick={handleLowerCase}>Lowercase</button>
                <button disabled={!text} className="btn btn-primary" onClick={handleCapitalizeWords}>Capitalize</button>
                <button disabled={!text} className="btn btn-primary" onClick={handleSentenceCase}>Sentence Case</button>
                <button disabled={!text} className="btn btn-primary" onClick={handleRemoveExtraSpaces}>Remove Spaces</button>
                <button disabled={!text} className="btn btn-primary" onClick={handleCopyText}>Copy</button>
                <button disabled={!text} className="btn btn-danger" onClick={handleClearText}>Clear</button>
                <button disabled={!text} className="btn btn-secondary" onClick={handleSpeak}>Speak</button>
                <button disabled={!text} className="btn btn-secondary" onClick={handleStopSpeak}>Stop</button>
              </div>

              <div className="mt-4">
                <h5>Find & Replace</h5>
                <input
                  type="text"
                  className="form-control my-2"
                  placeholder="Find"
                  value={findWord}
                  onChange={(e) => setFindWord(e.target.value)}
                />
                <input
                  type="text"
                  className="form-control my-2"
                  placeholder="Replace with"
                  value={replaceWord}
                  onChange={(e) => setReplaceWord(e.target.value)}
                />
                <button
                  disabled={!text || !findWord}
                  className="btn btn-success w-100"
                  onClick={handleFindReplace}
                >
                  Find & Replace
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100" style={cardStyle}>
            <div className="card-body">
              <h4>Text Summary</h4>
              <p>
                <span className="badge bg-primary me-2">{wordCount} Words</span>
                <span className="badge bg-secondary">{text.length} Characters</span>
              </p>
              <p>{(0.008 * wordCount).toFixed(2)} Minutes read</p>

              <h5 className="mt-3">Preview</h5>
              <div style={previewStyle}>
                {text.length > 0 ? text : "Nothing to preview"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
