export type FileType = 'pdf' | 'folder' | 'image' | 'zip' | 'doc'

export type Permission = 'Owner' | 'Editor' | 'Viewer' | 'View only' | 'View and download' | 'Viewer restricted' | 'Invitation sent'

export interface SharedUser {
  id: string
  name: string
  handle: string
  initials: string
  avatarColor?: string
  role?: string
  permission: Permission
  pending?: boolean
  external?: boolean
}

export interface CloudFile {
  id: string
  name: string
  type: FileType
  owner: string
  size: string | null
  dateModified: string
  sharedWith: SharedUser[]
  aiSummaryAvailable?: boolean
  aiTag?: string
}

export type SortField = 'name' | 'owner' | 'size' | 'dateModified'
export type SortDir   = 'asc' | 'desc'

export type TabView = 'all' | 'my-files' | 'shared'

export type DropdownAction = 'share' | 'move' | 'download' | 'rename' | 'delete' | 'ai-share' | 'duplicate' | 'copy-link' | 'comments' | 'activity'
