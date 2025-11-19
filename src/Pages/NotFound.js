import { useEffect } from "react"

const NotFound = () => {

    useEffect(() => {

        window.scroll(0, 0)
    }, [])
    
    return (
    <h1>
        NotFound page
    </h1>
    )

};

export default NotFound;