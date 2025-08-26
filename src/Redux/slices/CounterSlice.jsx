import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    value: 0,
}

// Here we created the CounterSlice app by the help of createSlice in which we passes its name, its initialstate and its reducers in which
// we describes its functionality.

 const counterSlice = createSlice( {
    name : "counter",
    initialState,
    reducers: {

        increment : (state) => {
            state.value += 1;
        },

        decrement : (state) => {
            state.value -= 1;
        }
    }

} );

// After defining a functionalty in reducers we should have to export it and then we also export reducer.

export const {increment, decrement} = counterSlice.actions;   // Its a syntax that we should have to follow.

export default counterSlice.reducer;