import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedProduct: null,
  isModalOpen: false,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    openModal(state, action) {
      state.isModalOpen = true;
      state.selectedProduct = action.payload || null;
    },
    closeModal(state) {
      state.isModalOpen = false;
      state.selectedProduct = null;
    },
    setSelectedProduct(state, action) {
      state.selectedProduct = action.payload;
    },
  },
});

export const { openModal, closeModal, setSelectedProduct } =
  productSlice.actions;
export default productSlice.reducer;
