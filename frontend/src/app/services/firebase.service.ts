import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { environment } from '../../environments/environment';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  private messaging: any;
  public firebaseToken: string = ''; // Requisito 1

  constructor(private toastController: ToastController) {
    this.initializeFirebase();
  }

  private async initializeFirebase() {
    try {
      const app = initializeApp(environment.firebase);
      this.messaging = getMessaging(app);
      await this.setupNotifications();
    } catch (error) {
      console.error('Error inicializando Firebase:', error);
    }
  }

  async setupNotifications() {
    try {
      // Requisito 1: Obtener token de Firebase
      this.firebaseToken = await getToken(this.messaging, {
        vapidKey: 'TU_VAPID_KEY_AQUI' // Obtén esta key de Firebase Console
      });
      
      console.log('Firebase Token:', this.firebaseToken); // Requisito 1 cumplido
      
      // Escuchar notificaciones entrantes
      onMessage(this.messaging, (payload) => {
        console.log('Notificación recibida:', payload);
        this.showNotification(payload); // Requisito 2
      });
      
    } catch (error) {
      console.error('Error configurando notificaciones:', error);
    }
  }

  // Requisito 2: Toast para notificaciones entrantes
  async showNotification(payload: any) {
    const toast = await this.toastController.create({
      message: payload.notification?.title || 'Nueva notificación recibida',
      duration: 4000,
      position: 'top',
      color: 'primary',
      buttons: [
        {
          text: 'OK',
          role: 'cancel'
        }
      ]
    });
    await toast.present();
  }

  // Método para mostrar el token en la UI (opcional)
  getToken(): string {
    return this.firebaseToken;
  }
}