import { create } from 'zustand'

const useModal = create((set) => ({
    //INITIAL STATES
    selectedItem: null,
    selectedViolations: false,
    //SETTING STATE
    openModal: (item) => set({
        selectedItem: item
    }),
    closeModal: () => set({
        selectedItem: null
    }),
    openViolations: () => set({
        selectedViolations: true
    }),
    closeViolations: () => set({
        selectedViolations: false
    })
}))

export default useModal