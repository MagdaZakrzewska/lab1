import React, { useState } from 'react';

const BasicUsageComponent = () => {
  // 1. Użycie hooka useState
  // 'count' to aktualny stan (początkowo 0)
  // 'setCount' to funkcja, której używamy do aktualizacji stanu
  const [count, setCount] = useState(0);

  // 2. Funkcja obsługująca kliknięcie
  const handleIncrement = () => {
    // Użycie funkcji aktualizującej stan
    // Zwiększenie bieżącej wartości 'count' o 1
    setCount(count + 1);
    
    // Dobrą praktyką w przypadku aktualizacji na podstawie poprzedniego stanu
    // jest użycie funkcji callback (co jest bardziej zalecane):
    // setCount(prevCount => prevCount + 1); 
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>🚀 Komponent z licznikiem (useState)</h3>
      
      {/* Wyświetlenie aktualnego stanu */}
      <p>
        Aktualna wartość licznika: <strong>{count}</strong>
      </p>

      {/* Przycisk, który wywołuje funkcję aktualizującą stan */}
      <button onClick={handleIncrement} style={{ padding: '10px 15px', fontSize: '16px', cursor: 'pointer' }}>
        Zwiększ Licznik (+1)
      </button>

      <p style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        Za każdym kliknięciem przycisku, wywoływane jest `setCount`, co powoduje ponowne wyrenderowanie komponentu z nową wartością stanu.
      </p>
    </div>
  );
};

export default BasicUsageComponent;