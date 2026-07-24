import { useState, useEffect } from "react";

function SymptomSearch() {
  const [database, setDatabase] = useState([]);
  const [symptomInput, setSymptomInput] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/symptoms")
      .then((res) => res.json())
      .then((data) => setDatabase(data))
      .catch((err) => console.error("Failed to load database:", err));
  }, []);

  const handleSearch = () => {
    const searchTerm = symptomInput.toLowerCase().trim();
    const match = database.find((item) => item.symptom === searchTerm);

    if (match) {
      setResult(match.pills);
    } else {
      alert("Sorry, that symptom is not available");
      setResult(null);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[url('./assets/back.webp')] bg-cover bg-center flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl p-6">
        <h2 className="text-2xl font-semibold text-white mb-1 drop-shadow">
          Symptom Checker
        </h2>
        <p className="text-white/80 text-sm mb-6">
          Type a symptom to find matching medication.
        </p>

        <div className="flex gap-2 mb-4">
          <input
            value={symptomInput}
            onChange={(e) => setSymptomInput(e.target.value)}
            placeholder="e.g. headache"
            className="flex-1 bg-white/40 border border-white/40 rounded-lg px-3 py-2 text-gray-800 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-white/60"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600/80 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-lg transition-colors backdrop-blur-sm"
          >
            Search
          </button>
        </div>

        {result && (
          <ul className="space-y-2">
            {result.map((pill, index) => (
              <li
                key={index}
                className="bg-white/30 text-white px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm border border-white/20"
              >
                {pill}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SymptomSearch;
