import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';

const Portfolio = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [portfolio, setPortfolio] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPortfolio = async () => {
        try {
            const response = await api.get('/portfolio');
            setPortfolio(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching portfolio:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchPortfolio();
    }, [user, navigate]);

    const handleRemove = async (id) => {
        try {
            await api.delete(`/portfolio/${id}`);
            fetchPortfolio();
        } catch (error) {
            alert('Failed to remove item');
        }
    };

    if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div></div>;

    const totalValue = portfolio.reduce((acc, item) => acc + (item.amountOwned * item.buyPrice), 0); // Note: Simple estimation using buy price. For realtime value, we'd fetch live prices.

    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">Your Portfolio</h1>
            <p className="text-xl">Total Investment: <span className="font-bold">${totalValue.toFixed(2)}</span></p>
            
            <div className="overflow-x-auto glass rounded-xl">
                <table className="w-full text-left">
                    <thead className="bg-gray-800/50">
                        <tr>
                            <th className="p-4 text-slate-300 font-semibold">Coin</th>
                            <th className="p-4 text-slate-300 font-semibold">Amount Ownded</th>
                            <th className="p-4 text-slate-300 font-semibold">Buy Price</th>
                            <th className="p-4 text-slate-300 font-semibold">Total Cost</th>
                            <th className="p-4 text-slate-300 font-semibold">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {portfolio.length === 0 ? (
                            <tr><td colSpan="5" className="p-4 text-center text-slate-400">No coins in portfolio</td></tr>
                        ) : portfolio.map((item) => (
                            <tr key={item.id} className="border-t border-gray-700/50 hover:bg-gray-800/30 transition-colors">
                                <td className="p-4 font-medium uppercase">{item.symbol}</td>
                                <td className="p-4">{item.amountOwned}</td>
                                <td className="p-4">${item.buyPrice.toFixed(2)}</td>
                                <td className="p-4">${(item.amountOwned * item.buyPrice).toFixed(2)}</td>
                                <td className="p-4">
                                    <button onClick={() => handleRemove(item.id)} className="text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-400/10 cursor-pointer transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Portfolio;
