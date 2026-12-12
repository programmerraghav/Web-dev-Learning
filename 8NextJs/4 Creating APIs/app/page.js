"use client"

export default function Home() {
  let data = {
    name: "Raghav",
    role: "Programer"
  }
  const handleClick = async () => {
    let a = await fetch( "/api/add", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
    })
    let res = await a.json()
    console.log(res)
  }
  return (
    <>
      <div>
        <h1 className="text-xl font-bold">Next.js Api route demo</h1>
        <button onClick={handleClick}>Click Me</button>
      </div>
    </>
  );
}
