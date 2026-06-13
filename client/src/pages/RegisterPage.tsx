import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { HardDrive } from 'lucide-react';
import api from '../services/api';

import { useAuthStore } from '../store/useAuthStore';

const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const onSubmit = async (data: any) => {
    try {
      // Register
      await api.post('/auth/register', data);
      
      // Auto-login
      const loginRes = await api.post('/auth/login', {
        email: data.email,
        password: data.password,
      });
      
      setAuth(loginRes.data.user, loginRes.data.accessToken, loginRes.data.refreshToken);
      navigate('/');
    } catch (err) {
      alert('Ошибка при регистрации');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg mb-4">
            <HardDrive className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Создать аккаунт</h1>
          <p className="text-slate-500 text-sm mt-1">Начните безопасно управлять своими файлами</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Полное имя</label>
            <input
              {...register('name', { required: true })}
              type="text"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="Иван Иванов"
            />
          </div>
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
            Зарегистрироваться
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-slate-600">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
