export default function formatDate(inputDate) {
  const date = new Date(inputDate);
  const formattedDate = date.toLocaleDateString("en-US");
  return formattedDate;
}
