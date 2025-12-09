import React from 'react';
import PropTypes from 'prop-types';
import {
    ConstructorElement,
    CurrencyIcon,
    Button,
    DragIcon
} from '@ya.praktikum/react-developer-burger-ui-components';
import styles from './BurgerConstructor.module.css';

const BurgerConstructor = ({
                               selectedBun,
                               selectedFillings,
                               onRemoveFilling,
                               onRemoveBun,
                               onOrderSubmit
                           }) => {
    const totalPrice = (selectedBun ? selectedBun.price * 2 : 0) +
        selectedFillings.reduce((sum, item) => sum + item.price, 0);

    const handleOrderClick = () => {
        if (onOrderSubmit) {
            onOrderSubmit();
        }
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>

                <div className={styles.elementWrapper}>
                    {selectedBun ? (
                        <ConstructorElement
                            type="top"
                            isLocked={true}
                            text={`${selectedBun.name} (верх)`}
                            price={selectedBun.price}
                            thumbnail={selectedBun.image}
                            handleClose={onRemoveBun}
                        />
                    ) : (
                        <div className={styles.emptyBun}>
                            Выберите булку
                        </div>
                    )}
                </div>

                <div className={styles.fillings}>
                    {selectedFillings.length > 0 ? (
                        selectedFillings.map((filling, index) => (
                            <div key={filling.uniqueId} className={styles.fillingItem}>
                                <DragIcon type="primary" />
                                <div className={styles.elementWrapper}>
                                    <ConstructorElement
                                        text={filling.name}
                                        price={filling.price}
                                        thumbnail={filling.image}
                                        handleClose={() => onRemoveFilling(index)}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={styles.emptyFilling}>
                            Добавьте начинку
                        </div>
                    )}
                </div>

                <div className={styles.elementWrapper}>
                    {selectedBun ? (
                        <ConstructorElement
                            type="bottom"
                            isLocked={true}
                            text={`${selectedBun.name} (низ)`}
                            price={selectedBun.price}
                            thumbnail={selectedBun.image}
                            handleClose={onRemoveBun}
                        />
                    ) : (
                        <div className={styles.emptyBun}>
                            Выберите булку
                        </div>
                    )}
                </div>

                <div className={styles.total}>
                    <div className={styles.price}>
                        <span className="text text_type_digits-medium">{totalPrice}</span>
                        <CurrencyIcon type="primary" />
                    </div>
                    <Button
                        htmlType="button"
                        type="primary"
                        size="large"
                        disabled={!selectedBun || selectedFillings.length === 0}
                        onClick={handleOrderClick}
                        data-testid="order-button"
                    >
                        Оформить заказ
                    </Button>
                </div>
            </div>
        </section>
    );
};

BurgerConstructor.propTypes = {
    selectedBun: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        image: PropTypes.string.isRequired,
    }),
    selectedFillings: PropTypes.arrayOf(
        PropTypes.shape({
            _id: PropTypes.string.isRequired,
            name: PropTypes.string.isRequired,
            price: PropTypes.number.isRequired,
            image: PropTypes.string.isRequired,
            uniqueId: PropTypes.string.isRequired,
        })
    ).isRequired,
    onRemoveFilling: PropTypes.func.isRequired,
    onRemoveBun: PropTypes.func.isRequired,
    onOrderSubmit: PropTypes.func.isRequired,
};

export default BurgerConstructor;
