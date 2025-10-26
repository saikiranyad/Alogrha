import React, { useState } from "react";

const Events = () => {
  const [events, setEvents] = useState([
    {
      id: "evt_1248",
      type: "job.created",
      source: "Jobs Module",
      timestamp: "26 Oct 2025, 14:32",
      status: "Processed",
      data: {
        title: "Senior Software Engineer",
        department: "Engineering",
      },
    },
    {
      id: "evt_1249",
      type: "candidate.updated",
      source: "Jobs",
      timestamp: "26 Oct 2025, 14:33",
      status: "Pending",
      data: {
        title: "Junior Developer",
        department: "Technology",
      },
    },
  ]);

  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="p-8 bg-gray-50 min-h-screen text-gray-900">
      {/* Heading */}
      <h2 className="text-2xl font-semibold mb-6">Events</h2>

      {/* Filter and Refresh */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Filter by event type or ID"
          className="border border-gray-300 rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          Refresh
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow p-4 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-3">Event ID</th>
              <th className="py-2 px-3">Type</th>
              <th className="py-2 px-3">Source</th>
              <th className="py-2 px-3">Timestamp</th>
              <th className="py-2 px-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr
                key={event.id}
                className="border-b hover:bg-gray-100 cursor-pointer"
                onClick={() => setSelectedEvent(event)}
              >
                <td className="py-2 px-3 font-medium">{event.id}</td>
                <td className="py-2 px-3">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-sm font-semibold">
                    {event.type}
                  </span>
                </td>
                <td className="py-2 px-3">{event.source}</td>
                <td className="py-2 px-3">{event.timestamp}</td>
                <td className="py-2 px-3">
                  {event.status === "Processed" ? (
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm font-semibold">
                      ✔ Processed
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md text-sm font-semibold">
                      ⏳ Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* JSON Data Preview */}
      {selectedEvent && (
        <div className="bg-gray-900 text-green-300 font-mono mt-6 p-4 rounded-lg">
          <pre className="whitespace-pre-wrap text-sm">
            {JSON.stringify(
              {
                id: selectedEvent.id,
                data: selectedEvent.data,
              },
              null,
              2
            )}
          </pre>
        </div>
      )}
    </div>
  );
};

export default Events;
