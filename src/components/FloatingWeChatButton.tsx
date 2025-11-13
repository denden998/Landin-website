import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import type { Language } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

const translations = {
  zh: {
    buttonText: 'WeChat',
    dialogTitle: '添加微信咨询',
    dialogDescription: '扫描二维码或添加微信号联系我们',
    instruction: '扫描二维码或搜索微信号',
    wechatId: '微信号：LandIn2024',
    note: '我们会在24小时内回复',
  },
  en: {
    buttonText: 'WeChat',
    dialogTitle: 'Contact via WeChat',
    dialogDescription: 'Scan QR code or add WeChat ID to contact us',
    instruction: 'Scan QR code or search WeChat ID',
    wechatId: 'WeChat ID: LandIn2024',
    note: 'We will reply within 24 hours',
  },
};

interface FloatingWeChatButtonProps {
  language: Language;
  qrCodeUrl?: string;
}

export function FloatingWeChatButton({ language, qrCodeUrl }: FloatingWeChatButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[language];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-6 md:right-8 md:bottom-8 z-40 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center p-4 gap-1 group"
        style={{ width: '80px', height: '80px' }}
      >
        <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />
        <span className="text-xs" style={{ fontWeight: 500 }}>
          {t.buttonText}
        </span>
      </button>

      {/* Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">{t.dialogTitle}</DialogTitle>
            <DialogDescription className="text-center text-gray-600">
              {t.dialogDescription}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-6 py-6">
            {/* QR Code */}
            {qrCodeUrl ? (
              <div className="w-64 h-64 bg-white rounded-xl flex items-center justify-center border-2 border-green-200 overflow-hidden">
                <ImageWithFallback 
                  src={qrCodeUrl} 
                  alt="WeChat QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-64 h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-xl flex items-center justify-center border-2 border-green-200">
                <div className="text-center">
                  <MessageCircle size={48} className="mx-auto mb-4 text-green-600" />
                  <p className="text-gray-600">{t.instruction}</p>
                </div>
              </div>
            )}
            
            <div className="text-center">
              <p className="text-lg text-gray-800 mb-2" style={{ fontWeight: 500 }}>
                {t.wechatId}
              </p>
              <p className="text-sm text-gray-500">
                {t.note}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}