import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { Users, Plus, Trash2, Edit2, X } from 'lucide-react';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchClasses();
  }, []);

  async function fetchClasses() {
    try {
      const response = await api.get('/school-classes');
      setClasses(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  const openModal = (schoolClass = null) => {
    if (schoolClass) {
      setEditingId(schoolClass.id);
      setValue('name', schoolClass.name);
      setValue('level', schoolClass.level);
      setValue('major', schoolClass.major);
      setValue('homeroom_teacher_name', schoolClass.homeroom_teacher_name);
    } else {
      setEditingId(null);
      reset({ name: '', level: '', major: '', homeroom_teacher_name: '' });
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
        await api.put(`/school-classes/${editingId}`, data);
      } else {
        await api.post('/school-classes', data);
      }
      closeModal();
      fetchClasses();
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan data');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus kelas ini?')) {
      try {
        await api.delete(`/school-classes/${id}`);
        fetchClasses();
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
          <Users className="text-emerald-600" /> Manajemen Kelas
        </h3>
        <button 
          onClick={() => openModal()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
        >
          <Plus size={18} /> Tambah Kelas
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
              <th className="px-6 py-4 font-semibold">Nama Kelas</th>
              <th className="px-6 py-4 font-semibold">Tingkat</th>
              <th className="px-6 py-4 font-semibold">Jurusan</th>
              <th className="px-6 py-4 font-semibold">Wali Kelas</th>
              <th className="px-6 py-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan="5" className="text-center py-6">Memuat...</td></tr>
            ) : classes.length === 0 ? (
              <tr><td colSpan="5" className="text-center py-6">Data kosong</td></tr>
            ) : (
              classes.map(c => (
                <tr key={c.id} className="hover:bg-emerald-50/50">
                  <td className="px-6 py-4 font-medium">{c.name}</td>
                  <td className="px-6 py-4">{c.level || '-'}</td>
                  <td className="px-6 py-4">{c.major || '-'}</td>
                  <td className="px-6 py-4">{c.homeroom_teacher_name || '-'}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => openModal(c)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(c.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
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
                {editingId ? 'Edit Kelas' : 'Tambah Kelas'}
              </h4>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kelas (Wajib)</label>
                <input 
                  type="text" 
                  placeholder="Contoh: X MIPA 1"
                  className={`w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors ${errors.name ? 'border-red-300' : 'border-gray-300'}`}
                  {...register('name', { required: true })}
                />
                {errors.name && <span className="text-xs text-red-500 mt-1">Nama Kelas wajib diisi</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tingkat</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: X"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    {...register('level')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jurusan</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: MIPA"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    {...register('major')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Wali Kelas</label>
                <input 
                  type="text" 
                  placeholder="Nama Wali Kelas"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  {...register('homeroom_teacher_name')}
                />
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

export default Classes;
