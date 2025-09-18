const LoadingSpinner = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <h1>Loading.....</h1>
      <div className="spinner-border" role="status" style={{ width: "7rem", height: "7rem" }}>
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
