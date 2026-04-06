import { Component, OnInit } from '@angular/core';
import { HostelService } from '../../core/services/hostel.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent implements OnInit {

  students: any[] = [];

  constructor(private hostelService: HostelService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.students = this.hostelService.getStudents();
  }

  deleteStudent(id: number) {
    this.hostelService.deleteStudent(id);
    this.loadStudents();
  }
}