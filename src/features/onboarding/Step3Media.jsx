import React, { useState } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button/Button';
import { FileUploader } from '../../components/ui/FileUploader/FileUploader';
import styles from './Steps.module.css';

export const Step3Media = () => {
    const { media, updateMedia, setCurrentStep } = useOnboardingStore();
    const [activeUploads, setActiveUploads] = useState({});

    const handlePhotoUpload = async (files) => {
        // Simulate upload for each file
        const newPhotos = [...media.photos];

        for (const file of files) {
            try {
                // Add placeholder
                newPhotos.push({ name: file.name, size: file.size, type: file.type, url: '' });
                updateMedia({ photos: newPhotos });

                // Simulate upload
                await api.uploadFile(file, (progress) => {
                    setActiveUploads(prev => ({ ...prev, [file.name]: progress }));
                });

                setActiveUploads(prev => {
                    const newState = { ...prev };
                    delete newState[file.name];
                    return newState;
                });

            } catch (error) {
                console.error('Upload failed', error);
            }
        }
    };

    const handleVideoUpload = async (files) => {
        if (files.length === 0) return;
        const file = files[0];

        try {
            await api.uploadFile(file, (progress) => {
                setActiveUploads(prev => ({ ...prev, [file.name]: progress }));
            });

            updateMedia({
                video: { name: file.name, size: file.size, type: file.type, url: 'mock_video_url' }
            });

            setActiveUploads(prev => {
                const newState = { ...prev };
                delete newState[file.name];
                return newState;
            });

        } catch (error) {
            console.error('Upload failed', error);
        }
    };

    const removePhoto = (index) => {
        const newPhotos = media.photos.filter((_, i) => i !== index);
        updateMedia({ photos: newPhotos });
    };

    const removeVideo = () => {
        updateMedia({ video: null });
    };

    const handleNext = () => {
        setCurrentStep(3);
    };

    return (
        <div className={styles.formContainer}>
            <div className={styles.header}>
                <h2 className={styles.title}>Media Upload</h2>
                <p className={styles.subtitle}>Upload institution photos and a video tour.</p>
            </div>

            <div className={styles.section}>
                <FileUploader
                    label="Institution Photos (Max 5)"
                    accept="image/*"
                    multiple
                    files={media.photos}
                    onUpload={handlePhotoUpload}
                    onRemove={removePhoto}
                    maxSize={2 * 1024 * 1024} // 2MB
                />
            </div>

            <div className={styles.section}>
                <FileUploader
                    label="Video Tour (Max 1)"
                    accept="video/*"
                    multiple={false}
                    files={media.video ? [media.video] : []}
                    onUpload={handleVideoUpload}
                    onRemove={removeVideo}
                    maxSize={10 * 1024 * 1024} // 10MB
                />
            </div>

            {Object.keys(activeUploads).length > 0 && (
                <div className={styles.section}>
                    <p className={styles.label}>Uploading...</p>
                    {Object.entries(activeUploads).map(([name, progress]) => (
                        <div key={name} style={{ width: '100%', height: '4px', backgroundColor: '#e5e7eb', borderRadius: '2px' }}>
                            <div style={{ width: `${progress}%`, height: '100%', backgroundColor: '#4f46e5', borderRadius: '2px', transition: 'width 0.3s' }} />
                        </div>
                    ))}
                </div>
            )}

            <div className={styles.actions}>
                <Button onClick={() => setCurrentStep(1)} variant="outline">Back</Button>
                <Button onClick={handleNext}>Next Step</Button>
            </div>
        </div>
    );
};
