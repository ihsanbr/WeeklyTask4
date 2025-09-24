import React, { useState, useEffect } from "react";

const FunctionalComponentExample = ({ title, subtitle, color }) => {
  // ---------- STATE (3 state) ----------
  const [count, setCount] = useState(0);        // state 1
  const [message, setMessage] = useState("Hi"); // state 2
  const [isActive, setIsActive] = useState(true); // state 3

  // ---------- LIFECYCLE: componentDidMount + componentWillUnmount ----------
  useEffect(() => {
    console.log("FunctionalComponent: componentDidMount dipanggil");

    return () => {
      console.log("FunctionalComponent: componentWillUnmount dipanggil");
    };
  }, []);

  // ---------- LIFECYCLE: componentDidUpdate (ketika count berubah) ----------
  useEffect(() => {
    console.log("FunctionalComponent: componentDidUpdate dipanggil karena count berubah");
  }, [count]);

  return (
    <div style={{ border: "2px solid blue", padding: "10px", margin: "10px" }}>
      <h2 style={{ color }}>{title}</h2> {/* props 1 */}
      <h4>{subtitle}</h4> {/* props 2 */}
      <p>Status Aktif: {isActive ? "Ya" : "Tidak"}</p> {/* state 3 */}
      <p>Pesan: {message}</p> {/* state 2 */}
      <p>Hitungan: {count}</p> {/* state 1 */}
      <button onClick={() => setCount(count + 1)}>Tambah Count</button>
    </div>
  );
};

export default FunctionalComponentExample;
