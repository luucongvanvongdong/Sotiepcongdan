import React, { useState, useEffect, useRef } from 'react';
import type { CitizenLog } from '../types';
import CitizenFormModal from './CitizenFormModal';
import { PlusIcon, ImportIcon, ExportIcon, EditIcon, ShareIcon, UserCircleIcon, LogoutIcon, ZaloIcon, PrintIcon, SearchIcon } from './icons';

// Helper component for list items
const CitizenListItem: React.FC<{ log: CitizenLog; onEdit: (log: CitizenLog) => void; onShare: (log: CitizenLog) => void; onShareZalo: (log: CitizenLog) => void;}> = ({ log, onEdit, onShare, onShareZalo }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex-shrink-0">
                {log.avatar ? (
                    <img src={log.avatar} alt={log.citizenName} className="w-20 h-20 rounded-full object-cover" />
                ) : (
                    <UserCircleIcon className="w-20 h-20 text-gray-400" />
                )}
            </div>
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-bold text-indigo-700">{log.citizenName}</h3>
                        <p className="text-sm text-gray-500">SĐT: {log.phone} | Ngày tiếp: {new Date(log.date).toLocaleDateString('vi-VN')}</p>
                    </div>
                    <div className="flex space-x-1 flex-shrink-0">
                        <button onClick={() => onEdit(log)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-100 rounded-full transition-colors" title="Chỉnh sửa">
                            <EditIcon className="w-5 h-5" />
                        </button>
                         <button onClick={() => onShare(log)} className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-100 rounded-full transition-colors" title="Chia sẻ">
                            <ShareIcon className="w-5 h-5" />
                        </button>
                        <button onClick={() => onShareZalo(log)} className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Chia sẻ qua Zalo">
                            <ZaloIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                <div className="mt-4 space-y-3 text-sm">
                    <p><strong className="font-medium text-gray-700">Người tiếp:</strong> {log.officerName}</p>
                    <p><strong className="font-medium text-gray-700">Nội dung:</strong> <span className="text-gray-600">{log.content}</span></p>
                    <p><strong className="font-medium text-gray-700">Hướng giải quyết:</strong> <span className="text-gray-600">{log.resolution}</span></p>
                    <p><strong className="font-medium text-gray-700">Kết quả:</strong> <span className="text-gray-600">{log.result}</span></p>
                </div>
            </div>
        </div>
    );
};

interface MainAppProps {
    onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ onLogout }) => {
  const [logs, setLogs] = useState<CitizenLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<CitizenLog[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [logToEdit, setLogToEdit] = useState<CitizenLog | null>(null);
  const importFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
        const storedLogs = localStorage.getItem('citizenLogs');
        if (storedLogs) {
            setLogs(JSON.parse(storedLogs));
        }
    } catch (error) {
        console.error("Failed to parse logs from localStorage", error);
        setLogs([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('citizenLogs', JSON.stringify(logs));
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = logs.filter(log =>
        Object.values(log).some(value =>
            String(value).toLowerCase().includes(lowercasedQuery)
        )
    );
    setFilteredLogs(filtered);
  }, [logs, searchQuery]);

  const handleOpenModal = (log?: CitizenLog) => {
    setLogToEdit(log || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setLogToEdit(null);
    setIsModalOpen(false);
  };

  const handleSubmitLog = (logData: Omit<CitizenLog, 'id'> | CitizenLog) => {
    if ('id' in logData) {
      // Editing existing log
      setLogs(logs.map(log => log.id === logData.id ? logData : log));
    } else {
      // Adding new log
      const newLog: CitizenLog = { ...logData, id: Date.now().toString() };
      setLogs([newLog, ...logs]);
    }
  };
  
  const handleExportList = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
        const tableContent = logs.map(log => `
            <tr>
                <td>${new Date(log.date).toLocaleDateString('vi-VN')}</td>
                <td>${log.citizenName}</td>
                <td>${log.phone}</td>
                <td>${log.officerName}</td>
                <td>${log.content}</td>
                <td>${log.resolution}</td>
                <td>${log.result}</td>
            </tr>
        `).join('');

        printWindow.document.write(`
            <html>
                <head>
                    <title>Danh Sách Tiếp Công Dân</title>
                    <style>
                        body { font-family: Arial, sans-serif; }
                        table { width: 100%; border-collapse: collapse; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                        @media print {
                            body { -webkit-print-color-adjust: exact; }
                        }
                    </style>
                </head>
                <body>
                    <h1>Danh Sách Tiếp Công Dân</h1>
                    <table>
                        <thead>
                            <tr>
                                <th>Ngày</th>
                                <th>Tên Công Dân</th>
                                <th>SĐT</th>
                                <th>Người Tiếp</th>
                                <th>Nội Dung</th>
                                <th>Hướng Giải Quyết</th>
                                <th>Kết Quả</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tableContent}
                        </tbody>
                    </table>
                    <script>
                        window.onload = function() {
                            window.print();
                            window.close();
                        }
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    }
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(logs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'so_tiep_cong_dan.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };
  
  const handleImportClick = () => {
      importFileRef.current?.click();
  };

  const handleImportJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedLogs = JSON.parse(e.target?.result as string);
          if (Array.isArray(importedLogs)) {
            // Basic validation
            const validLogs = importedLogs.filter(log => log.citizenName && log.date && log.id);
            setLogs(validLogs);
            alert('Dữ liệu đã được nhập thành công!');
          } else {
              throw new Error("Invalid JSON format");
          }
        } catch (error) {
          alert('Lỗi: Không thể nhập dữ liệu. Vui lòng kiểm tra định dạng file JSON.');
          console.error("Failed to import JSON", error);
        }
      };
      reader.readAsText(file);
    }
  };
  
  const handleShare = async (log: CitizenLog) => {
    const shareData = {
        title: `Thông tin tiếp công dân: ${log.citizenName}`,
        text: `
        THÔNG TIN TIẾP CÔNG DÂN
        - Tên công dân: ${log.citizenName}
        - Ngày: ${new Date(log.date).toLocaleDateString('vi-VN')}
        - SĐT: ${log.phone}
        - Người tiếp: ${log.officerName}
        - Nội dung: ${log.content}
        - Kết quả: ${log.result}
        `,
    };
    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.error('Error sharing:', err);
        }
    } else {
        alert('Chức năng chia sẻ không được trình duyệt của bạn hỗ trợ.');
    }
  };
  
  const handleShareZalo = async (log: CitizenLog) => {
    const textToShare = `
THÔNG TIN TIẾP CÔNG DÂN
- Tên công dân: ${log.citizenName}
- Ngày: ${new Date(log.date).toLocaleDateString('vi-VN')}
- SĐT: ${log.phone}
- Người tiếp: ${log.officerName}
- Nội dung: ${log.content}
- Kết quả: ${log.result}
    `.trim().replace(/^\s+/gm, '');

    try {
        await navigator.clipboard.writeText(textToShare);
        alert('Đã sao chép thông tin vào bộ nhớ tạm. Vui lòng dán vào Zalo để chia sẻ.');
    } catch (err) {
        console.error('Không thể sao chép:', err);
        alert('Lỗi: Không thể sao chép thông tin.');
    }
  };


  return (
    <div className="p-4 md:p-8">
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 pb-4 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800">Sổ Tiếp Công Dân</h1>
        <div className="flex flex-wrap items-center gap-2 mt-4 md:mt-0">
          <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors shadow">
            <PlusIcon className="w-5 h-5" />
            <span>Thêm mới</span>
          </button>
          <button onClick={handleImportClick} className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors shadow">
            <ImportIcon className="w-5 h-5" />
            <span>Nhập JSON</span>
          </button>
          <input type="file" ref={importFileRef} accept=".json" onChange={handleImportJSON} className="hidden" />
          <button onClick={handleExportJSON} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow">
            <ExportIcon className="w-5 h-5" />
            <span>Xuất JSON</span>
          </button>
           <button onClick={handleExportList} className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors shadow">
            <PrintIcon className="w-5 h-5" />
            <span>Xuất Danh Sách</span>
          </button>
           <button onClick={onLogout} className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors shadow">
            <LogoutIcon className="w-5 h-5" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </header>

      <div className="mb-6">
        <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <SearchIcon className="w-5 h-5 text-gray-400" />
            </span>
            <input 
                type="text"
                placeholder="Tìm kiếm công dân, nội dung, SĐT..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
        </div>
      </div>

      <main>
        {logs.length > 0 ? (
          filteredLogs.length > 0 ? (
            <div className="space-y-4">
              {filteredLogs.map(log => (
                <CitizenListItem key={log.id} log={log} onEdit={handleOpenModal} onShare={handleShare} onShareZalo={handleShareZalo} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-white rounded-lg shadow-md">
              <h2 className="text-xl font-medium text-gray-700">Không tìm thấy kết quả</h2>
              <p className="text-gray-500 mt-2">Vui lòng thử lại với từ khóa khác.</p>
            </div>
          )
        ) : (
          <div className="text-center py-16 px-4 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-medium text-gray-700">Chưa có dữ liệu</h2>
            <p className="text-gray-500 mt-2">Nhấn nút "Thêm mới" để bắt đầu ghi nhận lượt tiếp công dân đầu tiên.</p>
          </div>
        )}
      </main>

      <CitizenFormModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitLog}
        logToEdit={logToEdit}
      />
    </div>
  );
};

export default MainApp;