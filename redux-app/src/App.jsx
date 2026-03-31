import Counter from "./features/counter/Counter.jsx";
import { setValue } from "./features/counter/counterSlice.js";

function App(){
  return (
    <div>
      <h1>Redux Counter App</h1>
      <Counter />
    </div>
  )
}
export default App;