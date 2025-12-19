import React, { useState } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../../components/ui/Button/Button';
import { Input } from '../../components/ui/Input/Input';
import { Plus, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import styles from './Steps.module.css';

const FACILITIES_OPTIONS = [
    'Library', 'Computer Lab', 'Science Lab', 'Sports Ground',
    'Cafeteria', 'Wi-Fi', 'Hostel', 'Transport', 'Medical Room'
];

export const Step2Facilities = () => {
    const {
        facilities, setFacilities,
        courses, setCourses,
        feeRange, setFeeRange,
        setCurrentStep
    } = useOnboardingStore();

    const [newCourse, setNewCourse] = useState('');

    const toggleFacility = (facility) => {
        if (facilities.includes(facility)) {
            setFacilities(facilities.filter(f => f !== facility));
        } else {
            setFacilities([...facilities, facility]);
        }
    };

    const addCourse = () => {
        if (newCourse.trim()) {
            setCourses([...courses, newCourse.trim()]);
            setNewCourse('');
        }
    };

    const removeCourse = (index) => {
        setCourses(courses.filter((_, i) => i !== index));
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (courses.length === 0) {
            alert('Please add at least one course.');
            return;
        }
        setCurrentStep(2);
    };

    return (
        <form onSubmit={handleNext} className={styles.formContainer}>
            <div className={styles.header}>
                <h2 className={styles.title}>Facilities & Courses</h2>
                <p className={styles.subtitle}>Select available facilities and add courses.</p>
            </div>

            <div className={styles.section}>
                <h3 className={styles.label}>Facilities</h3>
                <div className={styles.chipContainer}>
                    {FACILITIES_OPTIONS.map((facility) => (
                        <button
                            key={facility}
                            type="button"
                            className={cn(
                                styles.chip,
                                facilities.includes(facility) && styles.activeChip
                            )}
                            onClick={() => toggleFacility(facility)}
                        >
                            {facility}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.label}>Courses Offered</h3>
                <div className={styles.courseInputGroup}>
                    <Input
                        value={newCourse}
                        onChange={(e) => setNewCourse(e.target.value)}
                        placeholder="Add a course (e.g. Science, Commerce)"
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCourse())}
                    />
                    <Button type="button" onClick={addCourse} variant="secondary">
                        <Plus size={20} />
                    </Button>
                </div>

                {courses.length > 0 && (
                    <ul className={styles.courseList}>
                        {courses.map((course, index) => (
                            <li key={index} className={styles.courseItem}>
                                <span>{course}</span>
                                <button
                                    type="button"
                                    onClick={() => removeCourse(index)}
                                    className={styles.removeCourseBtn}
                                >
                                    <X size={16} />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className={styles.section}>
                <h3 className={styles.label}>Fee Range (Annual)</h3>
                <div className={styles.rangeWrapper}>
                    <div className={styles.rangeInputs}>
                        <div className={styles.rangeField}>
                            <label>Min: ₹{feeRange[0].toLocaleString()}</label>
                            <input
                                type="range"
                                min="0"
                                max="500000"
                                step="5000"
                                value={feeRange[0]}
                                onChange={(e) => setFeeRange([parseInt(e.target.value), feeRange[1]])}
                            />
                        </div>
                        <div className={styles.rangeField}>
                            <label>Max: ₹{feeRange[1].toLocaleString()}</label>
                            <input
                                type="range"
                                min="0"
                                max="500000"
                                step="5000"
                                value={feeRange[1]}
                                onChange={(e) => setFeeRange([feeRange[0], parseInt(e.target.value)])}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.actions}>
                <Button type="button" onClick={() => setCurrentStep(0)} variant="outline">Back</Button>
                <Button type="submit">Next Step</Button>
            </div>
        </form>
    );
};
