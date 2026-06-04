import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { AlertOctagon, Plus, Search, Trash2, Edit2, X } from 'lucide-react';

const Violations = () => {
  const [violations, setViolations] = useState([]);
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    async function fetchData() {
      try {
        const [vRes, sRes] = await Promise.all([
          api.get('/violations'),
          api.get('/students')
        ]);
        setViolations(vRes.data);
        setStudents(sRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const openModal = (violation = null) => {
    if (violation) {
      setEditingId(violation.id);
      setValue('student_id', violation.student_id);
      setValue('date', violation.date);
      setValue('category', violation.category);
      setValue('description', violation.description);
      setValue('points', violation.points);
      setValue('status', violation.status);
    } else {
      setEditingId(null);
      reset({ student_id: '', date: new Date().toISOString().split('T')[0], category: '', description: '', points: 0, status: 'Baru' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    reset();
    setEditingId(null);
  };

  const fetchViolations = async () => {
    const res = await api.get('/violations');
    setViolations(res.data);
  };

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await api.put(`/violations/${editingId}`, data);
      } else {
        await api.post('/violations', data);
      }
      closeModal();
      fetchViolations();
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan data');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus catatan pelanggaran ini?')) {
      try {
        await api.delete(`/violations/${id}`);
        fetchViolations();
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
          <AlertOctagon className="text-emerald-600" /> Data Pelanggaran
        </h3>
        <button 
          onClick={() => openModal()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
        >
          <Plus size={18} /> Tambah Kasus
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari siswa atau kategori..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 w-full text-sm outline-none"
            />
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
              <th className="px-6 py-4 font-semibold">Tanggal</th>
              <th className="px-6 py-4 font-semibold">Nama Siswa</th>
              <th className="px-6 py-4 font-semibold">Kategori</th>
              <th className="px-6 py-4 font-semibold">Poin</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan="6" className="text-center py-6">Memuat...</td></tr>
            ) : violations.length === 0 ? (
              <tr><td colSpan="6" className="text-center py-6">Belum ada catatan pelanggaran</td></tr>
            ) : (
              violations.map(v => (
                <tr key={v.id} className="hover:bg-emerald-50/50">
                  <td className="px-6 py-4 text-sm">{v.date}</td>
                  <td className="px-6 py-4 font-medium">{v.student?.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full border border-red-100">
                      {v.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-red-600">+{v.points}</td>
                  <td className="px-6 py-4 text-sm font-medium">{v.status}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => openModal(v)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(v.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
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
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
              <h4 className="font-semibold text-lg text-gray-800">
                {editingId ? 'Edit Kasus Pelanggaran' : 'Catat Kasus Baru'}
              </h4>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Siswa Pelanggar (Wajib)</label>
                <select 
                  className={`w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white transition-colors ${errors.student_id ? 'border-red-300' : 'border-gray-300'}`}
                  {...register('student_id', { required: true })}
                >
                  <option value="">-- Pilih Siswa --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.school_class?.name})</option>
                  ))}
                </select>
                {errors.student_id && <span className="text-xs text-red-500 mt-1">Siswa wajib dipilih</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal (Wajib)</label>
                  <input 
                    type="date" 
                    className={`w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none ${errors.date ? 'border-red-300' : 'border-gray-300'}`}
                    {...register('date', { required: true })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select 
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white"
                    {...register('status')}
                  >
                    <option value="Baru">Baru</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kategori (Wajib)</label>
                  <select 
                    className={`w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white ${errors.category ? 'border-red-300' : 'border-gray-300'}`}
                    {...register('category', { required: true })}
                  >
                    <option value="">-- Pilih --</option>
                    <option value="Disiplin">Disiplin</option>
                    <option value="Kehadiran">Kehadiran</option>
                    <option value="Seragam">Seragam</option>
                    <option value="Sikap/Perilaku">Sikap/Perilaku</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Poin Hukuman</label>
                  <input 
                    type="number" 
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    {...register('points')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi / Kronologi (Wajib)</label>
                <textarea 
                  rows="3"
                  className={`w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors ${errors.description ? 'border-red-300' : 'border-gray-300'}`}
                  {...register('description', { required: true })}
                ></textarea>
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
                  Simpan Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Violations;
