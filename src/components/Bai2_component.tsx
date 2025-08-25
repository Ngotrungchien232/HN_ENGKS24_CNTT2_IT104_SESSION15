import { Component } from "react";

export default class Bai2_component extends Component {

  state = {
    color: "#000000",        
    submittedColor: ""        
  };


  handleChange = (event) => {
    this.setState({ color: event.target.value });
  };


  handleSubmit = (event) => {
    event.preventDefault(); 
    this.setState({ submittedColor: this.state.color });
  };

  render() {
    return (
      <div style={{ padding: "20px"}}>
        <h2>Form chọn màu</h2>

        <form onSubmit={this.handleSubmit}>
          <label>
            Màu sắc:{" "}
            <input
              type="color"
              value={this.state.color}
              onChange={this.handleChange}
            />
          </label>
          <button type="submit">Submit</button>
        </form>
        {this.state.submittedColor && (
          <div style={{ marginTop: "20px" }}>
            <p>{`{ color: '${this.state.submittedColor}' }`}</p>
            <div
              style={{
                width: "100px",
                height: "50px",
                backgroundColor: this.state.submittedColor,
                border: "1px solid #000"
              }}
            ></div>
          </div>
        )}
      </div>
    );
  }
}
