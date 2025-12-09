import React from 'react';
import {
  BurgerIcon,
  ListIcon,
  ProfileIcon,
  Logo
} from '@ya.praktikum/react-developer-burger-ui-components';
import styles from './AppHeader.module.css';

const AppHeader = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.leftSection}>
            <div className={styles.navItem}>
              <BurgerIcon type="primary" />
              <span className="text text_type_main-default ml-2">Конструктор</span>
            </div>
            <div className={styles.navItem}>
              <ListIcon type="secondary" />
              <span className="text text_type_main-default text_color_inactive ml-2">
                Лента заказов
              </span>
            </div>
          </div>
          
          <div className={styles.centerSection}>
            <Logo />
          </div>
          
          <div className={styles.rightSection}>
            <div className={styles.navItem}>
              <ProfileIcon type="secondary" />
              <span className="text text_type_main-default text_color_inactive ml-2">
                Личный кабинет
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;