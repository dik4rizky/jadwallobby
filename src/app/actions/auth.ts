// 'use server'

// import { createSession, deleteSession } from '@src/lib/session'
// import { db } from '@src/db/conn';
// import { user } from '@src/db/schema';
// import { eq } from 'drizzle-orm';
// // import { compare } from 'bcryptjs';
// import { redirect } from 'next/navigation';

// export type FormState = {
//     success: boolean;
//     message: string;
// }

// export async function signInAction(prevState: FormState, formData: FormData): Promise<FormState> {
//     const username = formData.get('username') as string;
//     const password = formData.get('password') as string;

//     if (!username || !password) {
//         return { success: false, message: 'Username dan password harus diisi.' };
//     }
    
//     try {
//         const dbUser = await db.select().from(user).where(eq(user.username, username));

//         if (dbUser.length === 0) {
//             return { success: false, message: 'Username atau password salah.' };
//         }

//         // const passwordMatch = await compare(password, dbUser[0].password);
//         const passwordMatch = password == dbUser[0].password;

//         if (!passwordMatch) {
//             return { success: false, message: 'Username atau password salah.' };
//         }

//         // Buat sesi jika kredensial valid
//         await createSession(dbUser[0].user_id, dbUser[0].username, dbUser[0].nama);

//     } catch (error) {
//         console.error("Login error:", error);
//         return { success: false, message: 'Terjadi kesalahan pada server. Silakan coba lagi.' };
//     }

//     redirect('/'); // Arahkan ke halaman utama setelah login berhasil
// }

// export async function signOutAction() {
//     await deleteSession()
// }
