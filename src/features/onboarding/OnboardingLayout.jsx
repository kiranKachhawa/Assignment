import React from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Stepper } from '../../components/ui/Stepper/Stepper';
import { Layout } from '../../components/Layout/Layout';
import { Step1BusinessDetails } from './Step1BusinessDetails';
import { Step2Facilities } from './Step2Facilities';
import { Step3Media } from './Step3Media';
import { Step4Verification } from './Step4Verification';
import { Card } from '../../components/ui/Card/Card';
import styles from './Onboarding.module.css';

const STEPS = [
    { label: 'Business Details' },
    { label: 'Facilities & Courses' },
    { label: 'Media Upload' },
    { label: 'Verification' },
];

export const OnboardingLayout = () => {
    const { currentStep } = useOnboardingStore();

    const renderStep = () => {
        switch (currentStep) {
            case 0: return <Step1BusinessDetails />;
            case 1: return <Step2Facilities />;
            case 2: return <Step3Media />;
            case 3: return <Step4Verification />;
            default: return null;
        }
    };

    return (
        <Layout>
            <div className={styles.wizardContainer}>
                <Stepper steps={STEPS} currentStep={currentStep} />

                <Card className={styles.stepContent}>
                    {renderStep()}
                </Card>
            </div>
        </Layout>
    );
};
