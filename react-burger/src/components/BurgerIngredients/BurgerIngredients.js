import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Tab } from '@ya.praktikum/react-developer-burger-ui-components';
import { ingredientsAPI } from '../../services/api';
import styles from './BurgerIngredients.module.css';

const BurgerIngredients = ({ onIngredientAdd, onIngredientClick }) => {
    const [currentTab, setCurrentTab] = useState('bun');
    const [ingredients, setIngredients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const data = await ingredientsAPI.getAllIngredients();
                setIngredients(data);
                setLoading(false);
            } catch (error) {
                console.error('Ошибка загрузки ингредиентов:', error);
                setLoading(false);
            }
        };
        fetchIngredients();
    }, []);

    const buns = ingredients.filter(item => item.type === 'bun');
    const sauces = ingredients.filter(item => item.type === 'sauce');
    const mains = ingredients.filter(item => item.type === 'main');

    const getCurrentIngredients = () => {
        if (currentTab === 'bun') return buns;
        if (currentTab === 'sauce') return sauces;
        return mains;
    };

    const handleIngredientAdd = (ingredient) => {
        console.log('Adding ingredient:', ingredient.name);
        if (onIngredientAdd) {
            onIngredientAdd(ingredient);
        }
    };

    const handleIngredientClick = (ingredient) => {
        console.log('Viewing ingredient:', ingredient.name);
        if (onIngredientClick) {
            onIngredientClick(ingredient);
        }
    };

    if (loading) {
        return <div className="text text_type_main-default">Загрузка...</div>;
    }

    return (
        <section className={styles.section}>
            <h1 className="text text_type_main-large mb-5">Соберите бургер</h1>

            <div className={styles.tabs}>
                <Tab value="bun" active={currentTab === 'bun'} onClick={() => setCurrentTab('bun')}>
                    Булки
                </Tab>
                <Tab value="sauce" active={currentTab === 'sauce'} onClick={() => setCurrentTab('sauce')}>
                    Соусы
                </Tab>
                <Tab value="main" active={currentTab === 'main'} onClick={() => setCurrentTab('main')}>
                    Начинки
                </Tab>
            </div>

            <div className={styles.content}>
                <div className={styles.ingredientsSection}>
                    <h2 className="text text_type_main-medium mb-6">
                        {currentTab === 'bun' && 'Булки'}
                        {currentTab === 'sauce' && 'Соусы'}
                        {currentTab === 'main' && 'Начинки'}
                    </h2>
                    <div className={styles.grid}>
                        {getCurrentIngredients().map((item) => (
                            <div
                                key={item._id}
                                className={styles.card}
                                onClick={() => {
                                    handleIngredientAdd(item);
                                    handleIngredientClick(item);
                                }}
                                data-testid="ingredient-card"
                            >
                                <div className={styles.image}>
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className={styles.price}>
                                    <span className="text text_type_digits-default">{item.price}</span>
                                </div>
                                <div className={`${styles.name} text text_type_main-default`}>
                                    {item.name}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

BurgerIngredients.propTypes = {
    onIngredientAdd: PropTypes.func.isRequired,
    onIngredientClick: PropTypes.func.isRequired,
};

export default BurgerIngredients;
