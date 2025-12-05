import { ElDocument } from '@/document'
import { DocumentAttribute } from '@/document'
import { DocumentEvent } from '@/document'

export const attributes: DocumentAttribute[] = [
  {
    name: 'width',
    description: '选择框宽度',
    type: 'string',
    value: '',
    default: '100%'
  },
  {
    name: 'url',
    description: '请求服务器地址+端口',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'url-path',
    description: '请求路径',
    type: 'string',
    value: '',
    default: '/sys-user/org/tree'
  },
  {
    name: 'params',
    description: '请求参数，传入portalid时单门户模式时的所有门户页/多门户时的当前门户页会按照传入的门户id查找',
    type: 'object',
    value: '',
    default: ''
  },
  {
    name: 'dept-id',
    description: '部门id字符串，多个以逗号隔开，通过.sync同步',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'dept-name',
    description: '部门名称字符串，多个以逗号隔开，通过.sync同步',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'popper-class',
    description: 'popover类名',
    type: 'string',
    value: '',
    default: 'fks-org-popover'
  },
  {
    name: 'multiple',
    description: '是否多选',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'multiple-limit',
    description: '多选上限',
    type: 'number',
    value: '',
    default: '0'
  },
  {
    name: 'multi-portal',
    description: '是否开启多门户展示模式（仅展示含有部门树的门户标签页）',
    type: 'boolean',
    value: '',
    default: ''
  },
  {
    name: 'multi-index',
    description: '选择多门户模式下展示的标签页（默认展示全部）',
    type: 'array',
    value: '',
    default: ''
  },
  {
    name: 'readonly',
    description: '是否只读',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'disabled',
    description: '是否禁用',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'collapse-tags',
    description: '是否收缩隐藏多选值',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'size',
    description: '尺寸',
    type: 'string',
    value: 'large，small，mini',
    default: ''
  },
  {
    name: 'headers',
    description: '自定义请求头',
    type: 'object',
    value: '',
    default: ''
  }
]
export const events: DocumentEvent[] = [
  {
    name: 'change',
    description: '绑定值发生变化时触发',
    parameter: '当前值'
  },
  {
    name: 'check-change',
    description: '当选中状态发生变化时触发',
    parameter: '当前节点，checked'
  }
]

export const document: ElDocument = {
  attributes,
  events
}

export default document
