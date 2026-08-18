"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import {
  projects,
  tasks as initialTasks,
  activities as initialActivities,
  type Project,
  type Task,
  type Activity,
} from "../data/dashboard";

interface DashboardContextValue {
  projects: Project[];
  tasks: Task[];
  activities: Activity[];

  getProject: (
    projectId: string,
  ) => Project | undefined;

  getProjectTasks: (
    projectId: string,
  ) => Task[];

  getTask: (
    taskId: string,
  ) => Task | undefined;

  completeTask: (
    taskId: string,
  ) => void;
}

const DashboardContext =
  createContext<DashboardContextValue | null>(
    null,
  );

export function DashboardProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tasks, setTasks] =
    useState<Task[]>(initialTasks);

  const [activities, setActivities] =
    useState<Activity[]>(
      initialActivities,
    );

  const getProject = (
    projectId: string,
  ) => {
    return projects.find(
      (project) =>
        project.id === projectId,
    );
  };

  const getProjectTasks = (
    projectId: string,
  ) => {
    return tasks.filter(
      (task) =>
        task.projectId === projectId,
    );
  };

  const getTask = (
    taskId: string,
  ) => {
    return tasks.find(
      (task) =>
        task.id === taskId,
    );
  };

  const completeTask = (
    taskId: string,
  ) => {
    const currentTask =
      tasks.find(
        (task) =>
          task.id === taskId,
      );

    if (!currentTask) {
      return;
    }

    if (
      currentTask.status ===
      "Completed"
    ) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: "Completed",
            }
          : task,
      ),
    );

    const project =
      projects.find(
        (item) =>
          item.id ===
          currentTask.projectId,
      );

    setActivities((currentActivities) => [
      {
        id: `activity-${Date.now()}`,
        title: "Task completed",
        time: "Just now",
        project:
          project?.name ??
          currentTask.project,
      },
      ...currentActivities,
    ]);
  };

  return (
    <DashboardContext.Provider
      value={{
        projects,
        tasks,
        activities,
        getProject,
        getProjectTasks,
        getTask,
        completeTask,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context =
    useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboard must be used inside DashboardProvider",
    );
  }

  return context;
}