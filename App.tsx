
import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { AIAssistant } from './components/AIAssistant';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      id: 0,
      title: "CẨM NANG DU LỊCH NHẬT BẢN 2026",
      subtitle: "BÍ QUYẾT CHO HÀNH TRÌNH \"CHUẨN CHỈNH\" & ĐẲNG CẤP",
      bgImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-8 px-6">
          <div className="space-y-4 animate-fadeIn">
            <h2 className="text-xl md:text-2xl font-light tracking-[0.3em] text-red-600">SIGFLEX JAPAN</h2>
            <h1 className="text-4xl md:text-7xl font-bold text-gray-900 leading-tight">
              CẨM NANG DU LỊCH <br/> NHẬT BẢN 2026
            </h1>
            <p className="text-lg md:text-xl text-gray-600 italic serif">Bí quyết cho hành trình "chuẩn chỉnh" & đẳng cấp</p>
          </div>
          
          <div className="glass-card p-8 rounded-2xl max-w-2xl border-l-4 border-red-600">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">CHÀO MỪNG BẠN ĐẾN VỚI XỨ SỞ PHÙ TANG</h3>
            <p className="text-gray-700 leading-relaxed text-left">
              Nhật Bản không chỉ là một điểm đến, đó là một trải nghiệm về sự tinh tế, văn hóa và cảnh sắc thiên nhiên tuyệt mỹ. Tuy nhiên, để chuyến đi thực sự trọn vẹn, việc chuẩn bị kỹ lưỡng là vô cùng quan trọng.
              <br/><br/>
              Cuốn Ebook này được SigFlex Japan biên soạn đặc biệt để giúp bạn nắm vững những bí quyết "sống còn" khi du lịch Nhật Bản.
            </p>
          </div>

          <div className="flex items-center gap-4 text-red-600 animate-bounce cursor-pointer" onClick={() => setCurrentPage(1)}>
            <span>Khám phá ngay</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: "CHƯƠNG 1 - VISA & NHẬP CẢNH",
      bgImage: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2092&auto=format&fit=crop",
      content: (
        <div className="max-w-4xl mx-auto py-12 px-6">
          <div className="flex items-center gap-4 mb-8">
            <span className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">1</span>
            <h2 className="text-3xl md:text-4xl font-bold">VISA - TẤM VÉ THÔNG HÀNH</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/90 p-6 rounded-xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-red-600 mb-2 uppercase tracking-wider">Hồ sơ cơ bản</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex gap-2"><span>•</span> Hộ chiếu còn hạn ít nhất 6 tháng</li>
                  <li className="flex gap-2"><span>•</span> Tờ khai xin visa, ảnh thẻ 4.5x4.5cm</li>
                  <li className="flex gap-2"><span>•</span> Chứng minh tài chính (~200 triệu VNĐ)</li>
                  <li className="flex gap-2"><span>•</span> Lịch trình chi tiết</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-600">
                <h4 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                   Lưu ý quan trọng 2026
                </h4>
                <p className="text-sm text-red-800">Chính phủ Nhật Bản dự kiến tăng phí visa từ 01/04/2026 (ví dụ: 3.000 Yên lên 15.000 Yên). Hãy lên kế hoạch sớm!</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/90 p-6 rounded-xl shadow-sm border border-gray-100 h-full">
                 <h4 className="font-bold text-red-600 mb-2 uppercase tracking-wider">Visit Japan Web</h4>
                 <p className="text-gray-700 mb-4 italic">Nhập cảnh nhanh chóng hơn bao giờ hết.</p>
                 <div className="bg-gray-100 aspect-video rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                    <img src="https://picsum.photos/400/225?random=1" className="rounded-lg object-cover w-full h-full opacity-80" alt="Visit Japan Web" />
                 </div>
                 <p className="text-sm mt-4 text-gray-600">Khai báo trước để nhận mã QR. Tiết kiệm thời gian xếp hàng tại hải quan.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "CHƯƠNG 2 - KẾT NỐI & TIỆN ÍCH",
      bgImage: "https://images.unsplash.com/photo-1480796275473-a13da3f7c047?q=80&w=2072&auto=format&fit=crop",
      content: (
        <div className="max-w-4xl mx-auto py-12 px-6">
          <div className="flex items-center gap-4 mb-10">
            <span className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">2</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white shadow-black drop-shadow-lg">KẾT NỐI & TIỆN ÍCH</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Giải pháp kết nối</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                   <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
                   </div>
                   <div>
                      <p className="font-semibold">Sim 4G/eSIM</p>
                      <p className="text-sm text-gray-600">Mua tại Việt Nam (~480.000 VNĐ). Tiện lợi, không cần đổi sim vật lý nếu dùng eSIM.</p>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="bg-green-100 p-2 rounded-lg text-green-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12s2.545-5 7-5c4.454 0 7 5 7 5s-2.546 5-7 5c-4.455 0-7-5-7-5z"/><circle cx="12" cy="12" r="3"/></svg>
                   </div>
                   <div>
                      <p className="font-semibold">Cục phát Wifi</p>
                      <p className="text-sm text-gray-600">Phù hợp cho nhóm đông người. Pin trâu, tốc độ ổn định.</p>
                   </div>
                </div>
              </div>
            </div>
            <div className="glass-card p-8 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Apps "Cứu Cánh"</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
                  <p className="font-bold text-sm">Google Maps</p>
                  <p className="text-[10px] text-gray-500">Vua chỉ đường</p>
                </div>
                <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
                  <p className="font-bold text-sm">Japan Travel</p>
                  <p className="text-[10px] text-gray-500">Tìm ATM & WiFi</p>
                </div>
                <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
                  <p className="font-bold text-sm">VoiceTra</p>
                  <p className="text-[10px] text-gray-500">Dịch giọng nói</p>
                </div>
                <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
                  <p className="font-bold text-sm">Yurekuru Call</p>
                  <p className="text-[10px] text-gray-500">Cảnh báo động đất</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "CHƯƠNG 3 - DI CHUYỂN THÔNG MINH",
      bgImage: "https://images.unsplash.com/photo-15420518418c7-59a9701788a2?q=80&w=2070&auto=format&fit=crop",
      content: (
        <div className="max-w-4xl mx-auto py-12 px-6">
           <div className="bg-white/95 p-8 rounded-3xl shadow-xl space-y-8">
              <div className="flex items-center gap-4">
                <span className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">3</span>
                <h2 className="text-3xl font-bold text-gray-900">DI CHUYỂN THÔNG MINH</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                   <h4 className="font-bold text-lg flex items-center gap-2 text-red-600">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>
                     Thẻ IC (Suica/Pasmo)
                   </h4>
                   <p className="text-gray-700 text-sm leading-relaxed">
                     Thanh toán "quyền lực" cho tàu điện, xe buýt, Konbini & máy bán hàng.
                   </p>
                   <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-xs italic">
                     Mẹo: Tích hợp ngay vào Apple Wallet trên iPhone để không cần thẻ vật lý!
                   </div>
                </div>
                <div className="space-y-4">
                   <h4 className="font-bold text-lg flex items-center gap-2 text-yellow-600">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m17 12-5 5-5-5"/><path d="m17 7-5 5-5-5"/></svg>
                     Giờ cao điểm
                   </h4>
                   <p className="text-gray-700 text-sm">Tránh di chuyển 07:00 - 09:00 tại Tokyo, Osaka. Tình trạng chen chúc cực kỳ kinh khủng!</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-600 to-red-800 p-8 rounded-2xl text-white shadow-lg overflow-hidden relative">
                 <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">✨ GIẢI PHÁP TỪ SIGFLEX JAPAN</h3>
                    <p className="mb-6 opacity-90">Nếu bạn đi cùng gia đình, việc đổi tàu liên tục là một "cơn ác mộng". Dịch vụ xe riêng của chúng tôi giải quyết tất cả:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                       <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">Xe Toyota Alphard/Hiace đón tận sảnh</div>
                       <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">Không lo lạc đường, không đi bộ xa</div>
                       <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">Lái xe người Việt hỗ trợ 24/7</div>
                    </div>
                 </div>
                 <div className="absolute -right-20 -bottom-20 opacity-10 scale-150 rotate-12">
                   <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
                 </div>
              </div>
           </div>
        </div>
      )
    },
    {
      id: 4,
      title: "CHƯƠNG 4 - VĂN HÓA & MUA SẮM",
      bgImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1968&auto=format&fit=crop",
      content: (
        <div className="max-w-4xl mx-auto py-12 px-6">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
               <div className="flex items-center gap-4 mb-4">
                  <span className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">4</span>
                  <h2 className="text-3xl font-bold">NHẬP GIA TÙY TỤC</h2>
               </div>
               <div className="space-y-4">
                  <div className="flex gap-4 p-4 bg-white/80 rounded-xl shadow-sm border border-gray-100">
                    <div className="text-red-600 font-bold">01</div>
                    <div>
                      <p className="font-bold">Không tiền Tip</p>
                      <p className="text-sm text-gray-600">Đôi khi bị coi là thiếu tôn trọng.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 bg-white/80 rounded-xl shadow-sm border border-gray-100">
                    <div className="text-red-600 font-bold">02</div>
                    <div>
                      <p className="font-bold">Giữ yên lặng</p>
                      <p className="text-sm text-gray-600">Tuyệt đối không nghe điện thoại trên tàu.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 bg-white/80 rounded-xl shadow-sm border border-gray-100">
                    <div className="text-red-600 font-bold">03</div>
                    <div>
                      <p className="font-bold">Văn hóa xếp hàng</p>
                      <p className="text-sm text-gray-600">Luôn xếp hàng ở mọi nơi.</p>
                    </div>
                  </div>
               </div>
            </div>
            <div className="space-y-6">
               <h3 className="text-2xl font-bold text-gray-800">MUA SẮM & HOÀN THUẾ</h3>
               <div className="bg-white/90 p-6 rounded-2xl shadow-lg border border-red-50">
                  <h4 className="font-bold text-red-600 mb-4">Gợi ý quà tặng:</h4>
                  <ul className="grid grid-cols-2 gap-4 mb-6">
                    <li className="p-2 bg-gray-50 rounded border text-sm text-center">Tảo xoắn & Collagen</li>
                    <li className="p-2 bg-gray-50 rounded border text-sm text-center">Mỹ phẩm nội địa</li>
                    <li className="p-2 bg-gray-50 rounded border text-sm text-center">Điện tử Akihabara</li>
                    <li className="p-2 bg-gray-50 rounded border text-sm text-center">Rượu Sake/Sweets</li>
                  </ul>
                  <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200 text-sm">
                    <strong>Tax Free:</strong> Hóa đơn trên 5.000 Yên được hoàn thuế 10% trực tiếp. Nhớ mang theo <strong>Hộ chiếu gốc</strong>.
                  </div>
               </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "LỜI KẾT",
      bgImage: "https://images.unsplash.com/photo-1542931287-023b922fa89b?q=80&w=1974&auto=format&fit=crop",
      content: (
        <div className="h-full flex flex-col items-center justify-center py-12 px-6 text-center">
           <div className="glass-card p-10 rounded-3xl max-w-2xl border-2 border-red-600 shadow-2xl space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">ĐỂ CHUYẾN ĐI LÀ KỲ NGHỈ DƯỠNG ĐÚNG NGHĨA</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                Nhật Bản tuyệt đẹp nhưng cũng đầy thử thách về rào cản ngôn ngữ và đi lại. Hãy để SigFlex Japan đồng hành cùng gia đình bạn để tận hưởng sự thoải mái tuyệt đối.
              </p>
              
              <div className="grid gap-4 text-left">
                 <div className="flex items-center gap-3 bg-red-50 p-4 rounded-xl">
                   <span className="text-red-600 text-xl font-bold">✓</span>
                   <p className="font-semibold text-gray-800">Xe riêng sang trọng: Thoải mái như ở nhà.</p>
                 </div>
                 <div className="flex items-center gap-3 bg-red-50 p-4 rounded-xl">
                   <span className="text-red-600 text-xl font-bold">✓</span>
                   <p className="font-semibold text-gray-800">Lịch trình may đo: Linh hoạt theo sở thích của bạn.</p>
                 </div>
                 <div className="flex items-center gap-3 bg-red-50 p-4 rounded-xl">
                   <span className="text-red-600 text-xl font-bold">✓</span>
                   <p className="font-semibold text-gray-800">Hỗ trợ 24/7: An tâm tuyệt đối nơi xứ người.</p>
                 </div>
              </div>

              <div className="pt-8 space-y-4">
                 <p className="font-bold text-gray-600 uppercase tracking-widest text-sm">Liên hệ tư vấn ngay</p>
                 <a href="tel:0967652331" className="inline-block bg-red-600 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-red-700 transition-all shadow-xl hover:scale-105">
                   Zalo: 0967.652.331
                 </a>
              </div>
           </div>
        </div>
      )
    }
  ];

  const totalPages = pages.length;
  const currentContent = pages[currentPage];

  // For the AI assistant context, we join all text data
  const ebookContext = pages.map(p => p.title).join(". ") + ". Nội dung về visa, thẻ Suica, ứng dụng du lịch Nhật Bản và dịch vụ xe riêng SigFlex Japan.";

  return (
    <div className="min-h-screen relative overflow-hidden bg-gray-50 flex flex-col">
      {/* Background with overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url(${currentContent.bgImage})` }}
      >
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"></div>
      </div>

      {/* Header Branding */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-gradient-to-b from-white/80 to-transparent">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <h1 className="text-xl font-bold tracking-tighter text-gray-900 hidden sm:block">SIGFLEX <span className="text-red-600">JAPAN</span></h1>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 uppercase tracking-widest bg-white/60 px-4 py-2 rounded-full border border-gray-200">
           Page {currentPage + 1} / {totalPages}
        </div>
      </header>

      {/* Main Ebook Container */}
      <main className="relative z-10 flex-1 flex flex-col pt-24 pb-32">
        <div className="flex-1 overflow-y-auto page-transition animate-fadeIn">
          {currentContent.content}
        </div>
      </main>

      {/* Navigation Controls */}
      <Navigation 
        currentPage={currentPage}
        totalPages={totalPages}
        onNext={() => setCurrentPage(prev => Math.min(prev + 1, totalPages - 1))}
        // Fix for navigation logic bug where Math.max was used incorrectly
        onPrev={() => setCurrentPage(prev => Math.max(0, prev - 1))}
        onGoTo={(p) => setCurrentPage(p)}
      />

      {/* AI Assistant Button */}
      <AIAssistant ebookContext={ebookContext} />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default App;
