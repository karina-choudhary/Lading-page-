import { configureStore, createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpen: false // आपका पॉप-अप शुरुआत में बंद रहेगा
};

const modalSlice = createSlice({
    name: "modal",
    initialState,
    reducers: {
        // 1. ओपन करने वाला फंक्शन
        openModal: (state) => {
            state.isOpen = true;
            console.log("🔥 Redux Toolkit: openModal Action चला और Modal Open हुआ!");
        },
        // 2. क्लोज करने वाला फंक्शन (इसकी स्पेलिंग चेक करें)
        closeModal: (state) => {
            state.isOpen = false;
            console.log("❄️ Redux Toolkit: closeModal Action চালা और Modal Close हुआ!");
        }
    }
});

// एरर यहाँ से आ रहा है: सुनिश्चित करें कि आपने दोनों नाम यहाँ लिखे हैं
export const { openModal, closeModal } = modalSlice.actions;

export const store = configureStore({
    reducer: {
        modal: modalSlice.reducer,
    }
});
