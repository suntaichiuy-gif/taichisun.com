// Verificación de administrador para las API: el cliente envía `Authorization: Bearer <idToken>`.
// Misma lógica que ya usan las demás rutas de /api/admin (create, delete, update…), centralizada.
import { adminDB, adminAuth } from '@/lib/firebase/admin.js';

export async function verifyAdminAuth(request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { error: 'Token de autenticación requerido', status: 401 };
  }
  if (!adminAuth || !adminDB) {
    return { error: 'Servidor sin configuración de Firebase Admin', status: 500 };
  }
  try {
    const decodedToken = await adminAuth.verifyIdToken(authHeader.substring(7));
    const userDoc = await adminDB.collection('users').doc(decodedToken.uid).get();
    if (!userDoc.exists || userDoc.data().isAdmin !== true) {
      return { error: 'Permisos de administrador requeridos', status: 403 };
    }
    return { user: decodedToken };
  } catch {
    return { error: 'Token inválido o expirado', status: 401 };
  }
}

export const unauthorized = ({ error, status }) =>
  new Response(JSON.stringify({ error }), { status, headers: { 'Content-Type': 'application/json' } });
