import { useState, useEffect } from 'react'
import { Plus, CheckCircle2, Circle, Trash2, ListTodo } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { blink } from '@/lib/blink'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface Task {
  id: string
  title: string
  completed: boolean
}

export function TasksWidget() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    try {
      const { data } = await blink.db.tasks.list({
        orderBy: { created_at: 'desc' }
      })
      setTasks(data || [])
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setIsLoading(false)
    }
  }

  async function addTask() {
    if (!newTask.trim()) return
    const id = Math.random().toString(36).substr(2, 9)
    const task = { id, title: newTask, completed: false }
    
    // Optimistic update
    setTasks([task, ...tasks])
    setNewTask('')

    try {
      await blink.db.tasks.create(task)
      toast.success('Task added')
    } catch (error) {
      toast.error('Failed to add task')
      fetchTasks()
    }
  }

  async function toggleTask(id: string, completed: boolean) {
    // Optimistic update
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !completed } : t))

    try {
      await blink.db.tasks.update({ id }, { completed: !completed })
    } catch (error) {
      toast.error('Failed to update task')
      fetchTasks()
    }
  }

  async function deleteTask(id: string) {
    // Optimistic update
    setTasks(tasks.filter(t => t.id !== id))

    try {
      await blink.db.tasks.delete({ id })
      toast.success('Task deleted')
    } catch (error) {
      toast.error('Failed to delete task')
      fetchTasks()
    }
  }

  return (
    <Card className="p-6 rounded-2xl flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-elegant border-white/10 glass dark:glass-dark">
      <div className="flex justify-between items-center mb-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Productivity</p>
          <h3 className="text-2xl font-display font-bold flex items-center gap-2">
            <ListTodo size={24} className="text-primary" />
            Tasks
          </h3>
        </div>
        <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">
          {tasks.filter(t => !t.completed).length} pending
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <Input 
          placeholder="What needs to be done?" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          className="bg-secondary/50 border-none rounded-xl focus-visible:ring-primary"
        />
        <Button size="icon" className="rounded-xl shadow-elegant shrink-0" onClick={addTask}>
          <Plus size={20} />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-14 bg-secondary/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-2 opacity-50 py-12">
            <CheckCircle2 size={48} />
            <p className="font-medium">All caught up!</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task.id} 
              className={cn(
                "group flex items-center justify-between p-4 rounded-xl transition-all duration-300",
                task.completed ? "bg-secondary/20 grayscale opacity-60" : "bg-secondary/50 hover:bg-secondary hover:shadow-sm"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button onClick={() => toggleTask(task.id, task.completed)} className="transition-transform active:scale-90 shrink-0">
                  {task.completed ? (
                    <CheckCircle2 className="text-primary" size={22} />
                  ) : (
                    <Circle className="text-muted-foreground group-hover:text-primary transition-colors" size={22} />
                  )}
                </button>
                <span className={cn(
                  "font-medium truncate transition-all",
                  task.completed && "line-through text-muted-foreground"
                )}>
                  {task.title}
                </span>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="opacity-0 group-hover:opacity-100 h-8 w-8 rounded-lg text-destructive hover:bg-destructive/10 transition-all shrink-0"
                onClick={() => deleteTask(task.id)}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
