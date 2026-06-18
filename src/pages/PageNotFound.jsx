
const styles = `
  .page-404 {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
    background-color: #f9f9f8;
  }
  .error-code {
    font-size: clamp(80px, 20vw, 120px);
    font-weight: 500;
    line-height: 1;
    letter-spacing: -4px;
    color: #1a1a1a;
    margin: 0;
  }
  .error-code span {
    color: #b0aea8;
  }
  .error-divider {
    width: 40px;
    height: 2px;
    background: #d3d1c7;
    margin: 1.5rem auto;
    border-radius: 2px;
  }
  .error-title {
    font-size: 22px;
    font-weight: 500;
    color: #1a1a1a;
    margin: 0 0 0.5rem;
  }
  .error-desc {
    font-size: 15px;
    color: #5f5e5a;
    margin: 0 0 2rem;
    max-width: 340px;
  }
  .btn-home {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 8px;
    border: 1px solid #d3d1c7;
    background: #ffffff;
    color: #1a1a1a;
    font-size: 14px;
    text-decoration: none;
    transition: background 0.15s;
  }
  .btn-home:hover {
    background: #f1efe8;
  }
`

const PageNotFound = () => {
  return (
    <>
      <style>{styles}</style>
      <div className="page-404">
        <p className="error-code">4<span>0</span>4</p>
        <div className="error-divider" />
        <p className="error-desc">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a href="/" className="btn-home">
          ← Back to home
        </a>
      </div>
    </>
  )
}

export default PageNotFound