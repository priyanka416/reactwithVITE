'use client'

import { ChangeEvent, useEffect, useEffectEvent, useRef, useState } from "react";

type CounterProps = {
    count: number
}

export default function Counter(props: CounterProps) {
    const [count, setCount] = useState(props.count);
    const inputRef = useRef<HTMLInputElement>(null);
    let clickCount = useRef(0);

    useEffect(() => {
        console.log("Count updated: ", count);
    }, [count])

    const logHandler = useEffectEvent(() => {
        console.log("count: ", count);
    })

    useEffect(() => {
        const handler = setInterval(() => {
           // console.log("Interval count: ", count);
           logHandler();
        }, 5000)

        return () => {
            console.log("Component unmounted, clear the interval");
            clearInterval(handler);
        }
    }, [count])

    function inc() {
        console.log("incrementing counter");
          setCount(count + 1);
        // setCount((prevCount) => prevCount + 1);
        clickCount.current++;
        console.log(clickCount.current);
    }

    function updateValue(event: ChangeEvent<HTMLInputElement>) {
        setCount(event.target.valueAsNumber);
    }

    return (
        <div>
            <div>
                <h4>Count : {count}</h4>
                <button onClick={inc}>++</button>
                <button onClick={() => setCount(count - 1)}>--</button>
            </div>
            <br />
            <div>
                <input type="number" value={count} onChange={updateValue} />
            </div>
            <div>
                <input ref={inputRef} type="number" placeholder="Input a new count" />
                <button onClick={() => setCount(inputRef.current?.valueAsNumber || 0)}>Update Count</button>
            </div>
        </div>
    )
}