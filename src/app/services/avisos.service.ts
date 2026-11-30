import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../models/aviso.model';

/**
 * Servicio singleton (providedIn: 'root') que centraliza la lógica de negocio
 * y el acceso a datos de los avisos (persistidos con Capacitor Preferences).
 */
@Injectable({
  providedIn: 'root',
})
export class AvisosService {
  private readonly STORAGE_KEY = 'peor_es_nada_avisos';

  /** Obtiene todos los avisos ordenados del más reciente al más antiguo. */
  async obtenerAvisos(): Promise<Aviso[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    if (!value) {
      return [];
    }

    try {
      const avisos = (JSON.parse(value) as Aviso[]).map((aviso) => ({
        ...aviso,
        id: String(aviso.id), // normaliza ids antiguos guardados como número
      }));
      return this.ordenarPorFechaDesc(avisos);
    } catch {
      return [];
    }
  }

  /**
   * Agrega un nuevo aviso. El id único y la fecha se asignan automáticamente,
   * por lo que el usuario no debe ingresarlos manualmente.
   */
  async agregarAviso(nuevo: Omit<Aviso, 'id' | 'fecha'>): Promise<Aviso> {
    const avisos = await this.obtenerAvisos();
    const avisoCreado: Aviso = {
      id: Date.now().toString(),
      titulo: nuevo.titulo.trim(),
      descripcion: nuevo.descripcion.trim(),
      fecha: new Date().toISOString(),
      imagen: nuevo.imagen,
    };

    // Inserta la nueva publicación al inicio del listado
    avisos.unshift(avisoCreado);
    await this.guardarAvisos(avisos);
    return avisoCreado;
  }

  /** Elimina un aviso por su id y retorna la colección actualizada. */
  async eliminarAviso(id: string): Promise<Aviso[]> {
    const avisos = await this.obtenerAvisos();
    // Nueva colección excluyendo el aviso eliminado por su id
    const actualizados = avisos.filter((aviso) => aviso.id !== id);
    await this.guardarAvisos(actualizados);
    return actualizados;
  }

  /** Ordena cronológicamente: del más reciente al más antiguo. */
  private ordenarPorFechaDesc(avisos: Aviso[]): Aviso[] {
    return avisos.sort(
      (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
  }

  private async guardarAvisos(avisos: Aviso[]): Promise<void> {
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(avisos),
    });
  }
}
