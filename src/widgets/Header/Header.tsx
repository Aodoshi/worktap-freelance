import styles from './Header.module.scss';
import worktap from '@/shared/assets/header/worktap.svg';

export const Header = () => {
  return (
    <div className="container">
      <img src={worktap} alt="worktap" />
      <div className={styles.root}></div>
    </div>
  );
};
