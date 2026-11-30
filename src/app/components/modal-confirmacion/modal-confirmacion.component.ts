import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonFooter,
  IonIcon,
  ModalController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { warningOutline, closeOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-modal-confirmacion',
  templateUrl: './modal-confirmacion.component.html',
  styleUrls: ['./modal-confirmacion.component.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonFooter,
    IonIcon,
  ],
})
export class ModalConfirmacionComponent {
  /** Título del aviso a eliminar, enviado desde HomePage vía componentProps. */
  @Input() tituloAviso = '';

  private readonly modalCtrl = inject(ModalController);

  constructor() {
    addIcons({ warningOutline, closeOutline, trashOutline });
  }

  /** Cierra el modal sin eliminar (role: 'cancel'). */
  cancelar(): Promise<boolean> {
    return this.modalCtrl.dismiss(false, 'cancel');
  }

  /** Cierra el modal confirmando la eliminación (role: 'confirm'). */
  confirmarEliminacion(): Promise<boolean> {
    return this.modalCtrl.dismiss(true, 'confirm');
  }
}
