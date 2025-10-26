import React, { useState } from "react";
import { FiRefreshCw, FiChevronDown, FiChevronUp, FiAlertCircle } from "react-icons/fi";

const Deliverylogs = () => {
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);
  const [logs, setLogs] = useState([
    {
      id: "d_1022",
      eventType: "job.created",
      webhookUrl: "https://acme.com/webhook",
      response: 200,
      status: "Success",
      payload: {
        id: "evt-1249",
        data: {
          name: "John Doe",
          email: "john.doe@example.com",
        },
      },
      responseMessage: null,
      retryCount: 0,
    },
    {
      id: "d_1023",
      eventType: "candidate.updated",
      webhookUrl: "https://recruity.io/hook",
      response: 500,
      status: "Failed",
      payload: {
        id: "evt-1249",
        data: {
          name: "John Doe",
          email: "john.doe@example.com",
        },
      },
      responseMessage: "Internal Server Error",
      retryCount: 0,
    },
    // Add more logs for scrolling demo
    ...Array.from({ length: 20 }, (_, i) => ({
      id: `d_${1024 + i}`,
      eventType: i % 2 === 0 ? "job.created" : "candidate.updated",
      webhookUrl:
        i % 2 === 0
          ? "https://acme.com/webhook"
          : "https://recruity.io/hook",
      response: i % 3 === 0 ? 500 : 200,
      status: i % 3 === 0 ? "Failed" : "Success",
      payload: {
        id: `evt-${1250 + i}`,
        data: {
          name: `User ${i + 1}`,
          email: `user${i + 1}@example.com`,
        },
      },
      responseMessage: i % 3 === 0 ? "Internal Server Error" : null,
      retryCount: i % 3 === 0 ? Math.floor(Math.random() * 3) : 0,
    })),
  ]);

  const filteredLogs = logs.filter((log) => {
    if (filter === "All") return true;
    return log.status === filter;
  });

  const handleRetry = (id) => {
    setLogs((prev) =>
      prev.map((log) =>
        log.id === id
          ? {
              ...log,
              retryCount: log.retryCount + 1,
              status: "Success",
              response: 200,
              responseMessage: null,
            }
          : log
      )
    );
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Delivery Logs</h1>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition">
          <FiRefreshCw className="text-sm" />
          Refresh
        </button>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <span className="text-gray-600">Status:</span>
        {["All", "Success", "Failed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3 py-1 rounded-full transition ${
              filter === status
                ? status === "Success"
                  ? "bg-green-100 text-green-700"
                  : status === "Failed"
                  ? "bg-red-100 text-red-700"
                  : "bg-indigo-100 text-indigo-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden border border-gray-200 rounded-lg">
        <div className="max-h-[600px] overflow-y-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3">Delivery ID</th>
                <th className="px-4 py-3">Event Type</th>
                <th className="px-4 py-3">Webhook URL</th>
                <th className="px-4 py-3">Response</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLogs.map((log) => (
                <React.Fragment key={log.id}>
                  <tr
                    className="hover:bg-gray-50 cursor-pointer transition"
                    onClick={() => toggleExpand(log.id)}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-indigo-600">
                      {log.id}
                    </td>
                    <td className="px-4 py-3">{log.eventType}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 max-w-xs truncate">
                      {log.webhookUrl}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          log.response >= 200 && log.response < 300
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {log.response}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full w-fit ${
                          log.status === "Success"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {log.status === "Success" ? "✓" : "✕"} {log.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {expandedId === log.id ? (
                        <FiChevronUp className="text-gray-400" />
                      ) : (
                        <FiChevronDown className="text-gray-400" />
                      )}
                    </td>
                  </tr>

                  {/* Expanded Row */}
                  {expandedId === log.id && (
                    <tr>
                      <td colSpan="6" className="px-4 py-4 bg-gray-50">
                        <div className="space-y-4 text-sm">
                          {/* Payload */}
                          <div>
                            <h4 className="font-semibold text-gray-700 mb-1">
                              Payload
                            </h4>
                            <pre className="p-3 bg-gray-800 text-gray-100 text-xs rounded-lg overflow-x-auto font-mono">
                              {JSON.stringify(log.payload, null, 2)}
                            </pre>
                          </div>

                          <div className="flex items-start justify-between">
                            {/* Response Message */}
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-700 mb-1">
                                Response Message
                              </h4>
                              <p
                                className={`text-xs p-2 rounded ${
                                  log.responseMessage
                                    ? "bg-red-50 text-red-700 border border-red-200"
                                    : "text-gray-500 italic"
                                }`}
                              >
                                {log.responseMessage || "No error"}
                              </p>
                            </div>

                            {/* Retry Info */}
                            <div className="ml-6 text-right">
                              <h4 className="font-semibold text-gray-700 mb-1">
                                Retry Count
                              </h4>
                              <p className="text-xs text-gray-600">
                                {log.retryCount}
                              </p>
                              {log.status === "Failed" && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRetry(log.id);
                                  }}
                                  className="mt-2 px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
                                >
                                  Retry
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {filteredLogs.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
          <FiAlertCircle className="text-4xl mb-3 text-gray-300" />
          <p>No delivery logs found for selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default Deliverylogs;