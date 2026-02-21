import Student from '../schema/student.schema.js';
import { BaseController } from './base.controller.js';

class StudentController extends BaseController {
  constructor() {
    super(Student, [
      {
        path: 'group',
        populate: [{ path: 'course' }, { path: 'teacher' }]
      }
    ]);
  }
}

export default new StudentController();
