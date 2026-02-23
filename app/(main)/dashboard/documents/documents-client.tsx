"use client"

import { useState } from "react"
import {
  FileText,
  Plus,
  Search,
  MoreHorizontal,
  Clock,
  Eye,
  ExternalLink,
  Pencil,
  Share2,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import { PageHeader } from "@/components/common/page-header"
import { EmptyState } from "@/components/common/empty-state"
import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// 문서 타입
interface Document {
  id: string
  title: string
  description: string
  status: "published" | "draft" | "archived"
  updatedAt: string
  views: number
}

const statusMap: Record<
  Document["status"],
  { label: string; variant: "default" | "secondary" | "outline" }
> = {
  published: { label: "게시됨", variant: "default" },
  draft: { label: "초안", variant: "secondary" },
  archived: { label: "보관됨", variant: "outline" },
}

// 문서 카드 컴포넌트
function DocumentCard({
  doc,
  onDelete,
}: {
  doc: Document
  onDelete: (id: string) => void
}) {
  const status = statusMap[doc.status]

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="space-y-1 min-w-0">
          <CardTitle className="text-base truncate">{doc.title}</CardTitle>
          <CardDescription className="line-clamp-2">
            {doc.description}
          </CardDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => toast.info(`"${doc.title}" 문서를 엽니다.`)}
            >
              <ExternalLink className="mr-2 size-4" />
              열기
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => toast.info(`"${doc.title}" 편집 모드로 전환합니다.`)}
            >
              <Pencil className="mr-2 size-4" />
              편집
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => toast.info(`"${doc.title}" 공유 링크가 복사되었습니다.`)}
            >
              <Share2 className="mr-2 size-4" />
              공유
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <ConfirmDialog
              title="문서 삭제"
              description={`"${doc.title}" 문서를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.`}
              confirmLabel="삭제"
              variant="destructive"
              onConfirm={() => onDelete(doc.id)}
            >
              <DropdownMenuItem
                onSelect={(e) => e.preventDefault()}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 size-4" />
                삭제
              </DropdownMenuItem>
            </ConfirmDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <Badge variant={status.variant}>{status.label}</Badge>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="size-3" />
              {doc.views}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {doc.updatedAt}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// 문서 목록 컴포넌트
function DocumentList({
  docs,
  onDelete,
  onOpenNewDialog,
}: {
  docs: Document[]
  onDelete: (id: string) => void
  onOpenNewDialog: () => void
}) {
  if (docs.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="문서가 없습니다"
        description="새 문서를 작성하여 팀과 지식을 공유하세요."
      >
        <Button onClick={onOpenNewDialog}>
          <Plus className="mr-2 size-4" />
          새 문서 작성
        </Button>
      </EmptyState>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {docs.map((doc) => (
        <DocumentCard key={doc.id} doc={doc} onDelete={onDelete} />
      ))}
    </div>
  )
}

// 새 문서 생성 버튼 컴포넌트
function NewDocumentButton({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (title: string, description: string) => void
}) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = () => {
    if (!title.trim()) {
      toast.error("문서 제목을 입력해주세요.")
      return
    }
    onSubmit(title, description)
    setTitle("")
    setDescription("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 size-4" />
          새 문서
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>새 문서 작성</DialogTitle>
          <DialogDescription>
            새로운 문서를 작성합니다. 제목과 설명을 입력해주세요.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="doc-title">제목</Label>
            <Input
              id="doc-title"
              placeholder="문서 제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="doc-description">설명</Label>
            <Textarea
              id="doc-description"
              placeholder="문서에 대한 간단한 설명을 입력하세요"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            취소
          </Button>
          <Button onClick={handleSubmit}>생성</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// 메인 클라이언트 컴포넌트
interface DocumentsClientProps {
  initialDocuments: Document[]
}

export function DocumentsClient({ initialDocuments }: DocumentsClientProps) {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments)
  const [searchQuery, setSearchQuery] = useState("")
  const [newDocDialogOpen, setNewDocDialogOpen] = useState(false)

  // 검색 필터링
  const filteredDocs = documents.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const publishedDocs = filteredDocs.filter((d) => d.status === "published")
  const draftDocs = filteredDocs.filter((d) => d.status === "draft")
  const archivedDocs = filteredDocs.filter((d) => d.status === "archived")

  // 문서 삭제
  const handleDelete = (id: string) => {
    const doc = documents.find((d) => d.id === id)
    setDocuments((prev) => prev.filter((d) => d.id !== id))
    toast.success(`"${doc?.title}" 문서가 삭제되었습니다.`)
  }

  // 새 문서 생성
  const handleCreateDocument = (title: string, description: string) => {
    const newDoc: Document = {
      id: crypto.randomUUID(),
      title,
      description: description || "설명이 없습니다.",
      status: "draft",
      updatedAt: new Date().toISOString().split("T")[0],
      views: 0,
    }
    setDocuments((prev) => [newDoc, ...prev])
    setNewDocDialogOpen(false)
    toast.success(`"${title}" 문서가 생성되었습니다.`)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="문서" description="문서를 작성하고 관리하세요.">
        <NewDocumentButton
          open={newDocDialogOpen}
          onOpenChange={setNewDocDialogOpen}
          onSubmit={handleCreateDocument}
        />
      </PageHeader>

      {/* 검색 */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="문서 검색..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* 탭별 문서 목록 */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">
            전체 ({filteredDocs.length})
          </TabsTrigger>
          <TabsTrigger value="published">
            게시됨 ({publishedDocs.length})
          </TabsTrigger>
          <TabsTrigger value="draft">
            초안 ({draftDocs.length})
          </TabsTrigger>
          <TabsTrigger value="archived">
            보관됨 ({archivedDocs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <DocumentList
            docs={filteredDocs}
            onDelete={handleDelete}
            onOpenNewDialog={() => setNewDocDialogOpen(true)}
          />
        </TabsContent>

        <TabsContent value="published" className="mt-6">
          <DocumentList
            docs={publishedDocs}
            onDelete={handleDelete}
            onOpenNewDialog={() => setNewDocDialogOpen(true)}
          />
        </TabsContent>

        <TabsContent value="draft" className="mt-6">
          <DocumentList
            docs={draftDocs}
            onDelete={handleDelete}
            onOpenNewDialog={() => setNewDocDialogOpen(true)}
          />
        </TabsContent>

        <TabsContent value="archived" className="mt-6">
          <DocumentList
            docs={archivedDocs}
            onDelete={handleDelete}
            onOpenNewDialog={() => setNewDocDialogOpen(true)}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
