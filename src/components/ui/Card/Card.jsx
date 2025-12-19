import React from 'react';
import PropTypes from 'prop-types';
import { cn } from '../../../utils/cn';
import styles from './Card.module.css';

export const Card = ({ children, className, ...props }) => {
    return (
        <div className={cn(styles.card, className)} {...props}>
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
