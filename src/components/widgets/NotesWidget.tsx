import { useState } from 'react'
import { FileText, Save, History, Plus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export function NotesWidget() {
  const [note, setNote] = useState('')

  const handleSave = () => {
    if (!note.trim()) return
    toast.success('Note saved locally')
  }

  return (
    <Card className="p-6 rounded-2xl flex flex-col transition-all duration-300 hover:shadow-elegant border-white/10 glass dark:glass-dark">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Ideation</p>
          <h3 className="text-2xl font-display font-bold flex items-center gap-2">
            <FileText size={24} className="text-primary" />
            Quick Note
          </h3>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-secondary">
            <History size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-secondary">
            <Plus size={16} />
          </Button>
        </div>
      </div>

      <Textarea 
        placeholder="Draft your thoughts here..." 
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="flex-1 bg-secondary/30 border-none resize-none rounded-xl focus-visible:ring-primary p-4 min-h-[120px] mb-4 text-base font-medium"
      />

      <Button className="w-full rounded-xl shadow-elegant font-bold h-11" onClick={handleSave}>
        <Save className="mr-2 h-4 w-4" />
        Save Note
      </Button>
    </Card>
  )
}
