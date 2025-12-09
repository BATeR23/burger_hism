import React, { useState, useEffect } from 'react';
import BurgerIngredients from '../BurgerIngredients/BurgerIngredients';
import BurgerConstructor from '../BurgerConstructor/BurgerConstructor';
import AppHeader from '../AppHeader/AppHeader';
import Modal from '../Modal/Modal';
import IngredientDetails from '../Modal/IngredientDetails/IngredientDetails';
import OrderDetails from '../Modal/OrderDetails/OrderDetails';
import { ingredientsAPI } from '../../services/api';
import styles from './App.module.css';
function App() {
    const [ingredients, setIngredients] = useState([]);
    const [selectedBun, setSelectedBun] = useState(null);
    const [selectedFillings, setSelectedFillings] = useState([]);
    const [activeModal, setActiveModal] = useState(null);
    const [selectedIngredient, setSelectedIngredient] = useState(null);
    const [orderNumber, setOrderNumber] = useState(null);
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

    const handleIngredientAdd = (ingredient) => {
        if (ingredient.type === 'bun') {
            setSelectedBun(ingredient);
        } else {
            const newFilling = {
                ...ingredient,
                uniqueId: `${ingredient._id}-${Date.now()}`
            };
            setSelectedFillings(prev => [...prev, newFilling]);
        }
    };

    const handleRemoveFilling = (index) => {
        setSelectedFillings(prev => prev.filter((_, i) => i !== index));
    };


    const handleRemoveBun = () => {
        setSelectedBun(null);
    };


    const handleIngredientClick = (ingredient) => {
        setSelectedIngredient(ingredient);
        setActiveModal('ingredient');
    };

    const handleOrderSubmit = async () => {
            const mockOrderNumber = Math.floor(Math.random() * 100000);
            setOrderNumber(mockOrderNumber);
            setActiveModal('order');
    };

    // Закрытие модального окна
    const handleCloseModal = () => {
        setActiveModal(null);
        setSelectedIngredient(null);
        setOrderNumber(null);
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <p className="text text_type_main-medium">Загрузка...</p>
            </div>
        );
    }

    return (
        <div className={styles.app}>
            <AppHeader />
            <main className={styles.main}>
                <div className={styles.container}>
                    <BurgerIngredients
                        onIngredientAdd={handleIngredientAdd}
                        onIngredientClick={handleIngredientClick}
                    />
                    <BurgerConstructor
                        selectedBun={selectedBun}
                        selectedFillings={selectedFillings}
                        onRemoveFilling={handleRemoveFilling}
                        onRemoveBun={handleRemoveBun}
                        onOrderSubmit={handleOrderSubmit}
                    />
                </div>
            </main>

            {}
            {activeModal === 'ingredient' && (
                <Modal
                    title="Детали ингредиента"
                    onClose={handleCloseModal}
                >
                    <IngredientDetails ingredient={selectedIngredient} />
                </Modal>
            )}

            {}
            {activeModal === 'order' && (
                <Modal onClose={handleCloseModal}>
                    <OrderDetails orderNumber={orderNumber} />
                </Modal>
            )}
        </div>
    );
}

export default App;
