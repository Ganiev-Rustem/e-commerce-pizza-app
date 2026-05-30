import { configureStore } from '@reduxjs/toolkit';
import { JWT_PRESISTANT_STATE, userSlice } from './user.slice';
import { saveState } from './storage';
import { CART_PRESISTANT_STATE, cartSlice } from './cart.slice';


export const store = configureStore({
	reducer:{
		user: userSlice.reducer,
		cart: cartSlice.reducer
	}
});

store.subscribe(() => {
	saveState({jwt: store.getState().user.jwt}, JWT_PRESISTANT_STATE);
	saveState(store.getState().cart, CART_PRESISTANT_STATE);
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch