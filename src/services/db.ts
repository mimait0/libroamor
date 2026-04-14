import { supabase } from '../lib/supabaseClient';
import { type BookPageData } from '../components/BookViewer';

// Nombre del bucket que crearemos en Supabase
const BUCKET_NAME = 'libro-imagenes';

// Obtiene todas las páginas ordenadas por fecha de creación (para que el libro esté ordenado).
export async function getPages(): Promise<BookPageData[]> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error obteniendo páginas:', error);
    return [];
  }

  return data.map(item => ({
    id: item.id.toString(),
    title: item.title,
    description: item.description,
    date: item.date,
    imageUrl: item.image_url
  }));
}

// Sube la imagen y añade los metadatos a la tabla pages
export async function uploadNewPage(file: File, pageData: Omit<BookPageData, 'id' | 'imageUrl'>): Promise<BookPageData | null> {
  // 1. Crear nombre de archivo único
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

  // 2. Subir imagen a Storage
  const { error: uploadError, data: uploadData } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file);

  if (uploadError) {
    console.error('Error al subir la imagen:', uploadError);
    throw new Error('Fallo al subir la imagen.');
  }

  // 3. Obtener la URL publica de la imagen
  const { data: publicUrlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(fileName);

  const imageUrl = publicUrlData.publicUrl;

  // 4. Guardar datos en Database
  const { data: insertedData, error: dbError } = await supabase
    .from('pages')
    .insert([
      {
        title: pageData.title,
        description: pageData.description || null,
        date: pageData.date,
        image_url: imageUrl,
        storage_path: fileName // guardamos el path interno para poder borrarlo luego
      }
    ])
    .select()
    .single();

  if (dbError) {
    console.error('Error al guardar datos de página:', dbError);
    // Intentar borrar la imagen que se acaba de subir para no dejar basura si falla la DB
    await supabase.storage.from(BUCKET_NAME).remove([fileName]);
    throw new Error('Fallo al guardar la información.');
  }

  return {
    id: insertedData.id.toString(),
    title: insertedData.title,
    description: insertedData.description,
    date: insertedData.date,
    imageUrl: insertedData.image_url
  };
}

// Borra la página usando el título (o el ID)
export async function deletePageByTitle(title: string): Promise<boolean> {
  // 1. Buscar la página para obtener el ID y el storage_path
  const { data: searchData, error: searchError } = await supabase
    .from('pages')
    .select('id, storage_path')
    .ilike('title', title) // busqueda insensible a mayusculas
    .limit(1)
    .single();

  if (searchError || !searchData) {
    console.error('No se ha encontrado esa página', searchError);
    return false;
  }

  // 2. Eliminar imagen física del Storage
  if (searchData.storage_path) {
    await supabase.storage.from(BUCKET_NAME).remove([searchData.storage_path]);
  }

  // 3. Eliminar de la base de datos
  const { error: deleteError } = await supabase
    .from('pages')
    .delete()
    .eq('id', searchData.id);

  if (deleteError) {
    console.error('Error eliminando página de la DB:', deleteError);
    return false;
  }

  return true;
}
