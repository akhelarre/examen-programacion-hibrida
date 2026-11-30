import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonIcon,
  IonImg,
  IonText,
  ToastController,
} from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { cameraOutline, saveOutline, trashOutline } from 'ionicons/icons';
import { AvisosService } from '../../services/avisos.service';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    IonIcon,
    IonImg,
    IonText,
  ],
})
export class CrearAvisoPage {
  private readonly fb = inject(FormBuilder);
  private readonly avisosService = inject(AvisosService);
  private readonly router = inject(Router);
  private readonly toastCtrl = inject(ToastController);

  formularioAviso: FormGroup;

  imagenCapturada?: string;
  intentoEnvio = false;

  constructor() {
    this.formularioAviso = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]],
    });
    addIcons({ cameraOutline, saveOutline, trashOutline });
  }

  mostrarError(campo: 'titulo' | 'descripcion', error: string): boolean {
    const control = this.formularioAviso.get(campo);
    if (!control) {
      return false;
    }
    return (
      control.hasError(error) &&
      (control.dirty || control.touched || this.intentoEnvio)
    );
  }

  async capturarFotografia(): Promise<void> {
    try {
      const foto = await Camera.getPhoto({
        quality: 85,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });
      this.imagenCapturada = foto.dataUrl;
    } catch {
      // Captura cancelada por el usuario
    }
  }

  quitarFotografia(): void {
    this.imagenCapturada = undefined;
  }

  async guardarPublicacion(): Promise<void> {
    this.intentoEnvio = true;

    if (this.formularioAviso.invalid) {
      this.formularioAviso.markAllAsTouched();
      return;
    }

    const { titulo, descripcion } = this.formularioAviso.value as {
      titulo: string;
      descripcion: string;
    };

    await this.avisosService.agregarAviso({
      titulo,
      descripcion,
      imagen: this.imagenCapturada,
    });

    this.formularioAviso.reset();
    this.imagenCapturada = undefined;
    this.intentoEnvio = false;

    const toast = await this.toastCtrl.create({
      message: 'Publicación registrada correctamente.',
      duration: 2000,
      color: 'success',
      position: 'bottom',
    });
    await toast.present();

    await this.router.navigate(['/home']);
  }
}
