import BookItem from "./componentes/BookItem/BookItem";
import Books from "./Data/Books";

function App() {


  return (
    <>
      <h2>Book Champion App</h2>
      <p>Quiero leer libros!</p>
      {
        Books.map((book)=>(
          <BookItem
          key={book.id}
          bookTitle={book.title}
          bookAuthor={book.author}
          bookRating={book.rating}
          bookPages={book.pageCount}
          imageUrl={book.imageUrl}
          available={book.available}
          />
        ))
      }

    </>
  );
}

export default App;
