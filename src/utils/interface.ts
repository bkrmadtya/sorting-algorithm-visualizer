import { Bar, Operation } from '@/utils'

export interface IAlgorithm {
  sort: (arr: Bar[]) => Operation[]
}

export interface ISortingAlgorithm {
  new (): IAlgorithm
}

export interface ITableOfContent {
  id: string
  title: string
  component: React.FC
}
