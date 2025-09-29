import Image from "next/image";

type Book = {
  title: string;
  author: string;
  image: string;
};

const books: Book[] = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", image: "/book1.jpg" },
  { title: "1984", author: "George Orwell", image: "/book2.jpg" },
  { title: "Harry Potter", author: "J.K. Rowling", image: "/book3.jpg" },
];

export default function HomePage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Welcome to Our Book Shop!</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <Image
              src={book.image}
              alt={book.title}
              width={300}
              height={200}
              className="w-full h-48 object-cover mb-4 rounded"
            />
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p className="text-gray-700">by {book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
