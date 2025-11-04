import { NavLink } from "react-router-dom";
export default function Tile({ title, content }) {
  return (
    <>
      <div
        className={`card bg-primary text-secondary-content p-4 flex-1 hover:brightness-95 hover:scale-99 active:scale-98`}
      >
        <div className="card-body flex justify-center items-center">
          <h2 className="card-title">{title}</h2>
          <p>{content}</p>
        </div>
      </div>
    </>
  );
}
