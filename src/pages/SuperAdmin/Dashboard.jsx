// Dashboard component
import { Users, Building2, CheckCircle2, ShieldAlert } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Sekolah', value: '1', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Sekolah Aktif', value: '1', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Total Siswa (All)', value: '0', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Sekolah Suspend', value: '0', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">Selamat datang, Super Admin!</h3>
          <p className="text-gray-500 mt-1">Pantau seluruh aktivitas sekolah dari satu dashboard.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon size={28} className={stat.color} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.title}</p>
              <h4 className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Aktivitas Terbaru</h4>
        <div className="text-center py-10">
          <p className="text-gray-500">Belum ada aktivitas tercatat.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
