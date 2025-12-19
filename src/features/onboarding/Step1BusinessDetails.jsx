import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { api } from '../../services/api';
import { Input } from '../../components/ui/Input/Input';
import { Button } from '../../components/ui/Button/Button';
import styles from './Steps.module.css';

const schema = z.object({
    institutionName: z.string().min(3, 'Institution name must be at least 3 characters'),
    category: z.string().min(1, 'Category is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().regex(/^[0-9]{10}$/, 'Phone must be 10 digits'),
    pincode: z.string().regex(/^[0-9]{6}$/, 'Pincode must be 6 digits'),
    address: z.string().min(10, 'Address must be at least 10 characters'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    gst: z.string().optional(),
    udise: z.string().optional(),
});

export const Step1BusinessDetails = () => {
    const { businessDetails, updateBusinessDetails, setCurrentStep } = useOnboardingStore();
    const [isValidatingPincode, setIsValidatingPincode] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: businessDetails,
        mode: 'onBlur', // Validate on blur
    });

    const handlePincodeBlur = async (e) => {
        const pincode = e.target.value;
        if (pincode.length === 6) {
            setIsValidatingPincode(true);
            try {
                const data = await api.validatePincode(pincode);
                setValue('city', data.city);
                setValue('state', data.state);
                // Clear errors for city/state if they were set
            } catch (err) {
                // In a real app we'd set an error on the pincode field
                console.error(err);
            } finally {
                setIsValidatingPincode(false);
            }
        }
    };

    const onSubmit = (data) => {
        updateBusinessDetails(data);
        setCurrentStep(1);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.formContainer}>
            <div className={styles.header}>
                <h2 className={styles.title}>Business Details</h2>
                <p className={styles.subtitle}>Provide basic information about your institution.</p>
            </div>

            <div className={styles.grid}>
                <Input
                    label="Institution Name"
                    placeholder="e.g. Greenwood High"
                    error={errors.institutionName?.message}
                    {...register('institutionName')}
                />

                <div className={styles.selectWrapper}>
                    <label className={styles.label}>Category</label>
                    <select
                        className={styles.select}
                        {...register('category')}
                    >
                        <option value="">Select Category</option>
                        <option value="School">School</option>
                        <option value="College">College</option>
                        <option value="Coaching">Coaching Class</option>
                    </select>
                    {errors.category && <span className={styles.error}>{errors.category.message}</span>}
                </div>

                <Input
                    label="Email Address"
                    placeholder="contact@school.com"
                    type="email"
                    error={errors.email?.message}
                    {...register('email')}
                />

                <Input
                    label="Phone Number"
                    placeholder="9876543210"
                    error={errors.phone?.message}
                    {...register('phone')}
                />

                <div className={styles.pincodeWrapper}>
                    <Input
                        label="Pincode"
                        placeholder="400001"
                        error={errors.pincode?.message}
                        {...register('pincode')}
                        onBlur={(e) => {
                            register('pincode').onBlur(e);
                            handlePincodeBlur(e);
                        }}
                    />
                    {isValidatingPincode && <span className={styles.loader}>Checking...</span>}
                </div>

                <Input
                    label="City"
                    readOnly
                    placeholder="Auto-detected"
                    error={errors.city?.message}
                    {...register('city')}
                    className={styles.readOnly}
                />

                <Input
                    label="State"
                    readOnly
                    placeholder="Auto-detected"
                    error={errors.state?.message}
                    {...register('state')}
                    className={styles.readOnly}
                />

                <Input
                    label="Address"
                    placeholder="Full street address"
                    error={errors.address?.message}
                    className={styles.fullWidth}
                    {...register('address')}
                />

                <Input
                    label="GST (Optional)"
                    placeholder="22AAAAA0000A1Z5"
                    error={errors.gst?.message}
                    {...register('gst')}
                />

                <Input
                    label="UDISE (Optional)"
                    placeholder="12345678901"
                    error={errors.udise?.message}
                    {...register('udise')}
                />
            </div>

            <div className={styles.actions}>
                <Button disabled>Back</Button>
                <Button type="submit">Next Step</Button>
            </div>
        </form>
    );
};
