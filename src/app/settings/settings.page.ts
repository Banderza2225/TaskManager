import { Component } from '@angular/core';
import { AlarmService } from '../service/alarm.service';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  imports: [IonicModule, CommonModule]
})
export class SettingsPage {

  constructor(private alarm: AlarmService) {}

  test() {
    this.alarm.schedule({
      id: 999,
      title: 'Test Alarm',
      dateTime: new Date(Date.now() + 3000).toISOString()
    });
  }
}