import  { Component } from 'react'

export default class Bai1_component extends Component {
  
    state = {
        email : "", 
        submittedEmail: "" 
    };

  
    handleChange = (event) => {
        this.setState({email: event.target.value});
    }


    handleSubmit = (event) => {
        event.preventDefault();
        this.setState({submittedEmail: this.state.email});
    }

  render() {
    return (
      <div>
         <h2>Form</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            Email:{" "}
            <input
              type="email"
              value={this.state.email}       
              onChange={this.handleChange}   
            />
          </label>
          <button type="submit">Submit</button>
        </form>
        {this.state.submittedEmail && (
          <p>
            {`{ email: '${this.state.submittedEmail}' }`}
          </p>
        )}

      </div>
    )
  }
}
