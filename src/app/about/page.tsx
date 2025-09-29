import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <p className="text-gray-700 mb-4">
        Welcome to our Book Shop! We offer a wide range of books from different genres to cater to every reader.
      </p>
      <Image
        src="/about.jpg"
        alt="About Us"
        width={600}
        height={400}
        className="w-full max-w-lg rounded shadow"
      />
    </div>
  );
}
