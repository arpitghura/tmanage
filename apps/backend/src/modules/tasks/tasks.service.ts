import { BadRequestError, ForbiddenError, NotFoundError } from '../../core/ApiError';
import { TasksModel } from './tasks.model';

export class TaskService {
  async createTask(
    title: string,
    description: string,
    userId: string,
    requestedTeamId?: string | null,
    requestedOrganizationId?: string | null,
    dueDate?: string | null,
  ) {
    const teamId = requestedTeamId && requestedTeamId !== 'null' ? requestedTeamId : null;
    let organizationId = requestedOrganizationId && requestedOrganizationId !== 'null' ? requestedOrganizationId : null;

    if (teamId) {
      const team = await TasksModel.getTeam(teamId);
      if (!team || (organizationId && team.organizationId !== organizationId)) {
        throw new NotFoundError('Team does not exist in the selected organization');
      }
      organizationId = team.organizationId;
    }

    if (organizationId) {
      const membership = await TasksModel.isOrganizationMember(organizationId, userId);
      if (!membership) throw new ForbiddenError('You are not a member of this organization');
    }

    const parsedDueDate = dueDate ? new Date(dueDate) : null;
    if (parsedDueDate && Number.isNaN(parsedDueDate.getTime())) {
      throw new BadRequestError('Due date is invalid');
    }

    return TasksModel.create(title, description, userId, teamId, organizationId, parsedDueDate);
  }

  async fetchTaskDetailById(taskId: string, userId: string) {
    const result = await TasksModel.getAccessibleTask(taskId, userId);
    if (!result) throw new NotFoundError('Task does not exist');
    return result;
  }

  async updateTaskDetail(
    taskId: string,
    userId: string,
    title?: string,
    description?: string,
    status?: string,
    assignee?: string | null,
  ) {
    const task = await TasksModel.getAccessibleTask(taskId, userId);
    if (!task) throw new NotFoundError('Task does not exist');

    const normalizedAssignee = assignee === '' ? null : assignee;
    if (normalizedAssignee) {
      if (task.personalOwnerId && normalizedAssignee !== task.personalOwnerId) {
        throw new ForbiddenError('Personal tasks can only be assigned to their owner');
      }
      if (task.organizationId && !(await TasksModel.isOrganizationMember(task.organizationId, normalizedAssignee))) {
        throw new ForbiddenError('Assignee must be a member of the task organization');
      }
    }

    return TasksModel.update(
      taskId,
      title ?? task.title,
      description ?? task.description,
      status ?? task.status,
      assignee === undefined ? task.assignedToId : normalizedAssignee ?? null,
    );
  }
}
