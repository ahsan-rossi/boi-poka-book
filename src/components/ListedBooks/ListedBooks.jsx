import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getStoredList } from "../../utility/AddToLocalStorage";
import Book from "../Book/Book";

const ListedBooks = () => {
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);

  const allBooks = useLoaderData();

  //const [readBooksList, setReadBooksList] = useState();
  // const [wishBooksList, setWishBooksList] = useState();

  useEffect(() => {
    const readList = getStoredList("read-list");
    const wishList = getStoredList("wish-list");

    const readListInt = readList.map((id) => parseInt(id));
    const wishListInt = wishList.map((id) => parseInt(id));

    const listedReadBooks = allBooks.filter((book) =>
      readListInt.includes(book.bookId)
    );
    const listedWishBooks = allBooks.filter((book) =>
      wishListInt.includes(book.bookId)
    );

    setReadList(listedReadBooks || []);
    setWishList(listedWishBooks || []);
  }, []);

  return (
    <div>
      <h3 className="my-8 text-4xl font-bold">Listed Books</h3>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-lift">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Read List"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Read List: {readList.length} books
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {readList.map((book) => (
              <Book book={book} key={book.bookId} />
            ))}
          </div>
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Wish List"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Wish List: {wishList.length} books
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishList.map((book) => (
              <Book book={book} key={book.bookId} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListedBooks;
