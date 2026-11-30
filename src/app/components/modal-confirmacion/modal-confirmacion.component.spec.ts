import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalController, provideIonicAngular } from '@ionic/angular';

import { ModalConfirmacionComponent } from './modal-confirmacion.component';

describe('ModalConfirmacionComponent', () => {
  let fixture: ComponentFixture<ModalConfirmacionComponent>;
  let component: ModalConfirmacionComponent;
  const dismiss = vi.fn().mockResolvedValue(true);

  beforeEach(async () => {
    dismiss.mockClear();
    await TestBed.configureTestingModule({
      imports: [ModalConfirmacionComponent],
      providers: [provideIonicAngular(), { provide: ModalController, useValue: { dismiss } }],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalConfirmacionComponent);
    component = fixture.componentInstance;
    component.tituloAviso = 'Aviso de prueba';
    fixture.detectChanges();
  });

  it('muestra el título del aviso a eliminar', () => {
    expect(fixture.nativeElement.textContent).toContain('Aviso de prueba');
  });

  it('cierra con rol confirm al confirmar', async () => {
    await component.confirmarEliminacion();
    expect(dismiss).toHaveBeenCalledWith(true, 'confirm');
  });

  it('cierra con rol cancel al cancelar', async () => {
    await component.cancelar();
    expect(dismiss).toHaveBeenCalledWith(false, 'cancel');
  });
});
