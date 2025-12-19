const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
    validatePincode: async (pincode) => {
        await delay(800);
        // Mock validation logic
        if (pincode === '123456') {
            return { city: 'Mumbai', state: 'Maharashtra', district: 'Mumbai Suburban' };
        }
        if (pincode.length !== 6) throw new Error('Invalid pincode length');

        // Deterministic mock based on last digit
        const lastDigit = pincode[5];
        if (lastDigit === '0') throw new Error('Invalid Pincode provided.');

        return {
            city: 'Sample City',
            state: 'Sample State',
            district: 'Sample District'
        };
    },

    validateGst: async (gst) => {
        await delay(1000);
        if (!gst) throw new Error('GST is required');
        if (gst.length !== 15) throw new Error('GST must be 15 characters');
        return { valid: true, legalName: 'Sample Institution Pvt Ltd' };
    },

    validateUdise: async (udise) => {
        await delay(1000);
        if (udise.length !== 11) throw new Error('UDISE must be 11 digits');
        return { valid: true };
    },

    uploadFile: async (file, onProgress) => {
        return new Promise((resolve) => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += 20;
                if (onProgress) onProgress(progress);

                if (progress >= 100) {
                    clearInterval(interval);
                    resolve({
                        url: URL.createObjectURL(file), // Mock URL
                        name: file.name,
                        size: file.size,
                        type: file.type
                    });
                }
            }, 300);
        });
    },

    verifyInstitution: async (data) => {
        await delay(2000);
        // Simulate randomness
        if (data.name === 'Error School') {
            throw new Error('Verification failed: Duplicate institution detected.');
        }
        return { success: true, applicationId: 'APP-' + Math.floor(Math.random() * 10000) };
    }
};
