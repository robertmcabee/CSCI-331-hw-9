import Counter from "../components/Counter";

export default function counters() {
  return (
    <div className="m-10">
      <h1 className="text-3xl font-bold text-slate-600 my-4">Counters</h1>
      <a className="text-blue-500 hover:text-blue-700" href="/">
        Back to Home
      </a>
      <div className="w-32 my-8 flex flex-col gap-8">
        <Counter amount={1} cap={10} color="#2563eb" />
        <Counter amount={2} cap={10} color="#f59e0b" />
      </div>
    </div>
  );
}
