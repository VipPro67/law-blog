import { getAdminSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import LoginForm from './LoginForm';

export default async function LoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect('/admin');
  }

  return <LoginForm />;
}
