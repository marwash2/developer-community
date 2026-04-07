import Link from "next/link";

const NotFoundPage = () => {
  return (
    <section className="py-20 text-center space-y-4">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href={"/"} className="rounded-lg bg-black text-white px-4 py-2">
        Go Back Home
      </Link>
    </section>
  );
};

export default NotFoundPage;
