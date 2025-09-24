import React, { Component } from "react";

class ClassComponentExample extends Component {
  // ---------- STATE (3 state) ----------
  state = {
    count: 0,          // state 1
    message: "Hello",  // state 2
    isActive: true     // state 3
  };

  // ---------- LIFECYCLE: Component Did Mount ----------
  componentDidMount() {
    console.log("ClassComponent: componentDidMount dipanggil");
  }

  // ---------- LIFECYCLE: Component Did Update ----------
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log("ClassComponent: componentDidUpdate dipanggil karena count berubah");
    }
  }

  // ---------- LIFECYCLE: Component Will Unmount ----------
  componentWillUnmount() {
    console.log("ClassComponent: componentWillUnmount dipanggil");
  }

  render() {
    const { title, subtitle, color } = this.props; // ---------- PROPS (3 props) ----------

    return (
      <div style={{ border: "2px solid gray", padding: "10px", margin: "10px" }}>
        <h2 style={{ color }}>{title}</h2> {/* props 1 */}
        <h4>{subtitle}</h4> {/* props 2 */}
        <p>Status Aktif: {this.state.isActive ? "Ya" : "Tidak"}</p> {/* state 3 */}
        <p>Pesan: {this.state.message}</p> {/* state 2 */}
        <p>Hitungan: {this.state.count}</p> {/* state 1 */}
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Tambah Count
        </button>
      </div>
    );
  }
}

export default ClassComponentExample;
