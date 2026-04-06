import { Component, OnInit } from '@angular/core';
import { HostelService } from '../../core/services/hostel.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalStudents = 0;
  totalRooms = 0;
  availableRooms = 0;
  occupiedRooms = 0;

  constructor(private hostelService: HostelService) {}

  ngOnInit(): void {
    const students = this.hostelService.getStudents();
    const rooms = this.hostelService.getRooms();

    this.totalStudents = students.length;
    this.totalRooms = rooms.length;
    this.availableRooms = rooms.filter(r => r.occupied < r.capacity).length;
    this.occupiedRooms = rooms.filter(r => r.occupied >= r.capacity).length;
  }
}