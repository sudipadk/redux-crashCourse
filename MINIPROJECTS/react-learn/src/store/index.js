// import redux related functions

import {createStore} from 'redux';

const reducerFunction = (state={counter :10 } , action) =>{

    if(action.type==='increment'){
        return {counter:state.counter+1};
    }
    if(action.type==='decrement'){
        return {counter:state.counter-1};
    }
    return state;
};
const store = createStore(reducerFunction);
export default store;