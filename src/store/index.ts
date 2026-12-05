import { configureStore } from '@reduxjs/toolkit'

import sortingReducer from './slice/sorting'
import themeReducer from './slice/theme'

const store = configureStore({
  reducer: {
    sorting: sortingReducer,
    theme: themeReducer
  }
})

export default store

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
