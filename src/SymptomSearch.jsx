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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          Symptom Checker
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Type a symptom to find matching medication.
        </p>

        <div className="flex gap-2 mb-4">
          <input
            value={symptomInput}
            onChange={(e) => setSymptomInput(e.target.value)}
            placeholder="e.g. headache"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Search
          </button>
        </div>

        {result && (
          <ul className="space-y-2">
            {result.map((pill, index) => (
              <li
                key={index}
                className="bg-blue-50 text-blue-800 px-3 py-2 rounded-lg text-sm font-medium"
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
