
import React from 'react';
import type { Metric, Post, AudienceData, EngagementData, PlatformData } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import AudienceChart from './components/AudienceChart';
import PostPerformanceTable from './components/PostPerformanceTable';
import EngagementChart from './components/EngagementChart';
import PlatformPerformanceChart from './components/PlatformPerformanceChart';
import GeminiContentIdeation from './components/GeminiContentIdeation';

// Mock Data
const metrics: Metric[] = [
  { title: "Total Followers", value: "94,384", change: "+12.5%", changeType: "increase" },
  { title: "Engagement Rate", value: "3.47%", change: "-0.2%", changeType: "decrease" },
  { title: "Impressions", value: "1.2M", change: "+8.9%", changeType: "increase" },
  { title: "New Likes", value: "15,721", change: "+21.3%", changeType: "increase" },
];

const audienceData: AudienceData[] = [
    { name: 'Jan', followers: 2400 },
    { name: 'Feb', followers: 2800 },
    { name: 'Mar', followers: 2000 },
    { name: 'Apr', followers: 2780 },
    { name: 'May', followers: 1890 },
    { name: 'Jun', followers: 2390 },
    { name: 'Jul', followers: 3490 },
];

const posts: Post[] = [
  { id: 1, content: "Exciting news! Our new feature is now live. ✨ #NewFeature", platform: "Twitter", likes: 1200, comments: 250, shares: 75, reach: 25000 },
  { id: 2, content: "A deep dive into our Q2 performance. Check out the blog post!", platform: "LinkedIn", likes: 850, comments: 120, shares: 45, reach: 15000 },
  { id: 3, content: "Behind the scenes at our company retreat. 🌴", platform: "Instagram", likes: 3500, comments: 400, shares: 150, reach: 55000 },
  { id: 4, content: "How to use our product to boost your productivity by 50%.", platform: "Facebook", likes: 2100, comments: 320, shares: 110, reach: 42000 },
];

const engagementData: EngagementData[] = [
    { name: 'Likes', value: 7650, fill: '#3b82f6' },
    { name: 'Comments', value: 1090, fill: '#14b8a6' },
    { name: 'Shares', value: 380, fill: '#d946ef' },
];

const platformData: PlatformData[] = [
    { name: 'Twitter', engagement: 1525, color: '#0ea5e9' },
    { name: 'LinkedIn', engagement: 1015, color: '#0284c7' },
    { name: 'Instagram', engagement: 4050, color: '#c026d3' },
    { name: 'Facebook', engagement: 2530, color: '#2563eb' },
];

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <Header />
        
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {metrics.map(metric => (
            <MetricCard key={metric.title} {...metric} />
          ))}

          <div className="md:col-span-2 lg:col-span-4 p-6 bg-slate-800 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Audience Growth</h3>
            <AudienceChart data={audienceData} />
          </div>

          <div className="md:col-span-2 lg:col-span-2 p-6 bg-slate-800 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Engagement Breakdown</h3>
            <EngagementChart data={engagementData} />
          </div>
          
          <div className="md:col-span-2 lg:col-span-2 p-6 bg-slate-800 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Platform Performance</h3>
            <PlatformPerformanceChart data={platformData} />
          </div>

          <div className="md:col-span-2 lg:col-span-4 p-6 bg-slate-800 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Top Performing Posts</h3>
            <PostPerformanceTable posts={posts} />
          </div>

          <div className="md:col-span-2 lg:col-span-4 p-6 bg-slate-800 rounded-xl shadow-lg">
            <GeminiContentIdeation />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
