import { useState } from "react";
import UrlForm from "./components/UrlForm";
import UrlList from "./components/UrlList";

function App() {
  const [urls, setUrls] = useState([]);

  const handleShorten = async (originalUrl) => {
    try {
      const response = await fetch("http://localhost:5000/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: originalUrl })
      });
      const data = await response.json();

      setUrls([...urls, { original: originalUrl, short: data.shortUrl }]);
    } catch (error) {
      console.error("Error shortening URL:", error);
    }
  };

  return (
    <div className="App">
      <h1>React URL Shortener</h1>
      <UrlForm onShorten={handleShorten} />
      <UrlList urls={urls} />
    </div>
  );
}

export default App;
