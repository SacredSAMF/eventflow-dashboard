import React from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';
import './Dashboard.css';

const Dashboard = ({ sessions }) => {
  console.log('%cDashboard Component Rendered', 'color: blue; font-weight: bold;');

  console.log('Calculating dashboard analytics...');
  const analyticsStartTime = performance.now();

  // This logic is intentionally unoptimized for now. We will refactor it in Module 3.
  const totalAttendance = sessions.reduce((sum, session) => sum + (session.attendees?.length || 0), 0);
  const averageAttendance = sessions.length > 0 ? totalAttendance / sessions.length : 0;

  // Transform data for the chart
  const chartData = sessions.map(session => ({
    name: session.title.length > 15 ? session.title.substring(0, 15) + '...' : session.title,
    attendance: session.attendees?.length || 0,
  }));

  const analyticsEndTime = performance.now();
  const analyticsDuration = analyticsEndTime - analyticsStartTime;
  console.log(`-> Dashboard analytics calculation took: ${analyticsDuration.toFixed(2)} ms`);

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Analytics Dashboard</h2>
      <MetricsDisplay
        totalSessions={sessions.length}
        totalAttendance={totalAttendance}
        averageAttendance={averageAttendance}
      />
      <div className="chart-container">
        <h3>Session Popularity</h3>
        <AttendanceChart data={chartData} />
      </div>
    </div>
  );
};

export default Dashboard;