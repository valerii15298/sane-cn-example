import { Button } from "@sane-ts/shadcn-ui";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const onClick = () => setCount((c) => c + 1);
  return <Button onClick={onClick} children={count} />;
}
