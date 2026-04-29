export default function Header() {
  return (
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-semibold">Welcome back, Arpita 👋</h1>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-2 rounded-lg"
        />
        <div className="w-10 h-10 bg-gray-300 object-contain rounded-full">
            <img className=" rounded-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwgu1A5zgPSvfE83nurkuzNEoXs9DMNr8Ww&s" alt="" />
        </div>
      </div>
    </div>
  );
}