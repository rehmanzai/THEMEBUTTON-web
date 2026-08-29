import { useContext } from "react";
import { CardContext } from "../Context/CardContext";

function Card() {
    const { title, setTitle } = useContext(CardContext);

    return (
        // ✅ Style ko hamesha div tag ke andar is tarah likhein
        <div style={{
            width: "300px",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            textAlign: "center",
            margin: "20px auto"
        }}>
            <h2>{title}</h2>
            <p>Learn React Context API</p>
            <button onClick={() => setTitle("React JS Context API")}>
                Change Title
            </button>
        </div>
    );
}

export default Card;
