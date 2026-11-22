import * as client from "./client";
const [hello, setHello] = useState<{ message?: string }>({});
useEffect(() => {
  client.fetchHello().then(setHello);
}, []);