import axios from 'axios' ; 
import {useState, useEffect} from 'react' ; 

export default function FetchImages() { 
    const [images, setImages ] = useState([]) ; 
    const [error, setError] = useState(null) ; 
    const [loading, setLoading] = useState(true) ; 

    useEffect ( () => { 
        const controller = new AbortController() ; 
        const fetchImages  = async () => { 
            try { 
                const response = await axios.get(import.meta.env.VITE_FIREBASE_FUNCTION_URL, 
                { 
                    signal: controller.signal, 
                    params: { 
                        query : 'cat', 
                        per_page : 12, 
                        orientaiont
                    }


                }
            }
        }
    })


    return images ; 
}
