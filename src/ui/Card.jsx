export default function Card({ children, title }) {
  return (
    <div className="card card-border bg-base-100 w-3/4 h-3/4">
      <div className="card-body h-full flex justify-center items-center">
        <h2 className="card-title text-accent h-1/10 text-4xl mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
}
