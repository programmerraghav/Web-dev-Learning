import "./card.css"
const Card = (data) => {
    return (
        <div className="container">
            <div className="title">{data.data.title}</div>
            <div className="desc">{data.data.body}</div>
        </div>
    );
}

export default Card
