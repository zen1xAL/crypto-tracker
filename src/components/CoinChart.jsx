import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getCoinHistory } from '../api/cryptoApi';

const CoinChart = ({ coinId }) => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoading(true);
      const data = await getCoinHistory(coinId);
      const formattedData = data.map((item) => ({
        date: new Date(item[0]).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
        price: item[1]
      }));
      setHistory(formattedData);
      setIsLoading(false);
    };
    if (coinId) fetchHistory();
  }, [coinId]);

  if (isLoading) return <div className="text-center text-text-secondary py-10">Загрузка графика...</div>;
  if (!history.length) return <div className="text-center text-text-secondary py-10">График недоступен</div>;

  return (
    <div className="h-[300px] w-full mt-10">
      <h3 className="text-xl font-bold text-text-primary mb-4">График цены (14 дней)</h3>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={history}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <YAxis domain={['auto', 'auto']} hide={true} />

          <Tooltip
            contentStyle={{ backgroundColor: 'var(--color-bg-secondary)', border: 'none', borderRadius: '8px', color: 'var(--color-text-primary)' }}
            itemStyle={{ color: 'var(--color-text-primary)' }}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Цена']}
          />

          <Area
            type="monotone"
            dataKey="price"
            stroke="#3b82f6"
            fillOpacity={1}
            fill="url(#colorPrice)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CoinChart;