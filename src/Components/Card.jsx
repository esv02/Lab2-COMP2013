export function RatingColour(props) {
  const rating = parseFloat(props.rating);
  if (rating >= 4.0) {
    return <p style={{color: "green"}}>{props.rating} ★</p>;
  } else {
    return <p style={{color: "red"}}>{props.rating} ★</p>;
  }
}

export default function Card(props) {
  console.log(props);
  return (
    <div className="Card-Component">
      <img src={props.image} alt="" width="180px"/> 
      <h2>{props.country}</h2>
      <h3>{props.resort}</h3>
      <RatingColour rating={props.rating} />
      <p>${props.price}/night</p>
    </div>
  )
}