import '../App.css';

function ProductCard({ name, price, category, description, image }) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card card-aesthetic">
        <img 
          src={image} 
          className="card-img-top-custom" 
          alt={name}
        />
        <div className="card-body d-flex flex-column">
          <span className="badge badge-secondary mb-2 align-self-start rounded-pill">
            {category}
          </span>
          <h6 className="card-title mb-2">{name}</h6>
          <p className="card-text small text-muted flex-grow-1">
            {description}
          </p>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <h5 className="text-primary mb-0 product-price">฿{price.toLocaleString()}</h5>
            <button className="btn btn-sm btn-primary">
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;