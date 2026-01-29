import axios from 'axios';

const BASE_URL = 'https://api.coingecko.com/api/v3';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
})

export const getCoinsList = async () => {
  try {
    const response = await api.get(`/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 21,
        page: 1,
        sparkline: false,
      }
    });
    return response.data;
  } catch (error) {
    console.error('Ошибка при загрузке монет (а вот доллар бы так не поступил):', error);
    throw error;
  }
};

export const getCoinDetails = async (id) => {
  try {
    const response = await api.get(`/coins/${id}`, {
      params: {
        localization: false, // ток инглиш
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Ошибка при загрузке монеты ${id}:`, error);
    throw error;
  }
};

// Получение графика (истории цен)
export const getCoinHistory = async (id) => {
  try {
    const response = await api.get(`/coins/${id}/market_chart`, {
      params: {
        vs_currency: 'usd',
        days: '14',
        interval: 'daily'
      }
    });
    return response.data.prices;
  } catch (error) {
    console.error('Ошибка загрузки графика:', error);
    return [];
  }
};