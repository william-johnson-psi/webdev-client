"use client"; 

import { useState } from "react";

export default function QueryParameters() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");
    
    return (
    <a id="wd-query-parameter-add" href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
    Add {a} + {b}
    </a>
    )
}
