import styles from './Button.module.css';
import type { ButtonProps } from './Button.props';
import cn from 'classnames';


function Button({children, className, appereance = 'small', ...props}: ButtonProps) {
	return (
		<button 
			className={cn(styles['button'], styles['accent'], className,
				{
					[styles['tiny']]: appereance === 'tiny',
					[styles['small']]: appereance === 'small',
					[styles['big']]: appereance === 'big'
				}
			)} 
			{...props}>
			{children}
		</button>
	);
}

export default Button;
