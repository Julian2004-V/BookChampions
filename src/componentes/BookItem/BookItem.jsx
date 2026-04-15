const BookItem = ({bookTitle, bookAuthor, bookRating, bookPages, imageUrl, available}) => {

    return (
    <div>
      <h2>{bookTitle}</h2>
      <h2>{bookAuthor}</h2>
      <div>{bookRating}</div>
      <p>{bookPages}</p>
      <img src={imageUrl}/>
      <p>{available}</p>
    </div>
  )
}

export default BookItem;