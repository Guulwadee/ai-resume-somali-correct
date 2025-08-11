import { useState } from "react";

export default function AIResumeBuilderSomali() {
  const [form, setForm] = useState({
    magaca: "", cinwaan: "", sookoobid: "", khibrad: "", waxbarasho: "", xirfado: "", xiriir: ""
  });
  const [result, setResult] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setResult("Fadlan sug...");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResult(data.result || "Error");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dhise CV AI (Af Soomaali)</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["magaca", "cinwaan", "sookoobid", "khibrad", "waxbarasho", "xirfado", "xiriir"].map((key) => (
          <div key={key}>
            <label className="block capitalize">{key}</label>
            <textarea name={key} value={form[key]} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
        ))}
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Samee CV</button>
      </form>
      {result && (
        <div className="mt-6 p-4 border rounded bg-gray-100 whitespace-pre-wrap">
          <h2 className="font-bold mb-2">Natiijada CV-ga:</h2>
          {result}
        </div>
      )}
    </div>
  );
}