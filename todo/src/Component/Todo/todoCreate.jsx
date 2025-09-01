import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function TodoCreate() {
  let [TodoStateData, setTodoStateData] = useState([])

  let [data, setData] = useState({
    name: "",
    reporterName: "",
    pic: "",
    active: true,
    description: "",
    completiondate:"",
    deadlinedate: ""
  })

  let [show, setShow] = useState(false)
  let navigate = useNavigate()

  function getInputData(e) {
  let name = e.target.name;
  let value =
    e.target.files && e.target.files.length > 0
      ? "todo/" + e.target.files[0].name
      : e.target.value;

  setData((old) => {
    return {
      ...old,
      [name]: name === "active" ? (value === "1" ? true : false) : value,
    };
  });
}


  async function postSubmit(e) {
  e.preventDefault();

  try {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER || "http://localhost:9000"}/todo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data }),
    });

    if (!response.ok) {
      throw new Error("Failed to save todo");
    }

    let result = await response.json();
    if (result) {
      navigate("/");
    } else {
      alert("Something went wrong");
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}

useEffect(() => {
  (async () => {
    try {
      let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER || "http://localhost:9000"}/todo`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      let data = await response.json();
      setTodoStateData(data);
    } catch (err) {
      console.error(err);
    }
  })();
}, []);

  return (
    <div className="container mt-4">
      <div className="col-lg-8 col-md-10 col-12 mx-auto shadow p-4 rounded bg-light">
        <h5 className="bg-danger text-light text-center p-3 rounded">
          Create Todo
          <Link to="/" className="float-end text-light">
            <i className="fa fa-arrow-left" style={{ cursor: "pointer" }}></i>
          </Link>
        </h5>

        <form onSubmit={postSubmit} className="mt-3">
          <div className="row">
            {/* Task Name */}
            <div className="mb-3 col-md-6">
              <label>Task Name*</label>
              <input
                type="text"
                name="name"
                placeholder="Enter Task Name"
                onChange={getInputData}
                className="form-control"
              />
            </div>

            {/* Reporter */}
            <div className="mb-3 col-md-6">
              <label>Reporter Name*</label>
              <input
                type="text"
                name="reporterName"
                placeholder="Enter Reporter Name"
                onChange={getInputData}
                className="form-control"
              />
            </div>
          </div>

          <div className="row">
            {/* Pic */}
            <div className="mb-3 col-md-6">
              <label>Pic*</label>
              <input
                type="file"
                name="pic"
                onChange={getInputData}
                className="form-control"
              />
            </div>

            {/* Status */}
            <div className="mb-3 col-md-6">
              <label>Status*</label>
              <select
                name="active"
                onChange={getInputData}
                className="form-select"
              >
                <option value="1">Completed</option>
                <option value="0">Not Completed</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mb-3">
            <label>Description*</label>
            <textarea
              name="description"
              placeholder="Enter Description"
              onChange={getInputData}
              className="form-control"
            ></textarea>
          </div>

          {/* Deadline */}
          <div className="mb-3">
            <label>Completion Date*</label>
            <input
              type="date"
              name="completiondate"
              onChange={getInputData}
              className="form-control"
            />
          </div>


                <div className="mb-3">
            <label>Deadline Date*</label>
            <input
              type="date"
              name="deadlinedate"
              onChange={getInputData}
              className="form-control"
            />
          </div>


          <button type="submit" className="btn btn-danger w-100">
            Save Task
          </button>
        </form>
      </div>
    </div>
  )
}
