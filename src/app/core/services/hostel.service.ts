import { Injectable } from '@angular/core';
import { MockApiService } from './mock-api.service';
import { Student } from '../models/student.model';
import { Room } from '../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class HostelService {

  constructor(private mockApi: MockApiService) {}

  getStudents(): Student[] {
    return this.mockApi.students;
  }

  getRooms(): Room[] {
    return this.mockApi.rooms;
  }

  addStudent(student: Student) {
    student.id = this.mockApi.students.length + 1;
    this.mockApi.students.push(student);

    const room = this.mockApi.rooms.find(r => r.roomNumber === student.roomNumber);
    if (room) {
      room.occupied += 1;
    }
  }

  deleteStudent(id: number) {
    const index = this.mockApi.students.findIndex(s => s.id === id);

    if (index !== -1) {
      const student = this.mockApi.students[index];
      const room = this.mockApi.rooms.find(r => r.roomNumber === student.roomNumber);

      if (room && room.occupied > 0) {
        room.occupied -= 1;
      }

      this.mockApi.students.splice(index, 1);
    }
  }

  getAvailableRooms(sharingType: number, floor: number): Room[] {
    return this.mockApi.rooms.filter(
      room =>
        room.floor === floor &&
        room.sharingType === sharingType &&
        room.occupied < room.capacity
    );
  }
}