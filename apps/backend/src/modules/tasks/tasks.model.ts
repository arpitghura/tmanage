import prisma from '@tmanage/prisma';

export const TasksModel = {
  getTeam: async (teamId: string) => {
    return prisma.team.findUnique({
      where: {
        id: teamId,
      },
    });
  },

  isOrganizationMember: async (organizationId: string, userId: string) => {
    return prisma.organizationMember.findUnique({
      where: {
        organizationId_userId: { organizationId, userId },
      },
      select: { id: true },
    });
  },

  create: async (
    title: string,
    description: string,
    userId: string,
    teamId: string | null,
    organizationId: string | null,
    dueDate?: Date | null,
  ) => {
    return prisma.task.create({
      data: {
        title,
        description,
        createdById: userId,
        teamId,
        organizationId,
        personalOwnerId: organizationId ? null : userId,
        dueDate,
      },
    });
  },

  update: async (
    taskId: string,
    title: string,
    description: string | null,
    status: string,
    assignedToId: string | null,
  ) => {
    return prisma.task.update({
      where: {
        id: taskId,
      },
      data: {
        title,
        description,
        status,
        assignedToId,
        updatedAt: new Date(),
      },
    });
  },

  delete: async (taskId: string) => {
    return prisma.task.delete({
      where: {
        id: taskId,
      },
    });
  },

  getAccessibleTask: async (taskId: string, userId: string) => {
    return prisma.task.findFirst({
      where: {
        id: taskId,
        OR: [
          { personalOwnerId: userId },
          { organization: { members: { some: { userId } } } },
        ],
      },
    });
  },
};
