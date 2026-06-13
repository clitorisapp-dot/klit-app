import React, { useState } from 'react';
import { X, Crown, CreditCard, Smartphone, CheckCircle2 } from 'lucide-react';
import { User } from '../types';

interface Props {
  user: User;
  onClose: () => void;
  lang: 'TR' | 'EN' | 'ES';
}

export default function SubscriptionModal({ user, onClose, lang }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';

  const [paymentMethod, setPaymentMethod] = useState<'iyzico' | 'mobile' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsProcessing(true);
    
    // TODO: We will replace this setTimeout with real RevenueCat API calls
    // Example: const { customerInfo } = await Purchases.purchasePackage(packages[0]);
    // Simulate API call for payment gateway
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Update user state in localStorage
      const updatedUser = { ...user, isPremium: true };
      localStorage.setItem('cycle_user', JSON.stringify(updatedUser));
      
      // Close modal after success
      setTimeout(() => {
        onClose();
        // A hard refresh or state update might be needed, but for now we just close
        window.location.reload();
      }, 2000);
    }, 1500);
  };

  const getPriceText = () => {
    return isEn ? '$0.89 USD / month' : isEs ? '€0.82 EUR / mes' : '28.99 TL / Ay';
  };

  return (
    <div className="fixed inset-0 bg-[#2b1b1e]/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fadeIn">
      <div className="bg-white border border-[#c9536a]/20 w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl relative">
        
        {/* Header Graphic */}
        <div className="bg-gradient-to-br from-[#c9536a] to-[#8b4baa] p-6 text-center relative overflow-hidden">
          <div className="absolute top-2 right-2">
            <button onClick={onClose} className="p-1.5 bg-black/10 hover:bg-black/20 rounded-full text-white/90 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner border border-white/30">
            <Crown className="w-8 h-8 text-yellow-300 drop-shadow-md" />
          </div>
          <h2 className="text-xl font-serif font-extrabold text-white mb-1">
            {isEn ? 'Klit Premium' : isEs ? 'Klit Premium' : 'Klit Premium'}
          </h2>
          <p className="text-white/80 text-xs font-medium">
            {isEn ? 'Unlock full insights and AI analysis.' : isEs ? 'Desbloquea información completa y análisis de IA.' : 'Tüm analizlerin ve yapay zeka özelliklerinin kilidini açın.'}
          </p>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-4 animate-fadeUp">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg text-[#2b1b1e]">
              {isEn ? 'Welcome to Premium!' : isEs ? '¡Bienvenido a Premium!' : 'Premium\'a Hoş Geldiniz!'}
            </h3>
            <p className="text-xs text-[#6e585c]">
              {isEn ? 'Your subscription is now active.' : isEs ? 'Tu suscripción ahora está activa.' : 'Aboneliğiniz başarıyla aktifleştirildi.'}
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-6 bg-[#fdfaf8]">
            
            {/* Price Box */}
            <div className="bg-white rounded-2xl border border-[#c9536a]/15 p-4 text-center shadow-sm relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-yellow-300 to-amber-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <span className="text-[10px] font-bold text-[#c9536a] uppercase tracking-wider block mb-1">
                {isEn ? 'Monthly Plan' : isEs ? 'Plan Mensual' : 'Aylık Plan'}
              </span>
              <div className="text-2xl font-extrabold text-[#2b1b1e]">
                {getPriceText()}
              </div>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#6e585c] uppercase tracking-wider block">
                  {isEn ? 'Select Payment Method' : isEs ? 'Seleccionar Método de Pago' : 'Ödeme Yöntemi Seçin'}
                </label>
                {/* Native In-App Purchase Option */}
                <div className="flex items-center gap-3 p-3 rounded-xl border border-[#c9536a] bg-[#c9536a]/5 ring-1 ring-[#c9536a]/20">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#c9536a] text-white">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold text-[#2b1b1e] block">
                      {isEn ? 'Google Play Store / App Store' : isEs ? 'Google Play / App Store' : 'Uygulama İçi Satın Alma (Google Play)'}
                    </span>
                    <span className="text-[9px] text-[#6e585c]">
                      {isEn ? 'Billed securely via your device ID' : isEs ? 'Facturado de forma segura a través de Google Play' : 'Ödeme cihazınız üzerinden güvenle alınır'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSubscribe}
                  disabled={isProcessing}
                  className={`w-full py-3.5 rounded-xl text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 ${
                    !paymentMethod || isProcessing
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-[#2b1b1e] hover:bg-[#3d272b] text-white cursor-pointer active:scale-[0.98]'
                  }`}
                >
                  {isProcessing ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    isEn ? 'Start Subscription' : isEs ? 'Iniciar Suscripción' : 'Aboneliği Başlat'
                  )}
                </button>
              </div>
              <p className="text-[8px] text-center text-[#a89bc2] leading-tight px-4">
                {isEn ? 'Secure payment process. Cancel anytime in your account settings.' : isEs ? 'Proceso de pago seguro. Cancela en cualquier momento.' : 'Güvenli ödeme altyapısı. Aboneliğinizi istediğiniz zaman iptal edebilirsiniz.'}
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
