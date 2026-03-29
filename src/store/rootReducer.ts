import { combineReducers } from '@reduxjs/toolkit';
import { appReducer } from './slices/appSlice';
import { commentReducer } from './slices/commentSlice';

export const rootReducer = combineReducers({
  app: appReducer,
  comment: commentReducer,
});
