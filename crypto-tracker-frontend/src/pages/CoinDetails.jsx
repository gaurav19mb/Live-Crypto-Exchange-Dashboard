import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, Loader2 } from 'lucide-react';

const CoinDetails = () => {
    const { id } = useParams();
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get(`/crypto/history/${id}?days=30`);
                const formattedData = response.data.prices.map(item => {
                    const date = new Date(item[0]);
                    return {
                        date: `${date.getMonth() + 1}/${date.getDate()}`,
                        price: item[1]
                    };
                });
                setChartData(formattedData);
                setLoading(false);
                setError("");
            } catch (err) {
                console.error("Error fetching history:", err);
                if (err.response?.status === 429) {
                    setError("Market history is busy. Please try again in 1 minute.");
                } else {
                    setError("Unable to load price chart.");
                }
                setLoading(false);
            }
        };
        fetchHistory();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-[60vh]">
            <Loader2 className="animate-spin h-12 w-12 text-blue-500" />
        </div>
    );

    return (
        <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
            <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white transition-colors mb-4">
                <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
            </Link>
            
            <h1 className="text-4xl font-extrabold uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                {id} <span className="text-2xl text-slate-400 font-normal ml-2">30-Day Trend</span>
            </h1>
            
            {error && (
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-6 py-4 rounded-2xl flex items-center justify-center font-medium animate-pulse">
                    {error}
                </div>
            )}
            
            <div className="glass p-6 md:p-8 rounded-2xl h-[500px] w-full bg-slate-800/40 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="date" stroke="#94a3b8" tick={{fill: '#94a3b8'}} tickMargin={10} axisLine={false} />
                        <YAxis stroke="#94a3b8" domain={['auto', 'auto']} tickFormatter={(value) => `$${value.toLocaleString()}`} tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '10px 15px', color: '#fff', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                            itemStyle={{ color: '#60a5fa', fontWeight: 'bold' }}
                            labelStyle={{ color: '#cbd5e1', marginBottom: '5px' }}
                            formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
                        />
                        <Line 
                            type="monotone" 
                            dataKey="price" 
                            stroke="#60a5fa" 
                            strokeWidth={4} 
                            dot={false} 
                            activeDot={{ r: 8, strokeWidth: 2, fill: '#0f172a', stroke: '#60a5fa' }} 
                            animationDuration={1500}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default CoinDetails;
