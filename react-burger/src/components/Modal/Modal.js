import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';
import { CloseIcon } from '@ya.praktikum/react-developer-burger-ui-components';
import ModalOverlay from './ModalOverlay/ModalOverlay';
import styles from './Modal.module.css';

const modalRoot = document.getElementById('react-modals');

const Modal = ({ title, onClose, children }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    return ReactDOM.createPortal(
        (
            <>
                <div className={styles.modal} data-testid="modal">
                    <div className={styles.header}>
                        {title && (
                            <h2 className={`${styles.title} text text_type_main-large`}>
                                {title}
                            </h2>
                        )}
                        <div
                            className={styles.close}
                            onClick={onClose}
                            data-testid="modal-close"
                        >
                            <CloseIcon type="primary" />
                        </div>
                    </div>
                    <div className={styles.content}>
                        {children}
                    </div>
                </div>
                <ModalOverlay onClose={onClose} />
            </>
        ),
        modalRoot
    );
};

Modal.propTypes = {
    title: PropTypes.string,
    onClose: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
};

export default Modal;
