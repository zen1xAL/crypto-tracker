import { useState } from 'react';
import CoinItem from '../components/CoinItem';
import Loader from '../components/Loader';
import Search from '../components/Search';
import { useCoins } from '../hooks/useCoins';

const Home = () => {
    const { coins, isLoading, error } = useCoins();
    const [query, setQuery] = useState('');

    const filteredCoins = coins.filter(coin =>
        coin.name.toLowerCase().includes(query.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="container mx-auto p-4 max-w-5xl">
            <Search value={query} onChange={setQuery} />

            {isLoading && <Loader />}
            
            {error && (
                <div className="text-center mt-10">
                    <p className="text-red-500 font-bold mb-2">Ошибка загрузки данных</p>
                    <p className="text-text-secondary text-sm">
                        Возможно, превышен лимит бесплатных запросов API. Подождите минуту.
                    </p>
                </div>
            )}

            {!isLoading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCoins.map((coin) => (
                        <CoinItem key={coin.id} coin={coin} />
                    ))}

                    {filteredCoins.length === 0 && (
                        <p className="text-center text-text-secondary col-span-full mt-10">
                            Ничего не найдено
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;