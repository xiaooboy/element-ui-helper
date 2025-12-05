import { ElDocument } from '@/document'
import { DocumentAttribute } from '@/document'
import { DocumentSlot } from '@/document'

export const attributes: DocumentAttribute[] = [
  {
    name: 'label',
    description: '标签名称',
    type: 'string',
    value: '—',
    default: ''
  },
  {
    name: 'for-label',
    description: '标签与对应控件绑定',
    type: 'string',
    value: '—',
    default: ''
  }
]

export const slots: DocumentSlot[] = [{ name: '—', description: '内容' }]
export const document: ElDocument = {
  attributes,
  slots
}

export default document
