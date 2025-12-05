import { ElDocument } from '@/document'
import { DocumentAttribute } from '@/document'
import { DocumentMethod } from '@/document'
import { DocumentEvent } from '@/document'
import { DocumentSlot } from '@/document'

import Table from './el-table'
import Pagination from './el-pagination'
import SearchBar from './fks-search-bar'

export const attributes: DocumentAttribute[] = [
  {
    name: 'data',
    description: '表格数据',
    type: 'array',
    value: '',
    default: ''
  },
  {
    name: 'table-column',
    description: '设置表格显隐列，支持.sync修饰符',
    type: 'array',
    value: '',
    default: '[]'
  },
  {
    name: 'total',
    description: '分页总条目数',
    type: 'number',
    value: '',
    default: ''
  },
  {
    name: 'page',
    description: '是否显示分页',
    type: 'boolean',
    value: '',
    default: 'true'
  },
  {
    name: 'border',
    description: '是否显示表格边框',
    type: 'boolean',
    value: '',
    default: 'true'
  },
  {
    name: 'page-size',
    description: '每页显示条目个数，支持.sync修饰符',
    type: 'number',
    value: '',
    default: ''
  },
  {
    name: 'current-page',
    description: '当前页数，支持.sync修饰符',
    type: 'number',
    value: '',
    default: ''
  },
  {
    name: 'table-name',
    description: '列表名称',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'loading',
    description: 'table区域的loading',
    type: 'boolean',
    value: '',
    default: 'false'
  },
  {
    name: 'placeholder',
    description: '模糊搜索栏的placeholder',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'search-info',
    description: '模糊搜索栏的文本内容',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'input-width',
    description: '模糊搜索栏的宽度，可自定义，默认宽度280px',
    type: 'string',
    value: '',
    default: '280px'
  },
  {
    name: 'precise-search',
    description: '当前是否为精准搜索模式（自定义的回调函数需要知道当前搜索模式）',
    type: 'boolean',
    value: '—',
    default: 'false'
  },
  {
    name: 'hide-switch',
    description: '控制是否隐藏模式切换功能按钮',
    type: 'boolean',
    value: '—',
    default: 'false'
  },
  {
    name: 'default-fold',
    description: '控制精准搜索模式下是否折叠多个搜索项',
    type: 'boolean',
    value: '—',
    default: 'true'
  },
  ...Table.attributes!,
  ...Pagination.attributes!,
  ...SearchBar.attributes!
]
export const events: DocumentEvent[] = [...Table.events!, ...Pagination.events!, ...SearchBar.events!]

export const slots: DocumentSlot[] = [
  {
    name: '-',
    description: '默认插槽，用于自定义列表内容'
  },
  {
    name: 'search',
    description: 'searchBar 插槽，用于自定义搜索栏内容'
  },
  {
    name: 'singleSearch',
    description: 'singleSearch 插槽，用于自定义单搜索栏内容'
  },
  {
    name: 'buttons',
    description: '自定义操作按钮内容'
  }
]

export const methods: DocumentMethod[] = [
  {
    name: 'clearSort',
    description: '用于清空排序条件，数据会恢复成未排序的状态',
    parameter: '—'
  }
]

export const document: ElDocument = {
  attributes,
  methods,
  events,
  slots
}

export default document
