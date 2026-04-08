export default function Home() {
  return (
    <main style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>OSINT Me Maybe 🔎</h1>
      <input id="q" placeholder="Szukaj..." style={{ marginRight: 10 }} />
      <button onClick={() => {
        const q = (document.getElementById("q") as HTMLInputElement).value;
        ["https://www.google.com/search?q=",
         "https://duckduckgo.com/?q=",
         "https://www.bing.com/search?q=",
         "https://yandex.com/search/?text="].forEach(url => window.open(url + q, "_blank"));
      }}>
        Szukaj
      </button>
    </main>
  );
}
