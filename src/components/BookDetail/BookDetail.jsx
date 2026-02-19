import { useLoaderData, useParams } from "react-router-dom";
import { addToReadList } from "../../utility/AddToLocalStorage";

const BookDetail = () => {
  const { bookId } = useParams();
  const data = useLoaderData();

  const id = parseInt(bookId);

  const {
    bookId: currentBookId,
    image,
    bookName,
    review,
    author,
    tags,
    category,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = data.find((book) => book.bookId === id);

  const handleMarkAsRead = (id, type) => {
    addToReadList(id, type);
  }

  return (
    <div className="m-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <img
          className="w-120 border-0 rounded-3xl"
          src={image}
          alt="Book Cover"
        />
      </div>

      <div className="flex-col gap-6 flex">
        <div>
            <h2 className="text-4xl font-bold mb-3"> {bookName}</h2>
            <p>By: {author}</p>
        </div>
       
        <div>
          <div className="border-t-1 mb-2 border-gray-300"></div>
          <h2 className="text-2xl mb-2">{category}</h2>
          <div className="border-t-1 border-gray-300"></div>
        </div>

        <p>
          <span className="font-bold">Review:</span> {review}
        </p>

        <div>
          <span className="font-bold">Tags:</span>{" "}
          {tags.map((tag, index) => (
            <button
              key={index}
              className="btn btn-xs bg-green-200 text-green-900 font-bold m-3 border-0 rounded-lg"
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="border-t-1 border-gray-300"></div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p>Number of Pages:</p>
            <p>Publisher:</p>
            <p>Year of Publishing:</p>
            <p>Rating:</p>
          </div>
          <div>
            <p>{totalPages}</p>
            <p>{publisher}</p>
            <p>{yearOfPublishing}</p>
            <p>{rating} / 5</p>
          </div>
        </div>
        <div>
          <button className="btn btn-outline mr-4" onClick={()=> handleMarkAsRead(currentBookId, 'read-list')}>Mark As Read</button>
          <button className="btn btn-active btn-accent" onClick={()=> handleMarkAsRead(currentBookId, 'wish-list')}>WishList</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
