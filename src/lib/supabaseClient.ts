import { createClient } from '@supabase/supabase-js';

// ============================================================================
// ¡¡¡ ATENCIÓN !!!
// DAVID: AQUÍ ES DONDE TIENES QUE PEGAR TUS CLAVES SECRETAS DE SUPABASE
// 1. Quita "PON_AQUI_TU_PROJECT_URL" y pon tu URL de Supabase.
// 2. Quita "PON_AQUI_TU_ANON_KEY" y pon tu clave larguísima.
// ============================================================================

const supabaseUrl = 'https://sqjczdhixmaerycbrywk.supabase.co';
const supabaseKey = 'sb_publishable_QtdDxQd--NK2tkKePKk2ew_70Foz_wB';

export const supabase = createClient(supabaseUrl, supabaseKey);
