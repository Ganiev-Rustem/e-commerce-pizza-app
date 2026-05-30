import styles from './Headling.module.css';
import type { HeadlingProps } from './Headling.props';
import cn from 'classnames';


function Headling({className, children, ...props}:HeadlingProps) {
	return (
		<h1 className={cn(styles['h1'], className)} {...props}>
			{children}
		</h1>
	);
}

export default Headling;
