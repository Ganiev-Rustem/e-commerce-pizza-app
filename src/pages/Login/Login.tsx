import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import Headling from '../../components/Headling/Headling';
import Input from '../../components/Input/Input';
import styles from './Login.module.css';
import { useEffect, type SubmitEvent } from 'react';  
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { login, userActions } from '../../store/user.slice';

export type LoginForm = {
	email: {
		value: string
	},
	password: {
		value: string
	}
}

export function Login() {
	const navigate = useNavigate();
	const dispatch = useDispatch<AppDispatch>();
	const {jwt, loginErrorMessage } = useSelector((s:RootState) => s.user);

	useEffect(() => {
		if (jwt) {
			navigate('/');
		}
	}, [jwt, navigate]);

	const submit = async (e: SubmitEvent) => {
		e.preventDefault();
		dispatch(userActions.clearLoginError());
		const target = e.target as typeof e.target & LoginForm;
		const {email, password} = target;
		await sendLogin(email.value, password.value);
	};

	const sendLogin = async (email:string, password: string) => {
		dispatch(login({email, password}));
	};


	return (
		<div className={styles['login-wrapper']}>
			<Headling>Вход</Headling>
			{loginErrorMessage && <div className={styles['error']}>{loginErrorMessage}</div>}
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

				<Button appereance='big'>Вход</Button>
			</form>

			<div className={styles['links']}>
				<div>Нет аккаунта?</div>
				<Link to={'/auth/register'}>Зарегистрироваться</Link>
			</div>
		</div>
	);
}