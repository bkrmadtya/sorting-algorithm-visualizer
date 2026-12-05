import { BarStatus } from './Bar'

export type Operation =
  | { type: 'compare'; indices: [number, number] }
  | { type: 'swap'; indices: [number, number] }
  | { type: 'set'; index: number; value: number }
  | { type: 'mark'; indices: number[]; status: BarStatus }

export interface SortResult {
  operations: Operation[]
}
