import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import Headling from '../../components/Headling/Headling';
import Input from '../../components/Input/Input';
import styles from './Register.module.css';
import { useEffect, type SubmitEvent } from 'react';  
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { register, userActions } from '../../store/user.slice';

export type RegisterForm = {
	email: {
		value: string
	},
	password: {
		value: string
	},
	name: {
		value: string
	}
}

export function Register() {
	const navigate = useNavigate();
	const dispatch = useDispatch<AppDispatch>();
	const {jwt, registerErrorMessage } = useSelector((s:RootState) => s.user);

	useEffect(() => {
		if (jwt) {
			navigate('/');
		}
	}, [jwt, navigate]);

	const submit = async (e: SubmitEvent) => {
		e.preventDefault();
		dispatch(userActions.clearRegisterError());
		const target = e.target as typeof e.target & RegisterForm;
		const {email, password, name} = target;
		dispatch(register({email: email.value, password: password.value, name: name.value}));
	};




	return (
		<div className={styles['login-wrapper']}>
			<Headling>Регистрация</Headling>
			{registerErrorMessage && <div className={styles['error']}>{registerErrorMessage}</div>}
			<form className={styles['form']} onSubmit={submit}>
				<div className={styles['field-login']}>
					<label htmlFor="email">Ваш email</label>
					<Input 
						id='email' 
						name='email' 
						placeholder='Email' 
					/>
				</div>

				<div className={styles['field-login']}>
					<label htmlFor="password">Ваш пароль</label>
					<Input
						type='password'
						name='password'
						id='password'
						placeholder='Пароль'
					/>
				</div>
				<div className={styles['field-login']}>
					<label htmlFor="name">Ваше имя</label>
					<Input
						name='name'
						id='name'
						placeholder='Имя'
					/>
				</div>

				<Button appereance='big'>Зарегистрироваться</Button>
			</form>

			<div className={styles['links']}>
				<div>Есть акканут?</div>
				<Link to={'/auth/login'}>Войти</Link>
			</div>
		</div>
	);
}