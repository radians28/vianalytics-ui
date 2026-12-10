import type { FilterValue } from 'antd/es/table/interface'

/** Column filter value meaning "rows without a value in this column" (the Unmapped checkbox) */
export const UNMAPPED_FILTER = '__unmapped__'

/** A table filter value as the list APIs take it: text, or { unmapped: true } */
export const toFilterValue = (value: FilterValue[number]): string | { unmapped: true } =>
  value === UNMAPPED_FILTER ? { unmapped: true } : String(value)
