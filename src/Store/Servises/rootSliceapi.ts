import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const rootSliceApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com' }),
  endpoints: () => ({}),
  tagTypes: ['Post'],
})

