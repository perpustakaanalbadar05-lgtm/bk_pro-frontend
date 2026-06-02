import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { Calendar, Plus, CheckCircle2, XCircle, Trash2, Edit2, X } from 'lucide-react';

const AcademicYears = () => {
  const [years, setYears] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchYears();
  }, []);

  async function fetchYears() {
    try {
      const response = await api.get('/academic-years');
      setYears(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  const openModal = (year = null) => {
    if (year) {
      setEditingId(year.id);
      setValue('name', year.name);
      setValue('is_active', year.is_active);
    } else {
      setEditingId(null);
      reset({ name: '', is_active: false });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    reset();
    setEditingId(null);
  };

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await api.put(`/academic-years/${editingId}`, data);
      } else {
        await api.post('/academic-years', data);
      }
      closeModal();
      fetchYears();
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan data');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus tahun ajaran ini?')) {
      try {
        await api.delete(`/academic-years/${id}`);
        fetchYears();
      } catch (error) {
        console.error(error);
        alert('Gagal menghapus data');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Calendar className="text-emerald-600" /> Tahun Ajaran
        </h3>
        <button 
          onClick={() => openModal()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
        >
          <Plus size={18} /> Tambah
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
              <th className="px-6 py-4 font-semibold">Tahun Ajaran</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan="3" className="text-center py-6">Memuat...</td></tr>
            ) : years.length === 0 ? (
              <tr><td colSpan="3" className="text-center py-6">Data kosong</td></tr>
            ) : (
              years.map(y => (
                <tr key={y.id} className="hover:bg-emerald-50/50">
                  <td className="px-6 py-4 font-medium">{y.name}</td>
                  <td className="px-6 py-4">
                    {y.is_active ? 
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold"><CheckCircle2 size={14}/> Aktif</span> : 
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs font-semibold"><XCircle size={14}/> Tidak Aktif</span>
                    }
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => openModal(y)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(y.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
              <h4 className="font-semibold text-lg text-gray-800">
                {editingId ? 'Edit Tahun Ajaran' : 'Tambah Tahun Ajaran'}
              </h4>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Tahun Ajaran</label>
                <input 
                  type="text" 
                  placeholder="Contoh: 2025/2026"
                  className={`w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors ${errors.name ? 'border-red-300' : 'border-gray-300'}`}
                  {...register('name', { required: true })}
                />
                {errors.name && <span className="text-xs text-red-500 mt-1">Nama wajib diisi</span>}
              </div>

              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="is_active"
                  className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  {...register('is_active')}
                />
                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
                  Jadikan Tahun Ajaran Aktif
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademicYears;
