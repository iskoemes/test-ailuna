import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { HardDrive } from 'lucide-react';
import api from '../services/api';
import { useAuthStore } from '../store/useAuthStore';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const res = await api.post('/auth/login', data);
      setAuth(res.data.user, res.data.accessToken, res.data.refreshToken);
      navigate('/');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Ошибка входа');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg mb-4">
            <HardDrive className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">С возвращением</h1>
          <p className="text-slate-500 text-sm mt-1">Войдите, чтобы получить доступ к вашим файлам</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Электронная почта</label>
            <input
              {...register('email', { required: true })}
              type="email"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Пароль</label>
            <input
              {...register('password', { required: true })}
              type="password"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full btn-primary py-3 font-semibold mt-2">
            Войти
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-slate-600">
          Нет аккаунта?{' '}
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
