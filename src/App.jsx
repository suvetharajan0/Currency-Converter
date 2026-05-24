import { useEffect, useState } from 'react'
import './App.css'
import  axios from "axios";

function App() {
  const[amount,setAmount]=useState(1);
  const[fromCurrency,setFromCurrency]=useState("USD");
  const[toCurrency,setToCurrency]=useState("INR");
  const[convertedAmount,setConvertedAmount]=useState(null);
  const[exchangeRate,setExchangeRate]=useState(null)
  
  const handleAmountChange=(e)=>{
    const value=parseFloat(e.target.value)
    setAmount(isNaN(value) ? 0 : value);
  }
  const handleFromCurrencyChange =(e)=>{
    setFromCurrency(e.target.value)
  }
  const handleToCurrencyChange =(e)=>{
    setToCurrency(e.target.value)
  }
  
  useEffect(()=>{
    const getExchangeRate =async()=>{
      try{
        let url=`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
        const response=await axios.get(url)
        setExchangeRate(response.data.rates[toCurrency])
      }
      catch (error){
        console.error("Error in fetching exchange rate:",error)
      }
    }
   getExchangeRate();
  },[fromCurrency,toCurrency])
  
  useEffect(()=>{
    if (exchangeRate !== null){
       setConvertedAmount((amount * exchangeRate).toFixed(2))
    }
  },[amount,exchangeRate])
 
  return (
    <>
      <div className="currency-converter">
        <div className="box"></div>
        <div className="data">
          <h1>Currency Converter</h1>
          <div className="input-converter">
            <label htmlFor="amt">Amount</label>
            <input type="number" name="" id="amt"value={amount} onChange={handleAmountChange} />
          </div>
           <div className="input-converter">
            <label htmlFor="fromCurrency">From Currency</label>
            <select name="" id="fromCurrency" value={fromCurrency} onChange={handleFromCurrencyChange}>
              <option value="USD">UNITED STATUS</option>
              <option value="EUR">EURO</option>
              <option value="GBP">BRITISH POUND</option>
              <option value="JPY">JAPANESE YEN</option>
              <option value="CAD">CANADIAN DOLLAR</option>
              <option value="CNY">CHINESE YUAN</option>
              <option value="INR">INDIAN RUPEE</option>
              <option value="BRL">BRAZILIAN REAL</option>
              <option value="ZAR">SOUTH AFRICAN RAND</option>
              <option value="AUD">AUSTRALIAN DOLLAR</option>
            </select>
          </div>
            <div className="input-converter">
            <label htmlFor="TOCurrency">To Currency</label>
            <select name="" id="TOCurrency" value={toCurrency} onChange={handleToCurrencyChange}>
              <option value="USD">UNITED STATUS</option>
              <option value="EUR">EURO</option>
              <option value="GBP">BRITISH POUND</option>
              <option value="JPY">JAPANESE YEN</option>
              <option value="CAD">CANADIAN DOLLAR</option>
              <option value="CNY">CHINESE YUAN</option>
              <option value="INR">INDIAN RUPEE</option>
              <option value="BRL">BRAZILIAN REAL</option>
              <option value="ZAR">SOUTH AFRICAN RAND</option>
              <option value="AUD">AUSTRALIAN DOLLAR</option>
            </select>
          </div>
          <div className="result">
            <p>{amount} {fromCurrency} is equal to {convertedAmount} {toCurrency}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
