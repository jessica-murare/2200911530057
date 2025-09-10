import { useState } from "react";

function UrlForm({ onShorten }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onShorten(url);
      setUrl("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="url-form">
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL to shorten"
      />
      <button type="submit">Shorten</button>
    </form>
  );
}

export default UrlForm;
