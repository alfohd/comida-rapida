"use client";

import React, { useState } from 'react';
import { ShoppingCart, Instagram, Facebook, MapPin, Flame, Star } from 'lucide-react';

// --- Tipos y Datos ---
type Category = 'hamburguesas' | 'perros' | 'salchipapas' | 'pizzas' | 'bebidas';

interface MenuItem {
  id: number;
  nombre: string;
  precio: string;
  descripcion: string;
  categoria: Category;
  imagen: string;
  popular?: boolean;
}

const MENU_DATA: MenuItem[] = [
  // HAMBURGUESAS
  { id: 1, categoria: 'hamburguesas', nombre: 'La Callejera Pro', precio: '$22.000', descripcion: 'Carne artesanal, queso fundido, ripio y salsa secreta.', imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500', popular: true },
  { id: 2, categoria: 'hamburguesas', nombre: 'Doble Dinamita', precio: '$32.000', descripcion: 'Doble carne, doble tocino y huevo frito.', imagen: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=500' },
  { id: 3, categoria: 'hamburguesas', nombre: 'Monster BBQ', precio: '$26.500', descripcion: 'Aros de cebolla, salsa BBQ y queso cheddar.', imagen: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=500' },
  
  // SALCHIPAPAS
  { id: 4, categoria: 'salchipapas', nombre: 'Súper Volcán', precio: '$28.000', descripcion: 'Papa amarilla, salchicha premium, queso y costilla.', imagen: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=500', popular: true },
  { id: 5, categoria: 'salchipapas', nombre: 'Papas Callejeras', precio: '$18.000', descripcion: 'Papas fritas, salchicha picada, pollo desmechado y salsas.', imagen: 'https://images.unsplash.com/photo-1623238913973-21e45cced554?q=80&w=500' },
  { id: 6, categoria: 'salchipapas', nombre: 'Trifásica Urbana', precio: '$35.000', descripcion: 'Res, cerdo, pollo, chorizo y una montaña de queso.', imagen: 'https://images.unsplash.com/photo-1573016608734-1cd9683da2f0?q=80&w=500' },

  // PERROS
  { id: 7, categoria: 'perros', nombre: 'Perro XL Explosivo', precio: '$15.000', descripcion: 'Salchicha americana, ripio de papa y tocino picado.', imagen: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?q=80&w=500', popular: true },
  { id: 8, categoria: 'perros', nombre: 'Suizo Especial', precio: '$19.000', descripcion: 'Salchicha suiza, queso mozzarella y cebolla grillé.', imagen: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?q=80&w=500' },
  { id: 9, categoria: 'perros', nombre: 'Mexican Dog', precio: '$17.500', descripcion: 'Chilorio, jalapeños, guacamole y pico de gallo.', imagen: 'https://images.unsplash.com/photo-1534352592544-793547101377?q=80&w=500' },

  // PIZZAS
  { id: 10, categoria: 'pizzas', nombre: 'Pizza Urbana XL', precio: '$35.000', descripcion: 'Pepperoni, champiñones y mucho borde de queso.', imagen: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500' },
  { id: 11, categoria: 'pizzas', nombre: 'Hawaiana del Barrio', precio: '$32.000', descripcion: 'Jamón premium, piña caramelizada y extra queso.', imagen: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500' },
  { id: 12, categoria: 'pizzas', nombre: 'Carnívora', precio: '$38.000', descripcion: 'Tocino, chorizo, carne desmechada y salami.', imagen: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=500', popular: true },

  // BEBIDAS
  { id: 13, categoria: 'bebidas', nombre: 'Limonada de Coco', precio: '$8.500', descripcion: 'Refrescante, cremosa y ultra fría.', imagen: 'https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=500' },
  { id: 14, categoria: 'bebidas', nombre: 'Malteada Choco-Boom', precio: '$12.000', descripcion: 'Chocolate, crema batida y trozos de brownie.', imagen: 'https://images.unsplash.com/photo-1563805042-7684c849a135?q=80&w=500' },
  { id: 15, categoria: 'bebidas', nombre: 'Soda Italiana Berry', precio: '$9.000', descripcion: 'Frutos rojos, gas y mucho hielo.', imagen: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=500' },
];

export default function StreetFoodLanding() {
  const [activeTab, setActiveTab] = useState<Category>('hamburguesas');

  const filteredItems = MENU_DATA.filter(item => item.categoria === activeTab);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-yellow-500 selection:text-black">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-xl border-b border-yellow-500/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* LOGO EXPLOSIVO */}
          <div className="flex items-center gap-2 group cursor-pointer">
             <div className="bg-yellow-500 p-2 rotate-12 group-hover:rotate-0 transition-transform duration-300 shadow-[0_0_20px_rgba(234,179,8,0.5)]">
                <Flame className="text-black fill-black" size={28} />
             </div>
             <h1 className="text-3xl font-black tracking-tighter italic">
                STREET<span className="text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]">FOOD</span>
             </h1>
          </div>
          
          <div className="hidden md:flex gap-10 font-black uppercase text-xs tracking-[0.2em]">
            <a href="#inicio" className="hover:text-yellow-500 transition-colors">Inicio</a>
            <a href="#menu" className="hover:text-yellow-500 transition-colors">La Carta</a>
            <a href="#ubicacion" className="hover:text-yellow-500 transition-colors">Ubicación</a>
          </div>

          <button className="bg-white text-black px-6 py-2.5 rounded-none font-black flex items-center gap-2 hover:bg-yellow-500 transition-all active:scale-95 shadow-lg shadow-white/5">
            <ShoppingCart size={18} /> PEDIR
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black z-0">
            <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1500" 
            className="w-full h-full object-cover opacity-50 scale-105 animate-pulse-slow"
            alt="Hero background"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/80 z-10" />
        
        <div className="relative z-20 text-center px-4">
          <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-4 py-1.5 font-black uppercase text-[10px] tracking-widest mb-6 -rotate-2">
            <Star size={14} className="fill-black" /> ¡El sabor que manda en la calle!
          </div>
          <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-[0.85] tracking-tighter">
            SABORES <br/>
            <span className="text-transparent stroke-text">BRUTALES</span>
          </h2>
          <p className="mt-8 text-lg md:text-2xl text-zinc-300 max-w-2xl mx-auto font-medium leading-relaxed">
            No somos gourmet, somos <span className="text-yellow-500 underline decoration-2 underline-offset-4">callejeros de corazón</span>. Ingredientes frescos, porciones gigantes.
          </p>
          <div className="mt-12">
            <a href="#menu" className="inline-block bg-yellow-500 text-black px-12 py-5 font-black uppercase italic text-lg hover:bg-white transition-colors skew-x-[-12deg]">
                <span className="inline-block skew-x-[12deg]">¡QUIERO COMER YA!</span>
            </a>
          </div>
        </div>
      </section>

      {/* --- MENÚ INTERACTIVO --- */}
      <section id="menu" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                <div>
                    <h3 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">NUESTRA <span className="text-yellow-500">CARTA</span></h3>
                    <p className="text-zinc-500 mt-4 text-lg">Selecciona tu bando y prepárate para la explosión.</p>
                </div>

                {/* Botones de Categoría */}
                <div className="flex flex-wrap gap-2">
                    {(['hamburguesas', 'perros', 'salchipapas', 'pizzas', 'bebidas'] as Category[]).map((cat) => (
                        <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-6 py-3 font-black uppercase text-[10px] tracking-widest transition-all border-b-4 ${
                            activeTab === cat 
                            ? 'bg-yellow-500 border-yellow-700 text-black translate-y-[-4px]' 
                            : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-white'
                        }`}
                        >
                        {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid de Productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredItems.map((item) => (
                <div key={item.id} className="group relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 hover:border-yellow-500/50 transition-all duration-300">
                {item.popular && (
                    <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[10px] font-black px-2 py-1 uppercase tracking-tighter italic">
                        TOP VENTAS
                    </div>
                )}
                <div className="aspect-[4/3] overflow-hidden">
                    <img 
                    src={item.imagen} 
                    alt={item.nombre} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0"
                    />
                </div>
                <div className="p-8">
                    <div className="flex justify-between items-start mb-3">
                    <h4 className="text-2xl font-black uppercase italic leading-none">{item.nombre}</h4>
                    <span className="text-yellow-500 font-black text-xl">{item.precio}</span>
                    </div>
                    <p className="text-zinc-400 text-sm mb-8 leading-relaxed line-clamp-2">{item.descripcion}</p>
                    <button className="w-full py-4 bg-transparent border-2 border-white/10 text-white font-black uppercase text-[10px] tracking-widest hover:bg-yellow-500 hover:border-yellow-500 hover:text-black transition-all">
                        Añadir al carrito
                    </button>
                </div>
                </div>
            ))}
            </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="ubicacion" className="bg-black py-24 border-t border-yellow-500/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
                <div className="bg-yellow-500 p-1.5 rotate-12"><Flame size={20} className="fill-black text-black" /></div>
                <h4 className="text-2xl font-black italic">STREET FOOD</h4>
            </div>
            <p className="text-zinc-500 max-w-xs mx-auto md:mx-0">Nacidos en el asfalto, creados para saciar el hambre más feroz.</p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-zinc-900 rounded-none hover:bg-yellow-500 hover:text-black transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-zinc-900 rounded-none hover:bg-yellow-500 hover:text-black transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h5 className="font-black uppercase italic mb-6 tracking-widest text-yellow-500">¿Hambre? Caiga pues</h5>
            <div className="space-y-4">
                <p className="flex items-start justify-center md:justify-start gap-3 text-zinc-400">
                <MapPin size={24} className="text-yellow-500 shrink-0" /> 
                <span>Calle de la Diversión #45-20<br/><span className="text-xs text-zinc-600">Esquina del Sabor, Ciudad Foodie</span></span>
                </p>
                <p className="text-zinc-400 font-bold">Dom-Jue: 4PM - 11PM</p>
                <p className="text-zinc-400 font-bold">Vie-Sab: 4PM - 2AM</p>
            </div>
          </div>

          <div className="bg-yellow-500 p-8 text-black -rotate-2">
            <h5 className="font-black uppercase italic mb-4 text-2xl">¡DOMICILIOS!</h5>
            <p className="font-bold mb-6">Si no puedes venir, te lo llevamos volando.</p>
            <a href="tel:1234567" className="block text-center bg-black text-white py-4 font-black text-xl hover:bg-zinc-800 transition-colors">
                300 123 4567
            </a>
          </div>
        </div>
      </footer>

      {/* CSS Extra para el efecto de texto bordeado */}
      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 2px white;
        }
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}