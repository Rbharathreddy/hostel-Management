
import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';
import { Room } from '../models/room.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MockApiService {

  users: User[] = [
    { id: 1, username: 'admin', password: '1234', role: 'admin' },
    { id: 2, username: 'supervisor', password: '1234', role: 'supervisor' }
  ];

  rooms: Room[] = [
    { id: 1, floor: 1, roomNumber: '101', sharingType: 2, capacity: 2, occupied: 1 },
    { id: 2, floor: 1, roomNumber: '102', sharingType: 3, capacity: 3, occupied: 2 },
    { id: 3, floor: 2, roomNumber: '201', sharingType: 4, capacity: 4, occupied: 1 },
    { id: 4, floor: 2, roomNumber: '202', sharingType: 2, capacity: 2, occupied: 0 },
    { id: 5, floor: 3, roomNumber: '301', sharingType: 3, capacity: 3, occupied: 1 }
  ];

  students: Student[] = [
    {
      id: 1,
      name: 'Rahul',
      mobile: '9876543210',
      gender: 'Male',
      joiningDate: '2026-04-01',
      floor: 1,
      roomNumber: '101',
      sharingType: 2,
      bedNumber: 1,
      status: 'Active'
    }
  ];
}