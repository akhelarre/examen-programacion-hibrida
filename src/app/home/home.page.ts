import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonFab,
  IonFabButton,
  IonIcon,
  IonButton,
  ModalController,
  ViewWillEnter,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add, megaphoneOutline } from 'ionicons/icons';
import { Aviso } from '../models/aviso.model';
import { AvisosService } from '../services/avisos.service';
import { TarjetaAvisoComponent } from '../components/tarjeta-aviso/tarjeta-aviso.component';
import { ModalConfirmacionComponent } from '../components/modal-confirmacion/modal-confirmacion.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonFab,
    IonFabButton,
    IonIcon,
    IonButton,
    TarjetaAvisoComponent,
  ],
})
export class HomePage implements OnInit, ViewWillEnter {
  avisos: Aviso[] = [];

  private readonly avisosService = inject(AvisosService);
  private readonly modalCtrl = inject(ModalController);

  constructor() {
    addIcons({ add, megaphoneOutline });
  }

  async ngOnInit(): Promise<void> {
    await this.cargarAvisos();
  }

  async ionViewWillEnter(): Promise<void> {
    await this.cargarAvisos();
  }

  async cargarAvisos(): Promise<void> {
    this.avisos = await this.avisosService.obtenerAvisos();
  }

  trackById(_index: number, aviso: Aviso): string {
    return aviso.id;
  }

  /** Recibe el aviso emitido por TarjetaAvisoComponent y abre el modal de confirmación. */
  async abrirModalConfirmacion(aviso: Aviso): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: ModalConfirmacionComponent,
      componentProps: {
        tituloAviso: aviso.titulo,
      },
    });

    await modal.present();

    const { data, role } = await modal.onWillDismiss<boolean>();
    if (role === 'confirm' && data) {
      await this.avisosService.eliminarAviso(aviso.id);
      // Actualiza la vista generando una nueva colección sin el aviso eliminado
      this.avisos = this.avisos.filter((item) => item.id !== aviso.id);
    }
  }
}
