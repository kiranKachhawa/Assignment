import React, { useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import { Upload, X, FileText, Image as ImageIcon, Film } from 'lucide-react';
import { cn } from '../../../utils/cn';
import styles from './FileUploader.module.css';

export const FileUploader = ({
    accept,
    multiple = false,
    onUpload,
    onRemove,
    files = [],
    label,
    maxSize = 5 * 1024 * 1024 // 5MB default
}) => {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const validateFile = (file) => {
        if (file.size > maxSize) {
            alert(`File ${file.name} is too large. Max size is ${maxSize / 1024 / 1024}MB.`);
            return false;
        }
        return true;
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(false);

        const droppedFiles = Array.from(e.dataTransfer.files);
        const validFiles = droppedFiles.filter(validateFile);

        if (validFiles.length > 0) {
            onUpload(validFiles);
        }
    }, [onUpload, maxSize]);

    const handleChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        const validFiles = selectedFiles.filter(validateFile);

        if (validFiles.length > 0) {
            onUpload(validFiles);
        }
        e.target.value = ''; // Reset input
    };

    const getIcon = (type) => {
        if (type.startsWith('image/')) return <ImageIcon size={24} />;
        if (type.startsWith('video/')) return <Film size={24} />;
        return <FileText size={24} />;
    };

    return (
        <div className={styles.container}>
            {label && <label className={styles.label}>{label}</label>}

            <div
                className={cn(styles.dropzone, isDragOver && styles.dragOver)}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    className={styles.hiddenInput}
                    accept={accept}
                    multiple={multiple}
                    onChange={handleChange}
                    id={`file-upload-${label}`}
                />
                <label htmlFor={`file-upload-${label}`} className={styles.dropLabel}>
                    <div className={styles.iconWrapper}>
                        <Upload size={32} className={styles.uploadIcon} />
                    </div>
                    <div className={styles.textWrapper}>
                        <span className={styles.primaryText}>Click to upload</span>
                        <span className={styles.secondaryText}>or drag and drop</span>
                    </div>
                    <span className={styles.metaText}>
                        {accept ? accept.replace(/,/g, ', ') : 'All files'} (Max {maxSize / 1024 / 1024}MB)
                    </span>
                </label>
            </div>

            {files.length > 0 && (
                <ul className={styles.fileList}>
                    {files.map((file, index) => (
                        <li key={`${file.name}-${index}`} className={styles.fileItem}>
                            <div className={styles.fileInfo}>
                                {getIcon(file.type)}
                                <div className={styles.fileDetails}>
                                    <span className={styles.fileName}>{file.name}</span>
                                    <span className={styles.fileSize}>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => onRemove(index)}
                                className={styles.removeButton}
                                aria-label="Remove file"
                            >
                                <X size={16} />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

FileUploader.propTypes = {
    accept: PropTypes.string,
    multiple: PropTypes.bool,
    onUpload: PropTypes.func.isRequired,
    onRemove: PropTypes.func.isRequired,
    files: PropTypes.arrayOf(PropTypes.object),
    label: PropTypes.string,
    maxSize: PropTypes.number,
};
