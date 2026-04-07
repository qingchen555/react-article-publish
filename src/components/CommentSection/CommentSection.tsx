import React from 'react'
import { selectSortedComments } from '../../store/slices/commentSlice'
import { useAppSelector } from '../../store/hooks'
import { CommentHeader } from './CommentHeader'
import { CommentInput } from './CommentInput'
import { CommentItem } from './CommentItem'
import styles from './CommentSection.module.css'

export function CommentSection() {
  const sortedComments = useAppSelector(selectSortedComments)

  return (
    <section className={styles.wrap}>
      <CommentHeader />
      <CommentInput />
      <ul className={styles.list}>
        {sortedComments.map((c) => (
          <CommentItem key={c.id} item={c} />
        ))}
      </ul>
    </section>
  )
}
