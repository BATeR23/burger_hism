import React from 'react';
import PropTypes from 'prop-types';
import styles from './IngredientDetails.module.css';

const IngredientDetails = ({ ingredient }) => {
    if (!ingredient) {
        return (
            <div className={styles.content}>
                <p className="text text_type_main-default">Ингредиент не найден</p>
            </div>
        );
    }

    return (
        <div className={styles.content}>
            <div className={styles.image}>
                <img
                    src={ingredient.image_large}
                    alt={ingredient.name}
                    data-testid="ingredient-image"
                />
            </div>
            <h3
                className={`${styles.name} text text_type_main-medium mt-4 mb-8`}
                data-testid="ingredient-name"
            >
                {ingredient.name}
            </h3>
            <div
                className={styles.nutrition}
                data-testid="ingredient-nutrition"
            >
                <div className={styles.nutritionItem}>
          <span className="text text_type_main-default text_color_inactive">
            Калории,ккал
          </span>
                    <span className="text text_type_digits-default text_color_inactive mt-2">
            {ingredient.calories}
          </span>
                </div>
                <div className={styles.nutritionItem}>
          <span className="text text_type_main-default text_color_inactive">
            Белки, г
          </span>
                    <span className="text text_type_digits-default text_color_inactive mt-2">
            {ingredient.proteins}
          </span>
                </div>
                <div className={styles.nutritionItem}>
          <span className="text text_type_main-default text_color_inactive">
            Жиры, г
          </span>
                    <span className="text text_type_digits-default text_color_inactive mt-2">
            {ingredient.fat}
          </span>
                </div>
                <div className={styles.nutritionItem}>
          <span className="text text_type_main-default text_color_inactive">
            Углеводы, г
          </span>
                    <span className="text text_type_digits-default text_color_inactive mt-2">
            {ingredient.carbohydrates}
          </span>
                </div>
            </div>
        </div>
    );
};

IngredientDetails.propTypes = {
    ingredient: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        proteins: PropTypes.number.isRequired,
        fat: PropTypes.number.isRequired,
        carbohydrates: PropTypes.number.isRequired,
        calories: PropTypes.number.isRequired,
        price: PropTypes.number.isRequired,
        image: PropTypes.string.isRequired,
        image_mobile: PropTypes.string.isRequired,
        image_large: PropTypes.string.isRequired,
        __v: PropTypes.number,
    }),
};

export default IngredientDetails;
