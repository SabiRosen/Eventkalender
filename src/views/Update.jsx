import { useParams } from "react-router-dom";

export default function Update(){
    const { id } = useParams();

    return(
            <form>
                <h2>Update new event</h2>
                <div>
                    <label for="title">Title</label>
                    <input type="text" placeholder=""/>
                </div>
                <div>
                    <label for="date">Date</label>
                    <input type="date" />
                </div>
                <div>
                    <label for="description">Description</label>
                    <input type="text"/>
                </div>
                    <button type="submit">Update</button>
            </form>
    );
};