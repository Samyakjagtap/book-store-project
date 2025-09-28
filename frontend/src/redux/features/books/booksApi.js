import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import getBaseURL from '../../../utils/baseURL';

const baseQuery = fetchBaseQuery({
  baseUrl: `${getBaseURL()}/api/books`,
  credentials: 'include',  
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('token');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`); 
    }
    return headers;
  },
});

const bookApi = createApi({
  reducerPath: 'booksApi',
  baseQuery,
  tagTypes: ['Books'],

  endpoints: (builder) => ({
    fetchAllBooks: builder.query({
        query: () => "/",
        providesTags: ["Books"]
    })
  }),
});

export const {useFetchAllBooksQuery} = bookApi;
export default bookApi;
