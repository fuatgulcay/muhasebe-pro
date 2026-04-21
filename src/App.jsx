
import { useState } from "react";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState("gelir");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");

  const addTransaction = () => {
    if (!desc || !amount) return;

    const newItem = {
      id: Date.now(),
      type,
      desc,
      amount: parseFloat(amount)
    };

    setTransactions([newItem, ...transactions]);
    setDesc("");
    setAmount("");
  };

  const totalGelir = transactions
    .filter(t => t.type === "gelir")
    .reduce((a, b) => a + b.amount, 0);

  const totalGider = transactions
    .filter(t => t.type === "gider")
    .reduce((a, b) => a + b.amount, 0);

  const bakiye = totalGelir - totalGider;

  return (
    <div style={{ padding: 20 }}>
      <h1>Muhasebe Programı</h1>

      <select onChange={(e) => setType(e.target.value)}>
        <option value="gelir">Gelir</option>
        <option value="gider">Gider</option>
      </select>

      <input
        placeholder="Açıklama"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <input
        placeholder="Tutar"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addTransaction}>Ekle</button>

      <h3>Gelir: {totalGelir} ₺</h3>
      <h3>Gider: {totalGider} ₺</h3>
      <h2>Bakiye: {bakiye} ₺</h2>

      {transactions.map((t) => (
        <div key={t.id}>
          {t.type} - {t.desc} - {t.amount} ₺
        </div>
      ))}
    </div>
  );
}