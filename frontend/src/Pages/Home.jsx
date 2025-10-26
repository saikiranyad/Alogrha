import React, { useState } from 'react'
import Dashboard from '../components/normalcomponent/Dashboard';
import Systemhealth from '../components/normalcomponent/Systemhealth';
import Deliverylogs from '../components/normalcomponent/Deliverylogs';
import Events from '../components/normalcomponent/Events';
import Webhook from '../components/normalcomponent/Webhook';
import Sidebar from '../components/maincomponent/Sidebar';

const Home = () => {
   const [active, setActive] = useState("Dashboard");

  const renderComponent = () => {
    switch (active) {
      case "Dashboard":
        return <Dashboard />;
      case "Webhooks":
        return <Webhook />;
      case "Events":
        return <Events />;
      case "Delivery Logs":
        return <Deliverylogs />;
      case "System Health":
        return <Systemhealth />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar active={active} setActive={setActive} />
      <div className="flex-1 p-8">{renderComponent()}</div>
    </div>
  );
}

export default Home