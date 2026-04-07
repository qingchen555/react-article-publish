## project vedio link:

https://www.bilibili.com/video/BV1ZB4y1Z7o8?vd_source=a65e7324955e09c6322791df7e82593e&spm_id_from=333.788.videopod.episodes&p=15

## `createSlice`

import { createSlice } from '@reduxjs/toolkit'
返回的是一个对象，结构如下：

`{
  name: string,
  reducer: function,
  actions: {
    xxx: actionCreator
  },
  caseReducers: {}
}`
把“状态 + 修改逻辑 + action”封装在一起

它帮你做了三件事：

1. 自动生成 reducer

不需要再写 switch case

2. 自动生成 action creators

不用手动写 dispatch({ type: 'xxx' })

3. 自动处理不可变数据（基于 Immer）

可以直接写“看起来会修改 state 的代码”

## `createSelector`

## `combineReducers`

## `useCallback`

解决什么问题：
现象：state变化，引起父组件的重新渲染，而每次渲染都会生成一个新的函数，作为props传递给子组件 。
后果：即使子组件没有任何的变化，即使子组件被React.memo包裹，但是因为创建的新函数的引用每次都是全新的，React.memo的浅比较会判断props发生了变化，
从而强制子组件重新渲染。
使用方式：
useCallback(callback,arr):
没有传递数组：状态每次更新都会重新计算新的函数
传递空数组：只会在组件第一次初始化渲染的时候计算一次
数组中有依赖值：依赖项的值发生变化的时候，才会重新计算新的函数

## `Array.from(arrayLike，mapFn，thisArg)`

arrayLike：类数组或可迭代对象（必须）
mapFn：可选，对每个元素进行处理（类似 map）
thisArg：mapFn 中的 this 指向

//例子1：
const arr = Array.from([1, 2, 3], x => x \* 2);
console.log(arr); // [2, 4, 6]

//例子2: 生成指定长度的数组
...Array.from({ length: 9 }, (_, i) => {
const n = i + 2
return {
id: n,
user: { username: `user_${n}`, avatar: defaultAvatar },
      content: `示例评论内容 ${n}`,
      ctime: `2023-11-${String(25 - i).padStart(2, '0')}`,
likeCount: 10 + n \* 7,
}
}),
