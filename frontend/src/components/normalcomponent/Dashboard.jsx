import React, { useState } from 'react'

const Dashboard = () => {
     const [webhooks, setWebhooks] = useState([
    { name: "Acme Corp", event: "job.created", url: "https://acme.com/webhook" },
    { name: "Recruitly", event: "candidate.updated", url: "https://api.recruitly.com/webhook" },
  ]);
  return (
    <div>
        <div>
        <h3 className="text-md font-semibold text-gray-800 mb-3">
          Active Webhooks
        </h3>
        <ul className="space-y-3">
          {webhooks.map((hook, i) => (
            <li
              key={i}
              className="flex justify-between items-center bg-gray-100 rounded-lg p-3 border border-gray-200"
            >
              <div>
                <p className="font-medium text-gray-900">{hook.name}</p>
                <p className="text-sm text-gray-600">
                  {hook.event} → {hook.url}
                </p>
              </div>
              <span className="text-green-600 font-semibold text-sm">Active</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Dashboard