import { motion } from 'framer-motion';
import { CreditCard, CheckCircle2, ArrowLeft, Loader2, Info, Zap, Package, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { Separator } from '@/src/components/ui/separator';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { CartItem } from '../types';

import { MOCK_DRIVERS } from '../data/mock';

interface CheckoutPageProps {
  cart: CartItem[];
  clearCart: () => void;
  addOrder: (order: any) => void;
}

export default function CheckoutPage({ cart, clearCart, addOrder }: CheckoutPageProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const fee = subtotal * 0.05;
  const freight = 25.00;
  const total = subtotal + fee + freight;

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsFinished(true);
      
      const randomDriver = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];
      
      const newOrder = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
        total: total,
        status: 'shipped',
        driver: randomDriver,
        items: cart.map(item => ({
          name: item.product.nome_exibicao,
          stall: item.stall.name,
          quantity: `${item.quantity} ${item.product.unidade_medida}`,
          price: item.price * item.quantity,
          subclassification: item.product.subclassificacao
        }))
      };
      
      addOrder(newOrder);
      clearCart();
      toast.success('Payment completed successfully!');
    }, 2000);
  };

  if (isFinished) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 space-y-6 text-center"
      >
        <div className="bg-green-100 p-8 rounded-full">
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-900">Order Confirmed!</h2>
          <p className="text-slate-500 max-w-md">
            Your order has been sent to the stalls. You will receive delivery updates soon via AgroShop Pay.
          </p>
        </div>
        <div className="flex gap-4">
          <Link to="/orders">
            <Button variant="outline" className="bg-green-100 text-green-700 border-green-200 hover:bg-green-200 hover:text-green-800">View My Orders</Button>
          </Link>
          <Link to="/">
            <Button className="bg-green-600 hover:bg-green-700">Back to Home</Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  const paymentMethods = [
    { id: 'pix', label: 'Pix (Instant Confirmation)', icon: Zap, color: 'text-purple-600' },
    { id: 'card', label: 'Credit Card (Up to 12x)', icon: CreditCard, color: 'text-blue-600' },
    { id: 'boleto', label: 'Bank Slip', icon: Package, color: 'text-slate-600' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto space-y-8 pb-20"
    >
      <div className="flex items-center gap-4">
        <Link to="/cart">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Checkout</h1>
      </div>

      <div className="space-y-8">
        <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex gap-4 items-start">
          <div className="bg-blue-500/10 p-2 rounded-full">
            <Info className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-blue-800 text-sm leading-relaxed">
            Payment is processed via <span className="font-bold">AgroShop Pay</span>. The product value will be sent directly to the stall's account after confirmation.
          </p>
        </div>

        <section className="space-y-6">
          <h2 className="text-xl font-bold text-slate-700">Payment Method</h2>
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="space-y-4">
                <button
                  onClick={() => setSelectedPayment(method.id)}
                  className={`w-full flex items-center justify-between p-5 rounded-3xl border-2 transition-all duration-200 bg-white shadow-sm hover:shadow-md ${
                    selectedPayment === method.id ? 'border-green-600' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl bg-slate-50 ${method.color}`}>
                      <method.icon className="w-6 h-6" />
                    </div>
                    <span className={`font-bold text-lg ${selectedPayment === method.id ? 'text-slate-900' : 'text-slate-600'}`}>
                      {method.label}
                    </span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedPayment === method.id ? 'border-green-600 bg-green-600' : 'border-slate-200'
                  }`}>
                    {selectedPayment === method.id && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                  </div>
                </button>

                {selectedPayment === 'pix' && method.id === 'pix' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 border border-slate-100 rounded-3xl p-8 flex flex-col items-center space-y-6"
                  >
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-48 h-48 bg-slate-100 flex items-center justify-center rounded-xl">
                        <Zap className="w-24 h-24 text-purple-200" />
                        <div className="absolute flex flex-col items-center justify-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                          <span className="mb-2">QR CODE PIX</span>
                          <div className="grid grid-cols-4 gap-1">
                            {[...Array(16)].map((_, i) => (
                              <div key={i} className="w-2 h-2 bg-slate-300 rounded-sm" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="w-full space-y-3">
                      <p className="text-center text-sm font-medium text-slate-500">Copy the key below to pay in your bank:</p>
                      <div className="flex gap-2">
                        <div className="flex-1 bg-white border border-slate-200 rounded-xl p-3 font-mono text-xs text-slate-600 break-all">
                          00020126580014BR.GOV.BCB.PIX0136agroshop-pay-9922-4411-8833
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-auto py-3 rounded-xl border-slate-200 hover:bg-slate-50"
                          onClick={() => {
                            navigator.clipboard.writeText('00020126580014BR.GOV.BCB.PIX0136agroshop-pay-9922-4411-8833');
                            toast.success('PIX key copied!');
                          }}
                        >
                          Copy
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-purple-600 font-medium bg-purple-50 px-4 py-2 rounded-full">
                      <Zap className="w-3 h-3" />
                      Instant confirmation after payment
                    </div>
                  </motion.div>
                )}

                {selectedPayment === 'card' && method.id === 'card' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-6"
                  >
                    <div className="space-y-3">
                      <Label htmlFor="cardNumber" className="text-slate-900 font-bold text-base">Card Number</Label>
                      <Input 
                        id="cardNumber" 
                        placeholder="0000 0000 0000 0000" 
                        className="h-14 rounded-2xl border-slate-200 bg-white text-lg placeholder:text-slate-400"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <Label htmlFor="expiry" className="text-slate-900 font-bold text-base">Expiry Date</Label>
                        <Input 
                          id="expiry" 
                          placeholder="MM/YY" 
                          className="h-14 rounded-2xl border-slate-200 bg-white text-lg placeholder:text-slate-400"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="cvv" className="text-slate-900 font-bold text-base">CVV</Label>
                        <Input 
                          id="cvv" 
                          placeholder="123" 
                          className="h-14 rounded-2xl border-slate-200 bg-white text-lg placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedPayment === 'boleto' && method.id === 'boleto' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 border border-slate-100 rounded-3xl p-6"
                  >
                    <div className="bg-white border border-slate-100 rounded-2xl p-6">
                      <p className="text-slate-600 text-lg leading-relaxed">
                        The bank slip has a processing time of up to 2 business days. Delivery will be scheduled after confirmation.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </section>

        <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden">
          <CardContent className="p-8 space-y-6">
            <h3 className="font-bold text-2xl text-slate-900">Final Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Products Subtotal</span>
                <span>₦{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Dynamic Shipping</span>
                <span>₦{freight.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Service Fee (5%)</span>
                <span>₦{fee.toFixed(2)}</span>
              </div>
              
              <Separator className="bg-slate-100" />
              
              <div className="flex justify-between items-center pt-2">
                <span className="text-xl font-bold text-slate-900">Total to Pay</span>
                <span className="text-3xl font-black text-green-700 tracking-tight">₦{total.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              className="w-full bg-green-600 hover:bg-green-700 h-16 rounded-2xl text-xl font-bold shadow-lg shadow-green-200 transition-all active:scale-[0.98]"
              onClick={handlePayment}
              disabled={isProcessing || !selectedPayment}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin mr-3" />
                  Processing Payment...
                </>
              ) : (
                'Finish and Pay Now'
              )}
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-slate-400 text-xs">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>100% Secure Payment via AgroShop Pay</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
