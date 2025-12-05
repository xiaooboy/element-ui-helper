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
    name: 'custom-class',
    description: '自定义类名',
    type: 'string',
    value: '',
    default: 'fks-user-transfer-dialog'
  },
  {
    name: 'params',
    description: '请求参数',
    type: '{orgno, postid, portalid}',
    value: '',
    default: ''
  },
  {
    name: 'username',
    description: '用户名字符串，多个以逗号隔开，通过.sync 同步',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'userfullname',
    description: '用户全名字符串，多个以逗号隔开，通过.sync 同步',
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
    name: 'show-all-user',
    description: '是否初始展示全部人员信息',
    type: 'boolean',
    value: 'true',
    default: 'false'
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
  },
  {
    name: 'multi-portal',
    description: '是否开启多门户',
    type: 'boolean',
    value: 'true',
    default: 'false'
  },
  {
    name: 'filter-logout',
    description: '查询数据时是否只查询激活人员',
    type: 'boolean',
    value: '',
    default: 'true'
  },
  {
    name: 'placeholder',
    description: '控制组件初始输入框提示词',
    type: 'string',
    value: '',
    default: ''
  },
  {
    name: 'portal-filter',
    description: '门户数据处理（对响应的 res.data 进行处理）',
    type: 'function',
    value: '',
    default: ''
  },
  {
    name: 'org-selector-props',
    description: '部门选择器自定义属性（参考部门选择器文档）',
    type: 'object',
    value: '',
    default: ''
  },
  {
    name: 'post-selector-props',
    description: '岗位选择器自定义属性（参考岗位选择器文档）',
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
  }
]

export const slots: DocumentSlot[] = [{ name: 'reference', description: '触发 Popconfirm 显示的 HTML 元素' }]

export const document: ElDocument = {
  attributes,
  events,
  slots
}

export default document
