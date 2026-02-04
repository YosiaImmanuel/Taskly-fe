
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils";
import type { Task } from "@/types/task";
import { useState } from "react"

export default function Page() {

    const [tasks, seTasks] = useState<Task[]>([
        {
        id: '1',
        userId: 'u1',
        title: 'Complete project report',
        description: 'Finish the final report for the XYZ project by Friday.',
        label: 'Work',
        createdAt: new Date(),
        updatedAt: new Date(),
        },
        {
        id: '1',
        userId: 'u1',
        title: 'Complete project report',
        description: 'Finish the final report for the XYZ project by Friday.',
        label: 'Work',
        createdAt: new Date(),
        updatedAt: new Date(),
        },
    ]);

    
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">

                <Card className="@container/card m-16">
                    <CardHeader className="border-b flex flex-row">
                        <div>
                            <CardTitle>Task Lists</CardTitle>
                            <CardDescription>Your task lists</CardDescription>
                        </div>
                        <Button className="ml-auto my-auto">Add Task</Button>
                    </CardHeader>               
                    <CardContent>
                        <ul className="grid gap-3">
                            {tasks.map((task) => (
                                <li key={task.id} className="flex items-start gap-3">
                                    <Checkbox className="my-auto"/>
                                    <button className={cn("text-left flex-1 space-y-0.5")}>
                                    <h1 className={cn("font-medium")}>{task.title}</h1>
                                    <p className={cn("text-muted-foreground text-sm")}>{task.description}</p>
                                    </button>
                                </li>
                                ))}
                        </ul>
                    </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
