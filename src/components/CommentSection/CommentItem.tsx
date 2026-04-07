import React, { useCallback } from 'react'
import type { CommentItem as CommentItemType } from '../../store/slices/commentSlice'
import {
  CURRENT_USER_USERNAME,
  deleteComment,
} from '../../store/slices/commentSlice'
import { useAppDispatch } from '../../store/hooks'
import styles from './CommentSection.module.css'

export interface CommentItemProps {
  item: CommentItemType
}

export function CommentItem({ item }: CommentItemProps) {
  const dispatch = useAppDispatch()
  const isOwn = item.user.username === CURRENT_USER_USERNAME

  const onDelete = useCallback(() => {
    dispatch(deleteComment(item.id))
  }, [dispatch, item.id])

  return (
    <li className={styles.item}>
      <img
        className={styles.avatar}
        src={item.user.avatar}
        alt=""
        width={40}
        height={40}
      />
      <div className={styles.itemMain}>
        <div className={styles.username}>{item.user.username}</div>
        <div className={styles.content}>{item.content}</div>
        <div className={styles.meta}>
          <span>{item.ctime}</span>
          <span>点赞数:{item.likeCount}</span>
          {isOwn ? (
            <button type="button" className={styles.metaBtn} onClick={onDelete}>
              删除
            </button>
          ) : null}
        </div>
      </div>
    </li>
  )
}
