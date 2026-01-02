
import React, { useEffect, useState } from "react";
import './index.css';


function App() {
    const [message, setMessage] = useState('')

    useEffect(() => {
        fetch('/api/hello')
            .then(res => res.json())
            .then(data => setMessage(data.message))
    }, [])

    return <div className="font-bold p-4">Message from server: {message}</div>;
}

export default App;