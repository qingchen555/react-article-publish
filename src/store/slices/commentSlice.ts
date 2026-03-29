import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface CommentUser {
  username: string;
  avatar: string;
}

export interface CommentItem {
  id: number;
  user: CommentUser;
  content: string;
  ctime: string;
  likeCount: number;
}

export type CommentSort = 'latest' | 'hottest';

export interface CommentState {
  comments: CommentItem[];
  draft: string;
  sortBy: CommentSort;
}

const defaultAvatar = `${process.env.PUBLIC_URL || ''}/avatar-demo.png`;

const initialComments: CommentItem[] = [
  {
    id: 1,
    user: { username: 'jack', avatar: defaultAvatar },
    content: '这是一条评论回复',
    ctime: '2023-11-11',
    likeCount: 100,
  },
  ...Array.from({ length: 9 }, (_, i) => {
    const n = i + 2;
    return {
      id: n,
      user: { username: `user_${n}`, avatar: defaultAvatar },
      content: `示例评论内容 ${n}`,
      ctime: `2023-11-${String(25 - i).padStart(2, '0')}`,
      likeCount: 10 + n * 7,
    };
  }),
];

const initialState: CommentState = {
  comments: initialComments,
  draft: '',
  sortBy: 'latest',
};

const nextId = (comments: CommentItem[]) =>
  comments.reduce((max, c) => Math.max(max, c.id), 0) + 1;

const commentSlice = createSlice({
  name: 'comment',
  initialState,
  reducers: {
    setCommentDraft(state, action: PayloadAction<string>) {
      state.draft = action.payload;
    },
    setCommentSort(state, action: PayloadAction<CommentSort>) {
      state.sortBy = action.payload;
    },
    addComment(state) {
      const text = state.draft.trim();
      if (!text) return;
      state.comments.push({
        id: nextId(state.comments),
        user: { username: '我', avatar: defaultAvatar },
        content: text,
        ctime: new Date().toISOString().slice(0, 10),
        likeCount: 0,
      });
      state.draft = '';
    },
    deleteComment(state, action: PayloadAction<number>) {
      state.comments = state.comments.filter((c) => c.id !== action.payload);
    },
  },
});

export const {
  setCommentDraft,
  setCommentSort,
  addComment,
  deleteComment,
} = commentSlice.actions;

export const commentReducer = commentSlice.reducer;

type CommentRoot = { comment: CommentState };

export const selectCommentState = (state: CommentRoot) => state.comment;

export const selectSortedComments = createSelector([selectCommentState], (comment) => {
  const list = [...comment.comments];
  if (comment.sortBy === 'latest') {
    list.sort((a, b) => b.ctime.localeCompare(a.ctime));
  } else {
    list.sort((a, b) => b.likeCount - a.likeCount);
  }
  return list;
});
