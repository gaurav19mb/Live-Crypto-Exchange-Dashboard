import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { TrendingUp, TrendingDown, Search, Loader2 } from 'lucide-react';

const Dashboard = () => {
    const [cryptos, setCryptos] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTopCryptos = async () => {
            try {
                const response = await api.get('/crypto/top');
                setCryptos(response.data);
                setLoading(false);
                setError("");
            } catch (err) {
                console.error("Error fetching cryptos:", err);
                if (err.response?.status === 429) {
                    setError("API Rate limit reached. Using cached or limited data.");
                } else {
                    setError("Unable to load live data. Please refresh later.");
                }
                setLoading(false);
            }
        };
        fetchTopCryptos();
    }, []);

    useEffect(() => {
        const fetchSearchResults = async () => {
            if (searchQuery.trim().length === 0) {
                setSearchResults([]);
                return;
            }
            setIsSearching(true);
            try {
                const response = await api.get(`/crypto/search?query=${searchQuery}`);
                setSearchResults(response.data.coins ? response.data.coins.slice(0, 5) : []);
                setError("");
            } catch (err) {
                console.error("Error searching:", err);
                if (err.response?.status === 429) {
                    setError("Search is temporarily busy. Please wait.");
                }
                setSearchResults([]);
            }
            setIsSearching(false);
        };

        const timeoutId = setTimeout(() => {
            fetchSearchResults();
        }, 800); // Increased debounce to 800ms

        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    return (
        <div className="space-y-12 animate-fade-in w-full max-w-5xl mx-auto flex flex-col items-center">
            
            {/* Centered Large Search Bar */}
            <div className="w-full flex flex-col items-center mt-12 mb-8 relative z-40">
                <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 mb-6 text-center">
                    Discover Crypto
                </h1>
                
                {error && (
                    <div className="mb-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-2 rounded-xl text-sm font-medium animate-pulse">
                        {error}
                    </div>
                )}
                <div className="relative w-full max-w-2xl">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-6 w-6 text-gray-400" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search for Bitcoin, Ethereum, Dogecoin..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full pl-12 pr-4 py-4 text-lg bg-slate-800/80 border border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-white transition-all shadow-2xl backdrop-blur-md"
                    />
                    
                    {/* Autocomplete Dropdown */}
                    {searchQuery.trim().length > 0 && (
                        <div className="absolute mt-2 w-full bg-slate-800/95 backdrop-blur-xl border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
                            {isSearching ? (
                                <div className="p-4 flex items-center justify-center text-slate-400">
                                    <Loader2 className="animate-spin h-5 w-5 mr-2" /> Searching...
                                </div>
                            ) : searchResults.length > 0 ? (
                                <ul className="max-h-60 overflow-y-auto">
                                    {searchResults.map((coin) => (
                                        <li 
                                            key={coin.id} 
                                            onClick={() => navigate(`/coin/${coin.id}`)}
                                            className="px-4 py-3 hover:bg-slate-700/50 cursor-pointer flex items-center space-x-3 transition-colors border-b border-slate-700/50 last:border-0"
                                        >
                                            <img src={coin.thumb} alt={coin.name} className="w-8 h-8 rounded-full" />
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-white">{coin.name}</span>
                                                <span className="text-xs text-slate-400 uppercase">{coin.symbol}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="p-4 text-center text-slate-400">
                                    No results found for "{searchQuery}"
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Top 10 Cryptos Grid */}
            <div className="w-full">
                <h2 className="text-2xl font-bold mb-6 border-b border-gray-800 pb-2">Trending Top 10</h2>
                
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="animate-spin h-12 w-12 text-blue-500" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cryptos.map(coin => (
                            <Link to={`/coin/${coin.id}`} key={coin.id}>
                                <div className="glass p-5 rounded-2xl hover:-translate-y-2 hover:shadow-blue-500/20 hover:shadow-xl transition-all duration-300 cursor-pointer bg-slate-800/40 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="flex justify-between items-start relative z-10">
                                        <div className="flex items-center space-x-3">
                                            <img src={coin.image} alt={coin.name} className="w-10 h-10 object-contain drop-shadow-md" />
                                            <div>
                                                <h3 className="font-bold text-lg leading-tight">{coin.name}</h3>
                                                <span className="bg-slate-700/50 px-2 py-0.5 rounded text-xs font-semibold uppercase text-slate-300 mt-1 inline-block">
                                                    {coin.symbol}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-lg tracking-tight">${coin.current_price.toLocaleString()}</p>
                                            <div className={`flex items-center space-x-1 text-sm justify-end font-medium ${coin.price_change_percentage_24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                {coin.price_change_percentage_24h >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                                <span>{Math.abs(coin.price_change_percentage_24h).toFixed(2)}%</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-5 pt-4 border-t border-slate-700/50 flex justify-between text-sm text-slate-400 relative z-10 font-medium">
                                        <span>Market Cap</span>
                                        <span>${(coin.market_cap / 1e9).toFixed(2)}B</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
