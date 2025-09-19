import { useState, useEffect } from "react";

interface HelloResponse {
  message: string;
}

function App() {
  const [helloMessage, setHelloMessage] = useState<string>("Loading...");

  useEffect(() => {
    // Hello APIを呼び出し
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data: HelloResponse) => {
        setHelloMessage(data.message);
      })
      .catch((err) => {
        setHelloMessage("Error fetching hello message");
        console.error(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="text-center space-y-6 max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-primary">Hello World!</h1>
        <p className="text-text-secondary">Tailwind CSS v4 is working! 🎉</p>

        <div className="mt-8 p-6 bg-background rounded-lg border border-border">
          <h2 className="text-xl font-semibold text-text mb-4">API Response</h2>
          <p className="text-muted mb-4">{helloMessage}</p>
        </div>

        <div className="space-y-4">
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
            Primary Button
          </button>
          <button className="px-4 py-2 bg-surface-variant text-text rounded hover:bg-surface-variant/80 transition-colors ml-2">
            Secondary Button
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
