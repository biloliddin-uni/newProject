import Group from '../schema/group.schema.js';
import { BaseController } from './base.controller.js';

class GroupController extends BaseController {
  constructor() {
    super(Group, ['course', 'teacher']);
  }
}

export default new GroupController();
