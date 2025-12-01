import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./baseQuery";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: axiosBaseQuery({ baseUrl: "" }),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params = {}) => ({ url: "products", method: "get", params }),
      transformResponse: (response) => {
        return response.data;
      },
      providesTags: (result) => {
        const list = Array.isArray(result?.items) ? result.items : [];
        return [
          ...list.map((item) => ({ type: "Products", id: item.id })),
          { type: "Products", id: "LIST" },
        ];
      },
    }),
    getProduct: builder.query({
      query: (id) => ({ url: `products/${id}`, method: "get" }),
      transformResponse: (response) => response.data,
      providesTags: (result, error, id) => [{ type: "Products", id }],
    }),
    createProduct: builder.mutation({
      query: (body) => ({ url: "products", method: "post", data: body }),
      transformResponse: (response) => response.data,
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `products/${id}`,
        method: "put",
        data: patch,
      }),
      transformResponse: (response) => response.data,
      invalidatesTags: (result, error, { id }) => [
        { type: "Products", id },
        { type: "Products", id: "LIST" },
      ],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `products/${id}`, method: "delete" }),
      transformResponse: (response) => response.data,
      invalidatesTags: (result, error, id) => [
        { type: "Products", id },
        { type: "Products", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;