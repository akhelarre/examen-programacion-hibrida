import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';

import { CrearAvisoPage } from './crear-aviso.page';
import { AvisosService } from '../../services/avisos.service';

describe('CrearAvisoPage', () => {
  let fixture: ComponentFixture<CrearAvisoPage>;
  let component: CrearAvisoPage;
  const agregarAviso = vi.fn().mockResolvedValue({});

  beforeEach(async () => {
    agregarAviso.mockClear();
    await TestBed.configureTestingModule({
      imports: [CrearAvisoPage],
      providers: [
        provideRouter([]),
        provideIonicAngular(),
        { provide: AvisosService, useValue: { agregarAviso } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearAvisoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('el formulario inicia inválido', () => {
    expect(component.formularioAviso.invalid).toBe(true);
  });

  it('valida largo mínimo de título (5) y descripción (20)', () => {
    component.formularioAviso.setValue({ titulo: 'abc', descripcion: 'corta' });
    expect(component.formularioAviso.get('titulo')?.hasError('minlength')).toBe(true);
    expect(component.formularioAviso.get('descripcion')?.hasError('minlength')).toBe(true);
  });

  it('muestra mensajes de error al intentar guardar vacío y no guarda', async () => {
    await component.guardarPublicacion();
    fixture.detectChanges();

    const texto: string = fixture.nativeElement.textContent;
    expect(texto).toContain('El título de la publicación es obligatorio.');
    expect(texto).toContain('La descripción de la publicación es obligatoria.');
    expect(agregarAviso).not.toHaveBeenCalled();
  });

  it('guarda la publicación cuando el formulario es válido', async () => {
    component.formularioAviso.setValue({
      titulo: 'Perro encontrado',
      descripcion: 'Perro café encontrado cerca del colegio',
    });
    component.imagenCapturada = 'data:image/png;base64,AAA';

    await component.guardarPublicacion().catch(() => undefined);

    expect(agregarAviso).toHaveBeenCalledWith({
      titulo: 'Perro encontrado',
      descripcion: 'Perro café encontrado cerca del colegio',
      imagen: 'data:image/png;base64,AAA',
    });
  });
});
