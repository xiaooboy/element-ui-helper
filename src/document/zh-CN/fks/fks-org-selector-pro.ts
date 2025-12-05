import { DocumentScopedSlot, ElDocument } from '@/document'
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
    name: 'popper-class',
    description: '下拉框类名',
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
    description: '组织机构id字符串，多个以逗号隔开，通过.sync同步',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'dept-name',
    description: '组织机构名称字符串，多个以逗号隔开，通过.sync同步（只提供展示能力、赋值仅deptid生效）',
    type: 'string',
    value: '',
    default: ''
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
    name: 'select-all',
    description: '是否展示全选(与multiplelimit冲突、取消上限生效)',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'multi-portal',
    description: '是否开启多门户展示模式(若当前系统开启多门户、关闭仅展示当前门户)',
    type: 'boolean',
    value: '',
    default: ''
  },
  {
    name: 'extra-data-title',
    description: '外部数据分组名称',
    type: 'string',
    value: '',
    default: '外部数据'
  },
  {
    name: 'extra-data',
    description: '外部数据、传入外部可选项',
    type: '{ id: string; name: string }[]',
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
    name: 'dialog',
    description: '是否使用弹框',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'portal-filter',
    description: '门户数据处理方法',
    type: 'function',
    value: '',
    default: ''
  },
  {
    name: 'data-filter',
    description: '数据处理方法',
    type: 'function',
    value: '',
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
    parameter: '当前组织机构id'
  }
]
export const scopedSlots: DocumentScopedSlot[] = [{ name: 'reference', description: '触发 Popconfirm 显示的 HTML 元素，参数为 {popflag, selectedArray, triggerDialog}' }]

export const document: ElDocument = {
  attributes,
  events,
  scopedSlots
}

export default document
