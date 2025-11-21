export default function Button({ text, href }) {
  return (
    <a
      href={href || "#"}
      className="bg-yellow-500 text-black px-6 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-400 transition"
    >
      {text}
    </a>
  );
}
