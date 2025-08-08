import { useState } from "react"
import styles from './component.module.css'


export default function CurrencyConverter({ rates }) {
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [result, setResult] = useState(null);
    const [inputValue, setInputValue] = useState('');

    const convertCurrency = () => {
        const parsedAmount = parseFloat(inputValue);
        if (!isNaN(parsedAmount) && rates[fromCurrency] && rates[toCurrency]) {
            const conversionRate = rates[toCurrency] / rates[fromCurrency];
            const convertedAmount = (parsedAmount * conversionRate).toFixed(2);
            setResult(convertedAmount);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <input type="number"
                    min={0}
                    placeholder="0"
                    onChange={e=> setInputValue(e.target.value)}
                    value={inputValue}
                />
                <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)}>
                    {Object.keys(rates).map((currency)=>(
                        <option value={currency} key={currency}>{currency}</option>
                    ))}
                </select>
                <span>to</span>
                <select value={toCurrency} onChange={e => setToCurrency(e.target.value)}>
                    {Object.keys(rates).map((currency)=>(
                        <option value={currency} key={currency}>{currency}</option>
                    ))}
                </select>
            </div>
            <button onClick={convertCurrency} className={styles.button}>Convert</button>
            {inputValue && result && (
                <p>{inputValue} {fromCurrency} = {result} {toCurrency}</p>
            )}
        </div>
    )
}