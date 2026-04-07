import React, { useCallback } from 'react'
import { addComment, setCommentDraft } from '../../store/slices/commentSlice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import styles from './CommentSection.module.css'

const inputAvatar = `${process.env.PUBLIC_URL || ''}/avatar-demo.png`

export function CommentInput() {
  const dispatch = useAppDispatch()
  const draft = useAppSelector((s) => s.comment.draft)

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setCommentDraft(e.target.value))
    },
    [dispatch],
  )
  const onPublish = useCallback(() => {
    dispatch(addComment())
  }, [dispatch])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        dispatch(addComment())
      }
    },
    [dispatch],
  )

  const canPublish = draft.trim().length > 0

  return (
    <div className={styles.inputRow}>
      <img
        className={styles.avatar}
        src={inputAvatar}
        alt=""
        width={40}
        height={40}
      />
      <input
        className={styles.input}
        type="text"
        value={draft}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder="发一条友善的评论"
        maxLength={500}
        aria-label="评论内容"
      />
      <button
        type="button"
        className={styles.publish}
        disabled={!canPublish}
        onClick={onPublish}
      >
        发布
      </button>
    </div>
  )
}
