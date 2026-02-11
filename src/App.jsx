import { useDispatch,useSelector} from "react-redux"
import { increment, decrement } from "./slices/counterSlice"

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counte.value);
  return (
    <>
    <div style={{display:"flex",padding:"20px",gap:"10px"}}>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <h3>{count}</h3>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
    </div>
    </>
  )
}

export default App