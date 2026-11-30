import App from './app';
import { env } from './env';
import { SecurityController } from './controllers/security/security.controller';
import { AuthController } from './controllers/auth/auth.controller';
import { TasksController } from './controllers/tasks/tasks.controller';
import { UserController } from './controllers/user/user.controller';
import { OrganisationController } from './controllers/org/organization.controller';
import { TeamController } from './controllers/team/team.controller';

export const app = new App(
  [
    //new SecurityController(),
    new AuthController(),
    new TasksController(),
    new UserController(),
    new OrganisationController(),
    new TeamController(),
  ],
  env.port
);

export default app.app;

// Keep the standalone listener for local development. Vercel imports the
// default Express application and manages the request listener itself.
if (require.main === module) {
  void app.listen();
}
