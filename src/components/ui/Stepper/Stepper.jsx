import React from 'react';
import PropTypes from 'prop-types';
import { Check } from 'lucide-react';
import { cn } from '../../../utils/cn';
import styles from './Stepper.module.css';

export const Stepper = ({ steps, currentStep }) => {
    return (
        <div className={styles.container}>
            {steps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;

                return (
                    <div key={index} className={styles.stepWrapper}>
                        <div className={cn(styles.stepItem, isCurrent && styles.active)}>
                            <div
                                className={cn(
                                    styles.circle,
                                    (isCompleted || isCurrent) && styles.activeCircle,
                                    isCompleted && styles.completedCircle
                                )}
                            >
                                {isCompleted ? <Check size={16} /> : index + 1}
                            </div>
                            <span
                                className={cn(
                                    styles.label,
                                    (isCompleted || isCurrent) && styles.activeLabel
                                )}
                            >
                                {step.label}
                            </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={cn(
                                    styles.line,
                                    index < currentStep && styles.completedLine
                                )}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
};

Stepper.propTypes = {
    steps: PropTypes.arrayOf(PropTypes.shape({
        label: PropTypes.string.isRequired,
    })).isRequired,
    currentStep: PropTypes.number.isRequired,
};
