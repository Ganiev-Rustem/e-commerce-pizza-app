import { NavLink, Outlet, useNavigate} from 'react-router-dom';
import styles from './Layout.module.css';
import Button from '../../components/Button/Button';
import cn from 'classnames';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { getProfile, userActions } from '../../store/user.slice';
import { useEffect } from 'react';

export function Layout() {
	const navigate = useNavigate();
	const dispatch = useDispatch<AppDispatch>();
	const profile = useSelector((s:RootState)=> s.user.profile);
	const items = useSelector((s:RootState) => s.cart.items);

	useEffect(()=>{
		dispatch(getProfile());
	}, [dispatch]);

	const logout = () => {
		dispatch(userActions.logout());
		navigate('auth/login');
	};


	return (
		<div className={styles['layout']}> 
			<div className={styles['sidebar']}>
				<div className={styles['user']}>
					<img className={styles['avatar']} src="/avatar.svg" alt="Аватарка" />
					<div className={styles['name']}>{profile?.name}</div>
					<div className={styles['email']}>{profile?.email}</div>
				</div>
				<div className={styles['menu']}>
					<NavLink 
						className={({isActive}) => cn(styles['link'], {
							[styles.active]: isActive
						})} 
						to="/">
						<img src="/menu-icon.svg" alt="Иконка меню" />
						Меню
					</NavLink>
					<NavLink 
						className={({isActive}) =>cn(styles['link'], {
							[styles.active]: isActive
						})} 
						to="/cart">
						<img src="/cart-icon.svg" alt="Иконка корзины" />
						Корзина <span className={styles['cart-count']}>{items.reduce((acc, item) => acc + item.count, 0)}</span>
					</NavLink>
					
				</div>
				<Button className={styles['exit']} appereance='tiny' onClick={logout}>
					<img className={styles['exit-icon']} src="/exit-button.svg" alt="Иконка выхода" />
					Выйти
				</Button>
			</div>
			<div className={styles['content']}>
				<Outlet />
			</div>
		</div>
	);
}