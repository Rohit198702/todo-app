import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset, setValue } from "./counterSlice";



function Counter(){
    const count=useSelector(state => state.counter.value);
    const dispatch=useDispatch();
    
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={()=>dispatch(increment())}>+</button>
            <button onClick={()=>dispatch(decrement())}>-</button>
            <button onClick={()=> dispatch(reset())}></button>

            <br /> <br />
            <input type="number" placeholder="Set Value" 
            onChange={(e)=>dispatch(setValue(Number(e.target.value)))}
            />
        </div>
    );
}
export default Counter;