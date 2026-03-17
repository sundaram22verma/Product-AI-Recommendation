const ProductList = ({ title, products, highlight, className = "" }) => (
    <div className={`product-section ${className}`.trim()}>
      <h2>
        {title}
        {highlight && <span className="recommended-badge">AI Selected</span>}
      </h2>
  
      {products.length === 0 ? (
        <div className="empty-state">No results found.</div>
      ) : (
        <ul className="product-list">
          {products.map((p) => (
            <li key={p.id} className="product-item">
              <div className="product-name">{p.name}</div>
              <div className="product-details">
                <span className="product-price">${p.price}</span>
                <span className="product-category">{p.category}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  
  export default ProductList;
  