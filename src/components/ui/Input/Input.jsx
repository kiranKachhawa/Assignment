import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { cn } from '../../../utils/cn';
import styles from './Input.module.css';

export const Input = forwardRef(({
    label,
    error,
    className,
    id,
    type = 'text',
    ...props
}, ref) => {
    const inputId = id || React.useId();

    return (
        <div className={styles.container}>
            {label && (
                <label htmlFor={inputId} className={styles.label}>
                    {label}
                </label>
            )}
            <input
                ref={ref}
                id={inputId}
                type={type}
                className={cn(
                    styles.input,
                    error && styles.hasError,
                    className
                )}
                {...props}
            />
            {error && (
                <span className={styles.errorMessage}>{error}</span>
            )}
        </div>
    );
});

Input.displayName = 'Input';

Input.propTypes = {
    label: PropTypes.string,
    error: PropTypes.string,
    className: PropTypes.string,
    id: PropTypes.string,
    type: PropTypes.string,
};
