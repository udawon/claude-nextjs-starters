import type { Metadata } from "next"
import { DocumentsClient } from "./documents-client"

export const metadata: Metadata = {
  title: "문서",
}

// 문서 샘플 데이터
const documents = [
  {
    id: "1",
    title: "프로젝트 기획서",
    description: "2024년 신규 프로젝트 기획 문서입니다.",
    status: "published" as const,
    updatedAt: "2024-12-15",
    views: 128,
  },
  {
    id: "2",
    title: "API 설계 문서",
    description: "RESTful API 엔드포인트 설계 및 명세서입니다.",
    status: "published" as const,
    updatedAt: "2024-12-10",
    views: 89,
  },
  {
    id: "3",
    title: "UI/UX 가이드라인",
    description: "디자인 시스템 및 컴포넌트 사용 가이드입니다.",
    status: "draft" as const,
    updatedAt: "2024-12-08",
    views: 45,
  },
  {
    id: "4",
    title: "배포 프로세스 매뉴얼",
    description: "CI/CD 파이프라인 및 배포 절차 안내입니다.",
    status: "published" as const,
    updatedAt: "2024-11-30",
    views: 234,
  },
  {
    id: "5",
    title: "회의록 - 12월 정기회의",
    description: "월간 정기회의 논의 사항 및 결정 내용입니다.",
    status: "archived" as const,
    updatedAt: "2024-12-01",
    views: 67,
  },
  {
    id: "6",
    title: "테스트 전략 문서",
    description: "단위 테스트 및 통합 테스트 전략 수립 문서입니다.",
    status: "draft" as const,
    updatedAt: "2024-12-18",
    views: 12,
  },
]

export default function DocumentsPage() {
  return <DocumentsClient initialDocuments={documents} />
}
