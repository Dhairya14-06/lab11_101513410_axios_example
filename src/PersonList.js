import React, { Component } from "react";
import axios from "axios";

class PersonList extends Component {
  state = {
    persons: [],
    loading: true,
    error: null,
  };

  componentDidMount() {
    axios
      .get("https://randomuser.me/api/?results=10")
      .then((res) => {
        const persons = res.data.results;
        this.setState({ persons, loading: false });
      })
      .catch(() => {
        this.setState({
          error: "Failed to load data.",
          loading: false,
        });
      });
  }

  render() {
    const { persons, loading, error } = this.state;

    if (loading) return <p className="text-center mt-4">Loading...</p>;
    if (error) return <p className="text-danger text-center">{error}</p>;

    return (
      <div className="container mt-4">
        <h2 className="text-center mb-3">Random Users (Axios)</h2>

        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            {persons.map((p, index) => (
              <tr key={index}>
                <td>
                  <img
                    src={p.picture.thumbnail}
                    alt="avatar"
                    className="rounded-circle"
                  />
                </td>
                <td>
                  {p.name.title} {p.name.first} {p.name.last}
                </td>
                <td>{p.email}</td>
                <td>{p.location.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default PersonList;
