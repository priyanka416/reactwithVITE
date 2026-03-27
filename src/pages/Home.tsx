import Counter from "../components/Counter";
import Hello from "../components/Hello"

export default function Home() {
  return (
    <div>
      <h2>React Next.js Application</h2>
      <Hello color="blue" />
      <Hello message="hello next.js" color="pink" />
      <Counter count={5} />
      <Counter count={12} />
    </div>
  );
}
