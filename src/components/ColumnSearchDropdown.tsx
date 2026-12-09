import React, { useEffect, useRef } from 'react'
import { Button, Checkbox, Input, Space } from 'antd'
import type { InputRef } from 'antd'
import type { FilterDropdownProps } from 'antd/es/table/interface'
import { SearchOutlined } from '@ant-design/icons'
import { UNMAPPED_FILTER } from '../utils/table-filters'

interface ColumnSearchDropdownProps extends FilterDropdownProps {
  /** Human readable field name shown in the input placeholder */
  label: string
  /** Show an "Unmapped" checkbox that filters for rows with no value (replaces the text search) */
  allowUnmapped?: boolean
}

/**
 * Header-level text search rendered inside an Ant Design column filter dropdown.
 * Kept as a real component (rather than an inline render function) so the focus
 * ref is created and read outside of the parent's render pass.
 */
export const ColumnSearchDropdown: React.FC<ColumnSearchDropdownProps> = ({
  label,
  allowUnmapped = false,
  setSelectedKeys,
  selectedKeys,
  confirm,
  clearFilters,
  close,
}) => {
  const inputRef = useRef<InputRef>(null)
  const unmapped = allowUnmapped && selectedKeys[0] === UNMAPPED_FILTER

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.select(), 80)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
      <Input
        ref={inputRef}
        placeholder={`Search ${label}`}
        value={unmapped ? '' : selectedKeys[0] as string | undefined}
        disabled={unmapped}
        onChange={(e) =>
          setSelectedKeys(e.target.value ? [e.target.value] : [])
        }
        onPressEnter={() => confirm()}
        style={{ marginBottom: 8, display: 'block', width: 220 }}
      />
      {allowUnmapped && (
        <Checkbox
          checked={unmapped}
          onChange={(e) => setSelectedKeys(e.target.checked ? [UNMAPPED_FILTER] : [])}
          style={{ marginBottom: 8, display: 'flex' }}
        >
          Unmapped
        </Checkbox>
      )}
      <Space>
        <Button
          type="primary"
          size="small"
          icon={<SearchOutlined />}
          onClick={() => confirm()}
        >
          Search
        </Button>
        <Button
          size="small"
          onClick={() => {
            clearFilters?.()
            confirm()
          }}
        >
          Reset
        </Button>
        <Button type="link" size="small" onClick={() => close()}>
          Close
        </Button>
      </Space>
    </div>
  )
}
