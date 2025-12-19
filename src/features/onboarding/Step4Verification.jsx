import React, { useState } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button/Button';
import { Card } from '../../components/ui/Card/Card';
import { CheckCircle, AlertCircle } from 'lucide-react';
import styles from './Steps.module.css';

export const Step4Verification = () => {
    const store = useOnboardingStore();
    const {
        businessDetails,
        facilities,
        courses,
        feeRange,
        media,
        setCurrentStep,
        resetForm
    } = store;

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successData, setSuccessData] = useState(null);

    const handleSubmit = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await api.verifyInstitution({
                businessDetails,
                facilities,
                courses,
                feeRange,
                media
            });
            setSuccessData(result);
            // In a real app, we might redirect or clear local storage here
            // resetForm(); // Don't reset immediately so user can see summary
        } catch (err) {
            setError(err.message || 'Verification failed');
        } finally {
            setIsLoading(false);
        }
    };

    if (successData) {
        return (
            <div className={styles.successContainer}>
                <div className={styles.successIcon}>
                    <CheckCircle size={64} color="#22c55e" />
                </div>
                <h2 className={styles.successTitle}>Application Submitted!</h2>
                <p className={styles.successMessage}>
                    Your institution has been successfully verified and onboarded.
                </p>
                <p className={styles.applicationId}>Application ID: {successData.applicationId}</p>
                <Button onClick={() => { resetForm(); window.location.reload(); }}>Start New</Button>
            </div>
        );
    }

    return (
        <div className={styles.formContainer}>
            <div className={styles.header}>
                <h2 className={styles.title}>Review & Verify</h2>
                <p className={styles.subtitle}>Please review all information before final submission.</p>
            </div>

            {error && (
                <div className={styles.errorBanner}>
                    <AlertCircle size={20} />
                    <span>{error}</span>
                </div>
            )}

            <div className={styles.summaryGrid}>
                <div className={styles.summarySection}>
                    <h3 className={styles.summaryTitle}>Business Details</h3>
                    <dl className={styles.dl}>
                        <div><dt>Name:</dt> <dd>{businessDetails.institutionName}</dd></div>
                        <div><dt>Category:</dt> <dd>{businessDetails.category}</dd></div>
                        <div><dt>Email:</dt> <dd>{businessDetails.email}</dd></div>
                        <div><dt>Phone:</dt> <dd>{businessDetails.phone}</dd></div>
                        <div><dt>Address:</dt> <dd>{businessDetails.address}, {businessDetails.city}, {businessDetails.state} - {businessDetails.pincode}</dd></div>
                        {businessDetails.gst && <div><dt>GST:</dt> <dd>{businessDetails.gst}</dd></div>}
                        {businessDetails.udise && <div><dt>UDISE:</dt> <dd>{businessDetails.udise}</dd></div>}
                    </dl>
                    <Button variant="ghost" size="sm" onClick={() => setCurrentStep(0)}>Edit</Button>
                </div>

                <div className={styles.summarySection}>
                    <h3 className={styles.summaryTitle}>Facilities & Courses</h3>
                    <div className={styles.mb}>
                        <strong>Facilities:</strong> {facilities.join(', ') || 'None'}
                    </div>
                    <div className={styles.mb}>
                        <strong>Courses:</strong> {courses.join(', ') || 'None'}
                    </div>
                    <div className={styles.mb}>
                        <strong>Fee Range:</strong> ₹{feeRange[0].toLocaleString()} - ₹{feeRange[1].toLocaleString()}
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>Edit</Button>
                </div>

                <div className={styles.summarySection}>
                    <h3 className={styles.summaryTitle}>Media</h3>
                    <div className={styles.mb}>
                        <strong>Photos:</strong> {media.photos.length} uploaded
                    </div>
                    <div className={styles.mb}>
                        <strong>Video Tour:</strong> {media.video ? 'Uploaded' : 'None'}
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>Edit</Button>
                </div>
            </div>

            <div className={styles.actions}>
                <Button onClick={() => setCurrentStep(2)} variant="outline" disabled={isLoading}>Back</Button>
                <Button onClick={handleSubmit} isLoading={isLoading}>Verify & Submit</Button>
            </div>
        </div>
    );
};
