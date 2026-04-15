import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchApi } from "../features/apiSlice";

function ApiForm() {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(fetchApi({ url, method }));
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter API URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
        </select>
        <button type="submit">Send Request</button>
      </form>
    </div>
  );
}

export default ApiForm;