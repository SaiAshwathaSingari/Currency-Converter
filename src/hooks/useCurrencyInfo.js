const baseUrl = import.meta.env.VITE_CURRENCY_API;
import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch(`${baseUrl}/${currency}.json`)
      .then((response) => response.json())
      .then((res) => {
        if (res && res[currency]) {
          setData(res[currency]);
        } else {
          setData({});
        }
      })
      .catch((err) => {
        console.error("Error fetching currency data:", err);
        setData({});
      });
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
