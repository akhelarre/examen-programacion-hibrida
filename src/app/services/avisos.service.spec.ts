import { TestBed } from '@angular/core/testing';
import { Preferences } from '@capacitor/preferences';

import { AvisosService } from './avisos.service';

describe('AvisosService', () => {
  let service: AvisosService;

  beforeEach(async () => {
    await Preferences.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvisosService);
  });

  it('retorna una lista vacía cuando no hay datos guardados', async () => {
    expect(await service.obtenerAvisos()).toEqual([]);
  });

  it('crea un aviso, recorta espacios y lo persiste primero en la lista', async () => {
    await service.agregarAviso({ titulo: 'Primero', descripcion: 'Descripción del primer aviso' });
    const creado = await service.agregarAviso({
      titulo: '  Segundo aviso  ',
      descripcion: '  Descripción del segundo aviso  ',
    });

    expect(creado.titulo).toBe('Segundo aviso');
    expect(creado.descripcion).toBe('Descripción del segundo aviso');
    expect(creado.fecha).toBeTruthy();
    expect(typeof creado.id).toBe('string');

    const avisos = await service.obtenerAvisos();
    expect(avisos.length).toBe(2);
    expect(avisos[0].titulo).toBe('Segundo aviso');
  });

  it('elimina un aviso por id', async () => {
    const aviso = await service.agregarAviso({ titulo: 'Eliminar', descripcion: 'Aviso que será eliminado' });
    const restantes = await service.eliminarAviso(aviso.id);

    expect(restantes).toEqual([]);
    expect(await service.obtenerAvisos()).toEqual([]);
  });

  it('retorna una lista vacía si los datos guardados están corruptos', async () => {
    await Preferences.set({ key: 'peor_es_nada_avisos', value: '{no-es-json' });
    expect(await service.obtenerAvisos()).toEqual([]);
  });
});
