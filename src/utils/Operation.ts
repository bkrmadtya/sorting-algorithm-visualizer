import { BarStatus } from './Bar'

export type Operation =
  | { type: 'compare'; indices: [number, number] }
  | { type: 'swap'; indices: [number, number] }
  | { type: 'set'; index: number; value: number }
  // Remove the bar at `from` and insert it at `to`, shifting the bars between
  | { type: 'move'; from: number; to: number }
  | { type: 'mark'; indices: number[]; status: BarStatus }

export interface SortResult {
  operations: Operation[]
}
