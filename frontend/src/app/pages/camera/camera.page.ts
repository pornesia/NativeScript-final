import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Share } from '@capacitor/share';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.page.html',
  styleUrls: ['./camera.page.scss'],
})
export class CameraPage {

  capturedImage: string | undefined;
  shareTextContent: string = '¡Mira esta increíble aplicación de libros que estoy usando! 📚 Descubre nuevos libros y organiza tus favoritos. #MyTaskThree #Libros';

  constructor(private toastController: ToastController) {}

  // Requisito 5: Tomar fotografía con la cámara
  async takePicture() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      this.capturedImage = image.webPath;
      
      const toast = await this.toastController.create({
        message: '¡Foto tomada exitosamente!',
        duration: 2000,
        position: 'bottom'
      });
      await toast.present();
      
    } catch (error) {
      console.error('Error tomando foto:', error);
      const toast = await this.toastController.create({
        message: 'Error al tomar la foto',
        duration: 3000,
        position: 'bottom',
        color: 'danger'
      });
      await toast.present();
    }
  }

  // Requisito 3: Compartir contenido de tipo texto
  async shareText() {
    try {
      await Share.share({
        title: 'MyTask Three - App de Libros',
        text: this.shareTextContent,
        url: 'https://github.com/faiersanty/mytask.three',
        dialogTitle: 'Compartir aplicación'
      });
    } catch (error) {
      console.error('Error compartiendo texto:', error);
    }
  }

  // Requisitos 4 y 6: Compartir contenido de tipo imagen
  async shareImage() {
    if (!this.capturedImage) {
      const toast = await this.toastController.create({
        message: 'Primero toma una foto para compartir',
        duration: 3000,
        position: 'bottom',
        color: 'warning'
      });
      await toast.present();
      return;
    }

    try {
      await Share.share({
        title: 'Foto desde MyTask Three',
        text: '¡Mira esta foto que tomé con mi aplicación de libros!',
        url: this.capturedImage, // Requisito 6: Imagen compartible
        dialogTitle: 'Compartir foto'
      });
    } catch (error) {
      console.error('Error compartiendo imagen:', error);
    }
  }

  // Limpiar imagen
  clearImage() {
    this.capturedImage = undefined;
  }
}