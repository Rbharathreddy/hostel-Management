import { Component, OnInit } from '@angular/core';
import { HostelService } from '../../core/services/hostel.service';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.css']
})
export class RoomsComponent implements OnInit {

  rooms: any[] = [];

  constructor(private hostelService: HostelService) {}

  ngOnInit(): void {
    this.rooms = this.hostelService.getRooms();
  }
}
