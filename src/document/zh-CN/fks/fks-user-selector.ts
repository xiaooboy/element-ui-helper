import { ElDocument } from '@/document'
import { DocumentAttribute } from '@/document'
import { DocumentEvent } from '@/document'
import { DocumentSlot } from '@/document'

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
    description: '部门及员工数据请求服务器地址+端口',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'url-path',
    description: '请求路径',
    type: 'string',
    value: '',
    default: '/sys-user/users/search'
  },
  {
    name: 'org-path',
    description: '部门框请求路径',
    type: 'string',
    value: '',
    default: '/sys-user/org/tree'
  },
  {
    name: 'custom-class',
    description: '自定义类名',
    type: 'string',
    value: '',
    default: 'fks-user-transfer-dialog'
  },
  {
    name: 'params',
    description: '请求参数',
    type: 'object',
    value: '',
    default: ''
  },
  {
    name: 'org-params',
    description: '部门框请求参数',
    type: 'object',
    value: '',
    default: ''
  },
  {
    name: 'username',
    description: '用户名字符串，多个以逗号隔开，通过.sync同步',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'userfullname',
    description: '用户全名字符串，多个以逗号隔开，通过.sync同步',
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
    name: 'recent-user',
    description: '是否展示最近添加页',
    type: 'boolean',
    value: 'false',
    default: 'true'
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
  },
  {
    name: 'multi-portal',
    description: '内部部门选择器是否开启多门户展示模式（仅展示含有部门树的门户标签页）',
    type: 'boolean',
    value: '',
    default: ''
  },
  {
    name: 'multi-index',
    description: '内部部门选择器选择多门户模式下展示的标签页（默认展示全部）',
    type: 'array',
    value: '',
    default: ''
  },
  {
    name: 'filter-logout',
    description: '查询数据时是否只查询激活人员',
    type: 'boolean',
    value: '',
    default: 'true'
  },
  {
    name: 'init-select',
    description: '控制是否初始选中部门',
    type: 'boolean',
    value: '',
    default: 'false'
  },
  {
    name: 'placeholder',
    description: '控制组件初始输入框提示词',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'layout',
    description: '控制部门及角色选择的显隐',
    type: 'string',
    value: '',
    default: 'branch,role'
  },
  {
    name: 'role-fixed',
    description: '是否固定初始角色',
    type: 'boolean',
    value: '',
    default: 'false'
  }
]
export const events: DocumentEvent[] = [
  {
    name: 'change',
    description: '绑定值发生变化时触发',
    parameter: '当前值'
  }
]

export const slots: DocumentSlot[] = [{ name: 'reference', description: '触发 Popconfirm 显示的 HTML 元素' }]

export const document: ElDocument = {
  attributes,
  events,
  slots
}

export default document
