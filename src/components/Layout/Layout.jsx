import React from 'react';
import PropTypes from 'prop-types';
import { Moon, Sun } from 'lucide-react';
import { Button } from '../ui/Button/Button';
import styles from './Layout.module.css';

export const Layout = ({ children }) => {
    const [isDark, setIsDark] = React.useState(false);

    React.useEffect(() => {
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    }, [isDark]);

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.container} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 className={styles.title}>Institution Onboarding</h1>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsDark(!isDark)}
                        aria-label="Toggle Theme"
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </Button>
                </div>
            </header>
            <main className={styles.main}>
                <div className={styles.container}>
                    {children}
                </div>
            </main>
        </div>
    );
};

Layout.propTypes = {
    children: PropTypes.node.isRequired,
};
