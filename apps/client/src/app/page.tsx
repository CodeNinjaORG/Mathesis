import { sayHelloWorld } from "@mathesis/utils";

export default function Home() {
  const message = sayHelloWorld();

  return (
    <div>
      <h1>Welcome to Mathesis! and blah balh</h1>
      <p> {message} </p>
    </div>
  );
}
