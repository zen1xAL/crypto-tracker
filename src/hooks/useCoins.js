import { useState, useEffect } from 'react';
import { getCoinsList } from '../api/cryptoApi';

export const useCoins = () => {
    const [coins, setCoins] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const data = await getCoinsList();
                setCoins(data);
            } catch (err) {
                setError(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []); 

    return { coins, isLoading, error };
};