import { useDispatch, useSelector } from 'react-redux';
import Headling from '../../components/Headling/Headling';
import type { RootState } from '../../store/store';
import CartItem from '../../components/CartItem/CartItem';
import { useEffect, useState } from 'react';
import type { Product } from '../../interfaces/product.interface';
import { PREFIX } from '../../helpers/API';
import axios from 'axios';
import styles from './Cart.module.css';
import Button from '../../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { cartActions } from '../../store/cart.slice';

const DELIVERY_FEE = 169;


export function Cart() {
	const [cartProducts, setCartProducts] = useState<Product[]>([]);
	const items = useSelector((s:RootState) => s.cart.items);
	const jwt = useSelector((s:RootState) => s.user.jwt);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const totalPrice = items.map(i => {
		const product = cartProducts.find( p => p.id === i.id);
		if(!product) {
			return 0;
		}
		return i.count * product.price;
	// eslint-disable-next-line no-useless-assignment
	}).reduce((acc, i)=> acc += i, 0);
	
	const getItem = async (id:number) => {
		const {data} = await axios.get<Product>(`${PREFIX}/products/${id}`);
		return data;
	};

	const loadAllItems = async () => {
		const res = await Promise.all(items.map(i => getItem(i.id)));
		setCartProducts(res);
	};

	const checkout = async () => {
		await axios.post(`${PREFIX}/order`, {
			products: items
		},
		{
			headers: {
				Authorization: `Bearer ${jwt}`
			}
		});
		dispatch(cartActions.clear());
		navigate('/success');
	};

	useEffect(() => {
		 
		// eslint-disable-next-line react-hooks/set-state-in-effect
		loadAllItems();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	},[items]);
	return (
		<>
			<Headling className={styles['headling']}>Корзина</Headling>
			{items.map(i => {
				const product = cartProducts.find( p => p.id === i.id);
				if(!product) {
					return;
				}
				return <CartItem key={product.id} count={i.count} {...product} />;
			})}
			<div className={styles['line']}>
				<div className={styles['text']}>Итог</div>
				<div className={styles['price']}>{totalPrice} ₽</div>
			</div>
			<hr className={styles['hr']}/>
			<div className={styles['line']}>
				<div className={styles['text']}>Доставка</div>
				<div className={styles['price']}>{DELIVERY_FEE} ₽</div>
			</div>
			<hr className={styles['hr']}/>
			<div className={styles['line']}>
				<div className={styles['text']}>Итог ({items.length})</div>
				<div className={styles['price']}>{totalPrice + DELIVERY_FEE} ₽</div>
			</div>
			<div className={styles['checkout']}>
				<Button appereance='big' onClick={checkout}>ОФОРМИТЬ</Button>
			</div>
		</>
	);
}