
import React, { useState, useEffect, useRef } from 'react';
import type { CitizenLog } from '../types';
import { CloseIcon, UserCircleIcon } from './icons';

interface CitizenFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (log: Omit<CitizenLog, 'id'> | CitizenLog) => void;
  logToEdit?: CitizenLog | null;
}

const CitizenFormModal: React.FC<CitizenFormModalProps> = ({ isOpen, onClose, onSubmit, logToEdit }) => {
  const initialState = {
    citizenName: '',
    date: new Date().toISOString().split('T')[0],
    phone: '',
    officerName: '',
    content: '',
    resolution: '',
    result: '',
    avatar: '',
  };

  const [formState, setFormState] = useState<Omit<CitizenLog, 'id'>>(initialState);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (logToEdit) {
      setFormState(logToEdit);
    } else {
      setFormState(initialState);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prevState => ({ ...prevState, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormState(prevState => ({ ...prevState, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formState);
    onClose();
  };
  
  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
            <CloseIcon className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">{logToEdit ? 'Chỉnh sửa thông tin' : 'Thêm lượt tiếp công dân'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center space-x-4">
                {formState.avatar ? (
                     <img src={formState.avatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover cursor-pointer" onClick={triggerFileSelect}/>
                ) : (
                    <UserCircleIcon className="w-24 h-24 text-gray-300 cursor-pointer" onClick={triggerFileSelect} />
                )}
                <div>
                     <button type="button" onClick={triggerFileSelect} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md text-sm font-medium hover:bg-gray-300">
                        Tải ảnh lên
                    </button>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                </div>
                <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="citizenName" className="block text-sm font-medium text-gray-700">Tên công dân</label>
                    <input type="text" name="citizenName" id="citizenName" value={formState.citizenName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Ngày tháng năm</label>
                    <input type="date" name="date" id="date" value={formState.date} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                    <input type="tel" name="phone" id="phone" value={formState.phone} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                    <label htmlFor="officerName" className="block text-sm font-medium text-gray-700">Người tiếp công dân</label>
                    <input type="text" name="officerName" id="officerName" value={formState.officerName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
            </div>

            <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700">Nội dung</label>
                <textarea name="content" id="content" value={formState.content} onChange={handleChange} rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
                <label htmlFor="resolution" className="block text-sm font-medium text-gray-700">Hướng giải quyết</label>
                <textarea name="resolution" id="resolution" value={formState.resolution} onChange={handleChange} rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div>
                <label htmlFor="result" className="block text-sm font-medium text-gray-700">Kết quả</label>
                <textarea name="result" id="result" value={formState.result} onChange={handleChange} rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>

            <div className="flex justify-end pt-4 space-x-2">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">Hủy</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">{logToEdit ? 'Lưu thay đổi' : 'Thêm mới'}</button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default CitizenFormModal;
