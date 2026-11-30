import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular';

import { TarjetaAvisoComponent } from './tarjeta-aviso.component';
import { Aviso } from '../../models/aviso.model';

describe('TarjetaAvisoComponent', () => {
  let fixture: ComponentFixture<TarjetaAvisoComponent>;
  let component: TarjetaAvisoComponent;

  const aviso: Aviso = {
    id: '1',
    titulo: 'Bicicleta perdida',
    descripcion: 'Se perdió una bicicleta roja en la plaza',
    fecha: '2026-11-25T12:00:00.000Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaAvisoComponent],
      providers: [provideIonicAngular()],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaAvisoComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('aviso', aviso);
    fixture.detectChanges();
  });

  it('muestra título, descripción y fecha formateada', () => {
    const texto: string = fixture.nativeElement.textContent;
    expect(texto).toContain('Bicicleta perdida');
    expect(texto).toContain('Se perdió una bicicleta roja en la plaza');
    expect(texto).toContain('2026-11-25');
  });

  it('emite el aviso al presionar eliminar (@Output)', () => {
    const emitidos: Aviso[] = [];
    component.solicitarEliminar.subscribe((a) => emitidos.push(a));

    const boton: HTMLElement = fixture.nativeElement.querySelector('ion-button');
    boton.click();

    expect(emitidos).toEqual([aviso]);
  });
});
