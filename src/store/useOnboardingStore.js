import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const INITIAL_STATE = {
    currentStep: 0,
    businessDetails: {
        institutionName: '',
        category: '',
        address: '',
        pincode: '',
        city: '',
        state: '',
        gst: '',
        udise: '',
        phone: '',
        email: '',
    },
    facilities: [],
    courses: [],
    feeRange: [10000, 50000],
    media: {
        photos: [],
        video: null,
    },
};

export const useOnboardingStore = create(
    persist(
        (set) => ({
            ...INITIAL_STATE,

            setCurrentStep: (step) => set({ currentStep: step }),

            updateBusinessDetails: (details) =>
                set((state) => ({
                    businessDetails: { ...state.businessDetails, ...details }
                })),

            setFacilities: (facilities) => set({ facilities }),

            setCourses: (courses) => set({ courses }),

            setFeeRange: (range) => set({ feeRange: range }),

            updateMedia: (media) => set((state) => ({
                media: { ...state.media, ...media }
            })),

            resetForm: () => set(INITIAL_STATE),
        }),
        {
            name: 'onboarding-storage', // name of the item in the storage (must be unique)
            partialize: (state) => ({
                currentStep: state.currentStep,
                businessDetails: state.businessDetails,
                facilities: state.facilities,
                courses: state.courses,
                feeRange: state.feeRange,
                // Don't persist media blobs/files as they don't serialize well in localStorage
                // In real app, we would persist uploaded URLs
            }),
        }
    )
);
