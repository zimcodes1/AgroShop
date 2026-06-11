import { motion } from 'framer-motion';
import { ShoppingCart, Star, Clock, ChevronRight, TrendingUp, Leaf, Truck } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/mock';
import { useStalls } from '../context/StallsContext';
import { Product } from '../types';

export default function HomePage() {
  const { stalls, stallProducts } = useStalls();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = ['Fruits', 'Vegetables', 'Tubers', 'Grains', 'Eggs', 'Spices'];

  // Combine static products with dynamic products from stalls
  const allAvailableProducts = useMemo(() => {
    const dynamicProducts = stallProducts.map(sp => sp.product).filter(Boolean) as Product[];
    return [...PRODUCTS, ...dynamicProducts];
  }, [stallProducts]);

  // Group products by grupo_base for display
  const groupedProducts = useMemo(() => {
    return Object.values(
      allAvailableProducts.reduce((acc, p) => {
        if (!acc[p.grupo_base]) {
          acc[p.grupo_base] = {
            id: p.grupo_base,
            grupo_base: p.grupo_base,
            nome_exibicao: p.nome_exibicao,
            categoria: p.categoria,
            unidade_medida: p.unidade_medida,
            image: p.image,
          };
        }
        return acc;
      }, {} as Record<string, any>)
    );
  }, [allAvailableProducts]);

  const filteredProducts = activeCategory 
    ? groupedProducts.filter(p => p.categoria === activeCategory)
    : groupedProducts.slice(0, 8);

  // Get new stalls
  const newStalls = stalls.filter(s => s.isNew).slice(0, 3);
  const topStalls = stalls.filter(s => !s.isNew).slice(0, 3);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200" 
          alt="AgroShop" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center px-8 md:px-16 space-y-4">
          <Badge className="w-fit bg-green-500 hover:bg-green-600 border-none">Today's Updated Prices</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            The Best from the Farm <br /> <span className="text-green-400">Straight to You</span>
          </h1>
          <p className="text-slate-200 max-w-md text-lg">
            Stock your business or home with fresh products directly from AgroShop. Guaranteed savings and quality.
          </p>
          <div className="flex gap-4">
            <Link to="/products">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">Shop Now</Button>
            </Link>
            <Link to="/stalls">
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">View Stalls</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Leaf, title: '100% Fresh', desc: 'Harvested and delivered the same day.', color: 'bg-green-100 text-green-600' },
          { icon: TrendingUp, title: 'Wholesale Price', desc: 'Save by buying directly from the source.', color: 'bg-blue-100 text-blue-600' },
          { icon: Truck, title: 'Fast Delivery', desc: 'Own logistics across the entire region.', color: 'bg-orange-100 text-orange-600' },
        ].map((f, i) => (
          <Card key={i} className="border-none shadow-sm bg-white">
            <CardContent className="p-6 flex items-start gap-4">
              <div className={`p-3 rounded-2xl ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{f.title}</h3>
                <p className="text-slate-500 text-sm">{f.desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold">Categories</h2>
          <Link to="/products" className="text-green-600 text-sm font-medium flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <Button 
            variant={activeCategory === null ? 'default' : 'outline'}
            className={`rounded-full px-6 whitespace-nowrap transition-all border-none ${
              activeCategory === null 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
            onClick={() => setActiveCategory(null)}
          >
            All
          </Button>
          {categories.map((cat) => (
            <Button 
              key={cat} 
              variant={activeCategory === cat ? 'default' : 'outline'}
              className={`rounded-full px-6 whitespace-nowrap transition-all border-none ${
                activeCategory === cat 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold">
            {activeCategory ? `Products in ${activeCategory}` : "Today's Highlights"}
          </h2>
          <Link to="/products" className="text-green-600 text-sm font-medium flex items-center gap-1">
            View more <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredProducts.map((p) => (
            <Link key={p.id} to={`/products/${p.grupo_base}`}>
              <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group">
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.nome_exibicao} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <Badge className="absolute top-2 left-2 bg-green-100/90 text-green-700 backdrop-blur-sm border-none font-bold">
                    {p.categoria}
                  </Badge>
                </div>
                <CardContent className="p-3 space-y-1">
                  <h3 className="font-bold text-sm md:text-base line-clamp-1">{p.nome_exibicao}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">Unit: {p.unidade_medida}</span>
                    <span className="text-green-600 font-bold">View Prices</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400">
              No products found in this category.
            </div>
          )}
        </div>
      </section>

      {/* Featured Stalls */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold">Top Stalls</h2>
          <Link to="/stalls" className="text-green-600 text-sm font-medium flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topStalls.map((s) => (
            <Link key={s.id} to={`/stalls/${s.id}`}>
              <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group relative">
                <div className="h-32 relative">
                  <img 
                    src={s.image} 
                    alt={s.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <Badge className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 border-none flex gap-1 items-center">
                    <Star className="w-3 h-3 fill-current" /> {s.rating}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg">{s.name}</h3>
                  <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                    <Clock className="w-4 h-4" />
                    <span>{s.location}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* New Stalls Section */}
      {newStalls.length > 0 && (
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">New Stalls</h2>
              <Badge className="bg-green-500 text-white border-none animate-pulse">JUST ARRIVED</Badge>
            </div>
            <Link to="/stalls" className="text-green-600 text-sm font-medium flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newStalls.map((s) => (
              <Link key={s.id} to={`/stalls/${s.id}`}>
                <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group relative">
                  <Badge className="absolute top-3 left-3 z-10 bg-green-400 text-green-950 border-none font-black px-3 py-1 text-xs shadow-lg shadow-green-500/20">
                    NEW
                  </Badge>
                  <div className="h-32 relative">
                    <img 
                      src={s.image} 
                      alt={s.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <Badge className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 border-none flex gap-1 items-center">
                      <Star className="w-3 h-3 fill-current" /> {s.rating}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg">{s.name}</h3>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                      <Clock className="w-4 h-4" />
                      <span>{s.location}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Seller CTA Banner */}
      <section className="bg-slate-900 rounded-[32px] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-200">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-600/20 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -ml-32 -mb-32" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <Badge className="bg-green-500 hover:bg-green-600 border-none px-3 py-1">For Producers</Badge>
            <h2 className="text-3xl md:text-4xl font-black leading-tight">
              Join 150+ stalls <br /> <span className="text-green-400">already selling online on AgroShop today.</span>
            </h2>
            <p className="text-slate-400 max-w-md text-lg">
              Join the largest agricultural marketplace and sell to thousands of buyers every day.
            </p>
          </div>
          <Link to="/seller-registration">
            <Button size="lg" className="h-16 px-10 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-black text-xl shadow-xl shadow-green-900/20 transition-all active:scale-[0.98]">
              Activate My Stall
            </Button>
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
