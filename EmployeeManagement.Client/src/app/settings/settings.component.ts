import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {

  name: string = 'Tremaine Charles';

  email: string = 'admin@email.com';

  role: string = 'Administrator';

  company: string = 'Employee Management System';

  language: string = 'English';

  emailNotifications: boolean = true;

  employeeUpdates: boolean = true;

  reportAlerts: boolean = false;


  ngOnInit(): void {

    const savedSettings =
      localStorage.getItem('employeeManagementSettings');

    if (savedSettings) {

      const settings = JSON.parse(savedSettings);

      this.name =
        settings.name ?? this.name;

      this.email =
        settings.email ?? this.email;

      this.role =
        settings.role ?? this.role;

      this.company =
        settings.company ?? this.company;

      this.language =
        settings.language ?? this.language;

      this.emailNotifications =
        settings.emailNotifications ??
        this.emailNotifications;

      this.employeeUpdates =
        settings.employeeUpdates ??
        this.employeeUpdates;

      this.reportAlerts =
        settings.reportAlerts ??
        this.reportAlerts;

    }

  }


  saveChanges(): void {

    const settings = {

      name: this.name,

      email: this.email,

      role: this.role,

      company: this.company,

      language: this.language,

      emailNotifications:
        this.emailNotifications,

      employeeUpdates:
        this.employeeUpdates,

      reportAlerts:
        this.reportAlerts

    };


    localStorage.setItem(

      'employeeManagementSettings',

      JSON.stringify(settings)

    );


    alert('Settings saved successfully!');

  }

}