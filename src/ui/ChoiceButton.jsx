export default function ChoiceButton({
  children,
  className,
  id,
  number,
  content,
  isSelected,
  ...props
}) {
  //   console.log({ isSelected });
  return (
    <button className={`w-full ${className}`} id={id} {...props}>
      <span
        className={`text-2xl text-gray-700 w-1/10 ${
          isSelected ? "text-green-50" : ""
        }`}
      >
        {number}:{" "}
      </span>
      <span className="w-9/10">{content}</span>
    </button>
  );
}
