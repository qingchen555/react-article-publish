import React from 'react';
import type { CommentSort } from '../../store/slices/commentSlice';
import { setCommentSort } from '../../store/slices/commentSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import styles from './CommentSection.module.css';

export function CommentHeader() {
  const dispatch = useAppDispatch();
  const total = useAppSelector((s) => s.comment.comments.length);
  const sortBy = useAppSelector((s) => s.comment.sortBy);

  const onSort = (next: CommentSort) => () => dispatch(setCommentSort(next));

  return (
    <div className={styles.header}>
      <div className={styles.titleRow}>
        <span className={styles.title}>评论</span>
        <span className={styles.count}>{total}</span>
      </div>
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${sortBy === 'latest' ? styles.tabActive : ''}`}
          onClick={onSort('latest')}
        >
          最新
        </button>
        <span className={styles.tabDivider}>|</span>
        <button
          type="button"
          className={`${styles.tab} ${sortBy === 'hottest' ? styles.tabActive : ''}`}
          onClick={onSort('hottest')}
        >
          最热
        </button>
      </div>
    </div>
  );
}
