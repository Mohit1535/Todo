import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Todo() {
  let [TodoStateData, setTodoStateData] = useState([]);

  async function deleteRecord(id) {
    if (window.confirm("Are you sure you want to delete the task?")) {
      let response = await fetch(
        `${process.env.REACT_APP_BACKEND_SERVER || "http://localhost:9000"}/todo/${id}`,
        {
          method: "DELETE",
          headers: { "content-type": "application/json" },
        }
      );
      response = await response.json();

      // Refresh list after delete
      getAPIData();
    }
  }

  async function getAPIData() {
    let response = await fetch(
      `${process.env.REACT_APP_BACKEND_SERVER || "http://localhost:9000"}/todo`,
      {
        method: "GET",
        headers: { "content-type": "application/json" },
      }
    );
    response = await response.json();
    setTodoStateData(response);
  }

  useEffect(() => {
    getAPIData();
  }, []);

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-danger rounded shadow-sm">
        <h3 className="text-white m-0">📋 Todo List</h3>
        <Link to="/create" className="btn btn-light fw-bold">
          <i className="fa fa-plus me-2"></i> Add New Task
        </Link>
      </div>

      {/* Table */}
      <div className="table-responsive shadow-sm">
        <table className="table table-bordered table-hover align-middle text-center">
          <thead className="table-primary">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Task Name</th>
              <th scope="col">Reporter Name</th>
              <th scope="col">Pic</th>
              <th scope="col">Status</th>
              <th scope="col">Description</th>
              <th scope="col">Completion Date</th>
              <th scope="col">Deadline Date</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {TodoStateData.map((item) => (
              <tr key={item.id || item._id}>
                <td>{item.id || item._id}</td>
                <td>{item.name}</td>
                <td>{item.reporterName}</td>
<td>
  <Link
    to={`${process.env.REACT_APP_BACKEND_SERVER || "http://localhost:9000"}/${item.pic}`}
    target="_blank"
    rel="noreferrer"
  >
    <img
      src={
        item.pic
          ? `${process.env.REACT_APP_BACKEND_SERVER || "http://localhost:9000"}/${item.pic}`
          : "/default-image.png"
      }
      height={50}
      width={100}
      alt={item.name}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "/default-image.png";
      }}
    />
  </Link>
</td>

                <td>{item.active ? "Completed" : "Not Completed"}</td>
                <td>{item.description}</td>
                <td>{item.completiondate}</td>
                <td>{item.deadlinedate}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteRecord(item.id || item._id)}
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
