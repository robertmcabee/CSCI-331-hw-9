export default function About() {
  return (
    <div className="m-10">
      <h1 className="text-3xl font-bold text-slate-600 my-4">About</h1>
      <a className="text-blue-500 hover:text-blue-700" href="/">
        Back to Home
      </a>
      <div className="my-8">
        <p className="text-md text-slate-600">
          The repo for this project can be found{" "}
          <a
            className="text-blue-500 hover:text-blue-700"
            href="https://github.com/robertmcabee/CSCI-331-hw-9"
          >
            here
          </a>
          .
        </p>
        <p className="text-md text-slate-600"></p>
      </div>
    </div>
  );
}
