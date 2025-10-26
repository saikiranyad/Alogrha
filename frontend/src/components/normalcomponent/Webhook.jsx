import React, { useState } from "react";

const Webhook = () => {
  const [form, setForm] = useState({
    clientName: "",
    eventType: "",
    endpointUrl: "",
    secret: "",
  });

 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setWebhooks([...webhooks, form]);
    setForm({ clientName: "", eventType: "", endpointUrl: "", secret: "" });
  };

  return (
    <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        AlgoHire Webhook Relay
      </h1>

      <h2 className="text-lg font-semibold text-gray-800 mb-4">Create Webhook</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5 mb-8">
        <input
          type="text"
          name="clientName"
          value={form.clientName}
          onChange={handleChange}
          placeholder="Client Name"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <input
          type="text"
          name="endpointUrl"
          value={form.endpointUrl}
          onChange={handleChange}
          placeholder="Endpoint URL"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <select
          name="eventType"
          value={form.eventType}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          <option value="">Select Event Type</option>
          <option value="job.created">job.created</option>
          <option value="candidate.updated">candidate.updated</option>
        </select>
        <input
          type="password"
          name="secret"
          value={form.secret}
          onChange={handleChange}
          placeholder="Secret"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          className="col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2 font-medium"
        >
          Create
        </button>
      </form>

      
    </div>
  );
};

export default Webhook;
