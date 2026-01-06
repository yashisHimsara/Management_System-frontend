import { useEffect, useState } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function Dashboard() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/analytics/summary');
            setStats(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    if (!stats) return <div className="p-4">Loading...</div>;

    return (
        <div>
            <h2 className="heading">Dashboard</h2>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatCard title="Total Personnel" value={stats.totalPersonnel} color="blue" />
                <StatCard title="Total Projects" value={stats.totalProjects} color="green" />
                <StatCard title="Total Skills" value={stats.totalSkills} color="indigo" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                {/* Project Status Chart */}
                <div className="card">
                    <h3 className="form-label">Project Status</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats.projectStatus}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="count"
                                    nameKey="status"
                                >
                                    {stats.projectStatus.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Skills Chart */}
                <div className="card">
                    <h3 className="form-label">Top Skills</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.topSkills}>
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Bar dataKey="count" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, color }) {
    return (
        <div className="card" style={{ borderLeft: `4px solid ${color === 'blue' ? '#3B82F6' : color === 'green' ? '#10B981' : '#6366F1'}` }}>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>{title}</p>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{value}</p>
        </div>
    );
}

export default Dashboard;
