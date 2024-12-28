const Card = ({ title, children, className }) => {
    return (
      <div className={`bg-[#111827] rounded-lg p-5 shadow-lg ${className}`}>
        {title && <h2 className="text-white text-lg font-semibold mb-4">{title}</h2>}
        {children}
      </div>
    );
  };
  
  export default Card;
  