export default async function PostTitle() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await res.json();

  return <p className="max-w-2xl text-gray-600">{data.title}</p>;
}
