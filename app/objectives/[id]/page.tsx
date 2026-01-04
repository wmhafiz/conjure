import { AppShell } from "@/components/app-shell"
import { ObjectiveDetail } from "@/components/objective-detail"

export default async function ObjectiveDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <AppShell>
      <ObjectiveDetail id={id} />
    </AppShell>
  )
}
