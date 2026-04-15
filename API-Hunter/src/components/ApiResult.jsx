import { useSelector } from "react-redux";

function ApiResult() {
  const { data, loading, error } = useSelector((state) => state.api);

  return (
    <div className="card">
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data && (
        <pre className="result">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default ApiResult;