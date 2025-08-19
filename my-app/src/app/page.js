"use client";

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../features/counter/counterSlice";

export default function Home() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="text-center mt-50 border-amber-800">
      <h1>Redux Counter Example 🚀</h1>
      <h2>{count}</h2>
      <button className="bg-gray-500 text-white px-4 py-2 rounded-full m-2 cursor-pointer" onClick={() => dispatch(increment())}>➕ Increment</button>
      <button className="bg-gray-500 text-white px-4 py-2 rounded-full m-2 cursor-pointer" onClick={() => dispatch(decrement())}>➖ Decrement</button>
      <button className="bg-gray-500 text-white px-4 py-2 rounded-full m-2 cursor-pointer" onClick={() => dispatch(reset())}>🔄 Reset</button>
    </div>
  );
}
