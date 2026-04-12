import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics } from '@capacitor/haptics';

@Injectable({ providedIn: 'root' })
export class AlarmService {

  async schedule(task: any) {
    await LocalNotifications.requestPermissions();

    await LocalNotifications.schedule({
      notifications: [
        {
          id: task.id,
          title: 'Task Alarm',
          body: task.title,
          schedule: { at: new Date(task.dateTime) }
        }
      ]
    });

    const delay = new Date(task.dateTime).getTime() - Date.now();

    if (delay > 0) {
      setTimeout(async () => {
        await Haptics.vibrate();
      }, delay);
    }

    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        setTimeout(() => {
          new Notification('Task Alarm', { body: task.title });
        }, Math.max(delay, 0));
      }
    }
  }
}