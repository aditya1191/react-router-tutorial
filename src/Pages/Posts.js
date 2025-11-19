import { useLocation, useParams } from "react-router-dom"

const Posts = () => {

    const { id } = useParams();

    const query = new URLSearchParams(useLocation().search);

    return (
        <>
        <h1>
            Id is = {id}
        </h1>
        <h2>{query.get("first")}</h2>
        <h2>{query.get("last")}</h2>
        </>
    )
}

export default Posts