import React from 'react';
import PropTypes from 'prop-types';
import { CheckMarkIcon } from '@ya.praktikum/react-developer-burger-ui-components';
import styles from './OrderDetails.module.css';

const OrderDetails = ({ orderNumber = 34536 }) => {
    return (
        <div className={styles.content}>
            <h2
                className={`${styles.orderNumber} text text_type_digits-large mt-4 mb-8`}
                data-testid="order-number"
            >
                {orderNumber}
            </h2>
            <p className="text text_type_main-medium mb-15">
                идентификатор заказа
            </p>
            <div className={styles.icon} data-testid="order-success-icon">
                <CheckMarkIcon type="primary" />
            </div>
            <p className="text text_type_main-default mt-15 mb-2">
                Ваш заказ начали готовить
            </p>
            <p className="text text_type_main-default text_color_inactive mb-15">
                Дождитесь готовности на орбитальной станции
            </p>
        </div>
    );
};

OrderDetails.propTypes = {
    orderNumber: PropTypes.number,
};

export default OrderDetails;
