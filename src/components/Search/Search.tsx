import styles from './Search.module.css';
import type { SearchProps } from './Search.props';
import cn from 'classnames';
import { forwardRef } from 'react';


const Search = forwardRef<HTMLInputElement, SearchProps>(function Input({  isValid = true, className, ...props }, ref) {
	return (
		<div className={styles['input-wrapper']}>
			<input ref={ref} className={cn(styles['input'], className, {
				[styles['invalid']]: !isValid
			})}{...props}
			/>
			<img className={styles['icon']} src="/serach-icon.svg" alt="иконка лупы" />
		</div>
	);
});

export default Search;
