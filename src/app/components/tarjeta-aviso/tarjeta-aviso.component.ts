import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonItem,
  IonThumbnail,
  IonImg,
  IonLabel,
  IonButton,
  IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline, imageOutline } from 'ionicons/icons';
import { Aviso } from '../../models/aviso.model';

@Component({
  selector: 'app-tarjeta-aviso',
  templateUrl: './tarjeta-aviso.component.html',
  styleUrls: ['./tarjeta-aviso.component.scss'],
  imports: [
    CommonModule,
    IonItem,
    IonThumbnail,
    IonImg,
    IonLabel,
    IonButton,
    IonIcon,
  ],
})
export class TarjetaAvisoComponent {
  /** Dato recibido desde el padre (HomePage) mediante [aviso]="itemAviso". */
  @Input({ required: true }) aviso!: Aviso;
  /** Evento emitido hacia el padre, capturado con (solicitarEliminar)="abrirModalConfirmacion($event)". */
  @Output() solicitarEliminar = new EventEmitter<Aviso>();

  constructor() {
    addIcons({ trashOutline, imageOutline });
  }

  /** Captura el click en la papelera y emite el aviso hacia el componente padre. */
  onEliminarClick(): void {
    this.solicitarEliminar.emit(this.aviso);
  }
}
