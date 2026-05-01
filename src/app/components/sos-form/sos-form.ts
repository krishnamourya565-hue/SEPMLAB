import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sos-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './sos-form.html',
  styleUrl: './sos-form.css',
})
export class SosForm {


  // Initial form object
  request: any = {
    emergencyType: 'Medical',
    language: 'English'
  };

  submitSOS() {
    console.log('Sending Emergency Alert:', this.request);
    // This is where we will eventually call our Node.js API
    alert('SOS Sent! Help is on the way.');
  }

  // To address Problem #2 (Location/GPS)
  getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.request.location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        alert('Location Coordinates Captured!');
      });
    }
  }
}
