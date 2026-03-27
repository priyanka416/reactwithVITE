import {createStore} from 'redux';
import { authReducer } from './authReducer';
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { gadgetsReducer } from './gadgetsReducers';




const reducer = combineReducers({
    auth: authReducer,
    gadgets: gadgetsReducer
})

export const store = configureStore({reducer, devTools: true})

// export const store = createStore(reducer,
//    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
// )

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;