import { submitAction } from "@/actions/form";

export default function Home() {
  return (
    <div>
      <form action={submitAction} className="w-1/3 mx-auto my-12 flex flex-col gap-1">
        <div className="flex gap-5">
          <label htmlFor="name">Name</label>
          <input type="text" name="name" id="name" className="text-black bg-white w-44.5" />
        </div>
        <div className="flex gap-1">
          <label htmlFor="add">Address</label>
          <input type="text" name="add" id="add" className="text-black bg-white w-44.5" />
        </div>
        <div>
          <button type="submit" className="bg-green-900 min-w-12/12">Submit</button>
        </div>
      </form>
    </div>
  );
}
