import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';
import type { ProductCardProps } from './ProductCard.porps';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { cartActions } from '../../store/cart.slice';
import type { MouseEvent } from 'react';

function ProductCard(props: ProductCardProps) {
	const dispatch =useDispatch<AppDispatch>();

	const add = (e: MouseEvent) => {
		e.preventDefault();
		dispatch(cartActions.add(props.id));
	};


	return (
		<Link to={`/product/${props.id}`}>
			<div className={styles['card-wrapper']}>
				<div className={styles['head']} style={{backgroundImage: `url('${props.image}')`}}>
					<div className={styles['price']}>
						{props.price}&nbsp;
						<span className={styles['currency']}>₽</span>
					</div>
					<button className={styles['add-to-cart']} onClick={add}>
						<img className={styles['add-to-cart-img']} src="./cart-button-icon.svg" alt="иконка корзины" />
					</button>
					<div className={styles['rating']}>
						{props.rating}&nbsp;
						<img className={styles['rating-star']} src="./star-icon.svg" alt="иконка звезды" />
					</div>
				</div>
				<div className={styles['footer']}>
					<div className={styles['title']}>{props.name}</div>
					<div className={styles['description']}>{props.description}</div>
				</div>
			</div>
		</Link>

	);
}

export default ProductCard;