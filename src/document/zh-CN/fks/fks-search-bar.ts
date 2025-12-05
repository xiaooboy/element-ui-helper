import { ElDocument } from '@/document'
import { DocumentAttribute } from '@/document'
import { DocumentEvent } from '@/document'
import { DocumentSlot } from '@/document'

export const attributes: DocumentAttribute[] = [
  {
    name: 'label-width',
    description: '标签宽度',
    type: 'string',
    value: '',
    default: 'auto'
  },
  {
    name: 'is-precise-search',
    description: '当前是否为精准搜索模式（自定义的回调函数需要知道当前搜索模式）',
    type: 'boolean',
    value: '-',
    default: 'false'
  }
]

export const events: DocumentEvent[] = [
  {
    name: 'resize',
    description: '宽度改变时返回搜索栏高度值',
    parameter: 'height'
  },
  {
    name: 'search',
    description: '精准搜索模式下，点击搜索按钮、切换分页或页码时的回调函数',
    parameter: '-'
  },
  {
    name: 'fuzzySearch',
    description: '模糊搜索模式下，点击搜索图标、回车、切换分页或页码时的回调函数',
    parameter: '-'
  },
  {
    name: 'clear',
    description: '点击清除按钮时的回调函数',
    parameter: '-'
  }
]

export const slots: DocumentSlot[] = [{ name: '—', description: '内容' }]

export const document: ElDocument = {
  attributes,
  events,
  slots
}

export default document
