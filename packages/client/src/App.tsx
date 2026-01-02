
import React, { useEffect, useState } from "react";
import './index.css';
import { Button } from "./components/ui/button";


function App() {
    const [message, setMessage] = useState('')

    useEffect(() => {
        fetch('/api/hello')
            .then(res => res.json())
            .then(data => setMessage(data.message))
    }, [])

    return (
        <div className="p-4">
            <div className="font-bold">Message from server: {message}</div>
            <Button>Click me</Button>
        </div>
    )
}

export default App;