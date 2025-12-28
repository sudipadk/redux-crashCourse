import {useSelector,useDispatch} from 'react-redux'
function App() {
  const counter = useSelector((state)=>state.counter)
  const dispatch = useDispatch();

  const increment=()=>{
    //dispatch an increment action
    dispatch({type:'increment'})
  }
  const decrement=()=>{
    //dispatch a decrement action
    dispatch({type:'decrement'})
  }
  return (
    <>
      <h1>Counter Application</h1>
      <button onClick={increment}>+</button>
      <h2>{counter}</h2>
      <button onClick={decrement}>-</button>
    </>
  )
}

export default App