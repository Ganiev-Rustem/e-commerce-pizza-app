import { Await, useLoaderData, useNavigate } from 'react-router-dom';
import type { Product } from '../../interfaces/product.interface';
import { Suspense } from 'react';
import Headling from '../../components/Headling/Headling';
import Button from '../../components/Button/Button';
import styles from './Product.module.css';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store/store';
import { cartActions } from '../../store/cart.slice';


export function Product() {
	const data = useLoaderData() as Product;
	const navigate = useNavigate();
	const dispatch =useDispatch<AppDispatch>();


	
	return (
		<>
			<Suspense fallback={'Загружаю...'}>
				<Await
					resolve={data}
					errorElement={<div>Не можем отобразить продукт</div>}
				>
					{(resolvedData: Product) => (
						<>
							<div className={styles['head']} >
								<button className={styles['button-back']} onClick={()=> navigate('/')}><img src="/arrow-icon.svg" alt="иконка стрелки назад" /></button>
								<Headling className={styles['title']}>{resolvedData.name}</Headling>
								<Button onClick={() => dispatch(cartActions.add(resolvedData.id))} className={styles['button-cart']} appereance='small'><img className={styles['arrow-icon']} src="/cart-icon.svg" alt="иконка корзины" />В корзину</Button>
							</div>
							<div className={styles['content']}>
								<div className={styles['image']} style={{backgroundImage: `url('${resolvedData.image}')`}}></div>
								<div className={styles['items']}>
									<div className={styles['price']}>Цена <span>{resolvedData.price} ₽</span> </div>
									<div className={styles['rating']}>Рейтинг <span>{resolvedData.rating} <img src="/star-icon.svg" alt="" /></span></div>
									<ul className={styles['ul']}>Состав: <br /> <br />								
										{resolvedData.ingredients.map((i, index) => (
											<li key={index}>{i}</li>
										))}
									</ul>
								</div>
							</div>
							
						</>
					)}
				</Await>
			</Suspense>
		</>
	);
}