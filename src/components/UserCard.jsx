import '../App.css';

function UserCard({ name, role, email, phone, image }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card card-aesthetic">
        <img 
          src={image} 
          className="card-img-top-custom" 
          alt={name}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">
            <span className="badge bg-primary rounded-pill">{role}</span>
          </p>
          <div className="card-text text-muted user-info mt-auto">
            <small>📧 {email}</small>
            <small>📱 {phone}</small>
          </div>
        </div>
        <div className="card-footer bg-transparent border-0 pt-0">
          <button className="btn btn-outline-primary btn-sm w-100">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;