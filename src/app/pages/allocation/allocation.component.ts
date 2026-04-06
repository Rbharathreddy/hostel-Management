import { Component, OnInit } from '@angular/core';
import { HostelService } from '../../core/services/hostel.service';

@Component({
  selector: 'app-allocation',
  templateUrl: './allocation.component.html',
  styleUrls: ['./allocation.component.css']
})
export class AllocationComponent implements OnInit {

  student = {
    name: '',
    mobile: '',
    gender: '',
    joiningDate: '',
    floor: 1,
    roomNumber: '',
    sharingType: 2,
    bedNumber: 1,
    status: 'Active'
  };

  availableRooms: any[] = [];
  successMessage = '';

  constructor(private hostelService: HostelService) {}

  ngOnInit(): void {
    this.loadAvailableRooms();
  }

  loadAvailableRooms() {
    this.availableRooms = this.hostelService.getAvailableRooms(
      this.student.sharingType,
      this.student.floor
    );
  }

  onSelectionChange() {
    this.student.roomNumber = '';
    this.loadAvailableRooms();
  }

  allocateStudent() {
    if (!this.student.name || !this.student.mobile || !this.student.roomNumber) {
      alert('Please fill all required fields');
      return;
    }

    const selectedRoom = this.availableRooms.find(r => r.roomNumber === this.student.roomNumber);

    if (!selectedRoom) {
      alert('No room selected');
      return;
    }

    this.student.bedNumber = selectedRoom.occupied + 1;

    this.hostelService.addStudent({ ...this.student, id: 0 });

    this.successMessage = 'Student allocated successfully';

    this.student = {
      name: '',
      mobile: '',
      gender: '',
      joiningDate: '',
      floor: 1,
      roomNumber: '',
      sharingType: 2,
      bedNumber: 1,
      status: 'Active'
    };

    this.loadAvailableRooms();
  }
}