import { configureStore } from "@reduxjs/toolkit";
import { rootSliceApi } from "./Servises/rootSliceapi";
import UsehandlerRemove from "./Slice";

export const store =configureStore({
    reducer:{
         [rootSliceApi.reducerPath]: rootSliceApi.reducer,
         HandleRemove: UsehandlerRemove,

    },
    middleware: (getDefaultMiddleware) =>   
    getDefaultMiddleware().concat(rootSliceApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
