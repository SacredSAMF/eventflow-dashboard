import React from 'react';
import { useEffect, useMemo } from 'react'; // Import useEffect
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

  useEffect(() => {
    console.log('Dashboard component has mounted');
    
    // Store the interval ID so we can clear it later
    const intervalId = setInterval(() => {
        console.log('Dashboard is active...');
    }, 3000);
    
    // Return a cleanup function that React will call on unmount
    return () => {
        console.log('Cleaning up the dashboard interval.');
        clearInterval(intervalId);
    };
  }, []); // Empty array means this effect only runs once on mount

  const analytics = useMemo(() => {
    const totalAttendance = sessions.reduce((sum, session) => sum + (session.attendees?.length || 0), 0);
    const averageAttendance = sessions.length > 0 ? totalAttendance / sessions.length : 0;
    const chartData = sessions.map(session => ({
      name: session.title.length > 15 ? session.title.substring(0, 15) + '...' : session.title,
      attendance: session.attendees?.length || 0,
    }));
    return { totalAttendance, averageAttendance, chartData };
  }, [sessions]); // Correct dependency

  return (
    <div className="dashboard">
    <h2 className="dashboard-title">Analytics Dashboard</h2>
    <MetricsDisplay
      totalSessions={sessions.length}
      totalAttendance={analytics.totalAttendance}
      averageAttendance={analytics.averageAttendance}
    />
    <div className="chart-container">
      <h3>Session Popularity</h3>
      <AttendanceChart data={analytics.chartData} />
    </div>
  </div>
  );
};

export default Dashboard;