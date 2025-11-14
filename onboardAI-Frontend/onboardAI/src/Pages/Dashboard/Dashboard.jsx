import React, { useState } from "react";
import Logo from "../../components/Logo";
import Title from "../../components/Title";
import ChatBotButton from "../../components/ChatBotButton";
import SummaryGeneratorButton from "../../components/SummaryGeneratorButton";
import ChatBot from "../../components/ChatBot";
import "./Dashboard.css";

const Dashboard = () => {
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);

  return (
    <div className="dashboard">

      <section className="top-cards">
        <div className="card">Team Name:</div>
        <div className="card">Total Documents:</div>
        <div className="card">Project Leader:</div>
        <div className="card">Assigned Role:</div>
      </section>

      <div className="button-row">
        <SummaryGeneratorButton />
        <ChatBotButton onClick={() => setIsChatBotOpen(true)} />
      </div>

      <section className="document-library">
        <div className="library-header">
          <h3>Document Library:</h3>
          <input type="text" placeholder="Search" />
          <button>Filter</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Doc Name</th>
              <th>Uploaded by</th>
              <th>Doc Type</th>
              <th>Date</th>
              <th>Size</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colSpan="6">No documents yet...</td></tr>
          </tbody>
        </table>
      </section>

      <section className="recent-activity">
        <h3>Recent Activity:</h3>
        <div className="activity-row">
          <div>Ex: Name uploaded a doc</div>
          <div>Ex: 5 hours ago</div>
        </div>
      </section>
      
      <ChatBot 
        isOpen={isChatBotOpen} 
        onClose={() => setIsChatBotOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;