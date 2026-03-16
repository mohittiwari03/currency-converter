import {useState, useEffect} from 'react'

function useCurrencyInfo(currency)  {

    const url = `https://v6.exchangerate-api.com/v6/6dd592e15d7d18f9e041124a/latest/${currency}`

    const [data, setData] = useState({})
    useEffect(() => {
        fetch(url)
        .then((res) => res.json())
        .then((res) => setData(res.conversion_rates))
        // console.log(data);
    }, [currency])
    console.log(data);
    return data;
}


// async function getData() {
//   try {
//     const response = await fetch(url);
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error("Error fetching data:", error);
//   }
// }

// getData()


export default useCurrencyInfo;