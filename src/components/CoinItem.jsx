import { Link } from 'react-router-dom';

const CoinItem = ({ coin }) => {
    return (
        <Link to={`/coin/${coin.id}`} className="block h-full">
            
            <div className="bg-bg-card p-4 rounded-xl border border-border hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer h-full flex flex-col justify-center">
                
                <div className="flex items-center gap-4">
                    <img src={coin.image} alt={coin.name} className="w-10 h-10 shrink-0" /> 
                    
                    <div className="min-w-0 flex-1"> 
                        <h2 className="text-xl font-bold text-text-primary leading-tight">
                            {coin.name}
                        </h2>
                        <p className="text-text-secondary uppercase text-sm mt-1">{coin.symbol}</p>
                    </div>
                    
                    <div className="ml-auto text-right shrink-0">
                        <p className="text-text-primary font-mono text-lg">
                            ${coin.current_price.toLocaleString()}
                        </p>
                        <p className={
                            coin.market_data?.price_change_percentage_24h > 0 || coin.price_change_percentage_24h > 0
                                ? "text-green-500 text-sm"
                                : "text-red-500 text-sm"
                        }>
                            {(coin.price_change_percentage_24h || coin.market_data?.price_change_percentage_24h || 0).toFixed(2)}%
                        </p>
                    </div>
                </div>

            </div>
        </Link>
    );
};

export default CoinItem;