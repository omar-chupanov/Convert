import { useEffect, useState } from 'react'
import CurrencyConverter from './components/CurrencyConverter.jsx';

const popularCurrencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'BYN', 'KZT', 'RUB', 'MDL', 'AZN', 'UZS', 'GEL'];

function App() {
  const [rates, setRates] = useState({});

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(response => response.json())
      .then(data => {
        const filteredRates = Object.keys(data.rates)
          .filter(currency => popularCurrencies.includes(currency))
          .reduce((obj, currency) => {
            obj[currency] = data.rates[currency];
            return obj;
          }, {});
        setRates(filteredRates);
      })
      .catch(error => console.error('Error', error));
  }, [])

  return (
    <>
      <div className='blockContainer'>
        <CurrencyConverter rates={rates}/>
      </div>
    </>
  )
}

export default App
