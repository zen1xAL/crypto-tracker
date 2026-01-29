import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCoinDetails } from '../api/cryptoApi';
import CoinChart from '../components/Coinchart';

const CoinPage = () => {
    const { id } = useParams();
    const [coin, setCoin] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCoin = async () => {
            try {
                setIsLoading(true);
                const data = await getCoinDetails(id);
                setCoin(data);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCoin();
    }, [id]);

    if (isLoading) return <div className="text-center text-text-primary mt-10">Загрузка...</div>;
    if (!coin) return <div className="text-center text-red-500 mt-10">Монета не найдена</div>;

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <Link to="/" className="text-blue-500 hover:underline mb-6 inline-block">
                &larr; Назад к списку
            </Link>

            <div className="bg-bg-card rounded-2xl p-6 border border-border shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                    <img src={coin.image.large} alt={coin.name} className="w-16 h-16" />
                    <div>
                        <h1 className="text-3xl font-bold text-text-primary">{coin.name}</h1>
                        <span className="text-text-secondary uppercase text-xl">{coin.symbol}</span>
                    </div>
                    <div className="ml-auto text-right">
                        <p className="text-3xl font-mono text-text-primary">
                            ${coin.market_data.current_price.usd.toLocaleString()}
                        </p>
                        <p className={
                            coin.market_data.price_change_percentage_24h > 0
                                ? "text-green-500"
                                : "text-red-500"
                        }>
                            {coin.market_data.price_change_percentage_24h.toFixed(2)}%
                        </p>
                    </div>
                </div>

                <div className="mb-6">
                    <h3 className="text-xl font-bold text-text-primary mb-2">Описание</h3>
                    <p
                        className="text-text-secondary leading-relaxed text-sm"
                        dangerouslySetInnerHTML={{ __html: coin.description.en || "Нет описания" }}
                    ></p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                    <div className="bg-bg-secondary p-4 rounded-lg">
                        <p className="text-text-secondary text-sm">Капитализация</p>
                        <p className="text-text-primary font-bold">
                            ${coin.market_data.market_cap.usd.toLocaleString()}
                        </p>
                    </div>
                    <div className="bg-bg-secondary p-4 rounded-lg">
                        <p className="text-text-secondary text-sm">Макс. 24ч</p>
                        <p className="text-green-500 font-bold">
                            ${coin.market_data.high_24h.usd.toLocaleString()}
                        </p>
                    </div>
                    <div className="bg-bg-secondary p-4 rounded-lg">
                        <p className="text-text-secondary text-sm">Мин. 24ч</p>
                        <p className="text-red-500 font-bold">
                            ${coin.market_data.low_24h.usd.toLocaleString()}
                        </p>
                    </div>
                </div>
                
                <CoinChart coinId={id}/>
            </div>
        </div>
    );
};

export default CoinPage;