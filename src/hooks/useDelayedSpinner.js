import { useEffect, useState } from "react";

export default function useDelayedSpinner(isFetching, delay = 500) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        let timer;
        if (isFetching) {
         setShow(true)
        } else {
          timer = setTimeout(() => setShow(false), delay);
        }
        return () => clearTimeout(timer);
    }, [isFetching, delay]);

    return show;
}