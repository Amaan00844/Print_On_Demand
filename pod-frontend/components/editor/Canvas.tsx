'use client';

import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';
import { Button } from '@/components/ui/button';
import { 
  Upload, 
  Type, 
  Save, 
  Trash2, 
  Maximize2, 
  RotateCw,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CanvasProps {
  productImage?: string;
  onSave?: (json: any, preview: string) => void;
  onAddToCart?: (json: any, preview: string) => void;
}

export default function Canvas({ productImage, onSave, onAddToCart }: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [activeObject, setActiveObject] = useState<fabric.Object | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const newCanvas = new fabric.Canvas(canvasRef.current, {
      height: 600,
      width: 600,
      backgroundColor: '#ffffff',
      preserveObjectStacking: true,
    });

    // Custom styling for controls
    fabric.Object.prototype.transparentCorners = false;
    fabric.Object.prototype.cornerColor = '#000000';
    fabric.Object.prototype.cornerStyle = 'circle';
    fabric.Object.prototype.cornerStrokeColor = '#ffffff';
    fabric.Object.prototype.padding = 10;

    newCanvas.on('selection:created', (e) => setActiveObject(e.target || null));
    newCanvas.on('selection:updated', (e) => setActiveObject(e.target || null));
    newCanvas.on('selection:cleared', () => setActiveObject(null));

    setCanvas(newCanvas);

    return () => {
      newCanvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (canvas && productImage) {
      // Use Next.js Image Optimization API as a CORS proxy for external images
      const getProxiedUrl = (url: string) => {
        if (url.startsWith('http') && !url.includes(window.location.host)) {
          return `/_next/image?url=${encodeURIComponent(url)}&w=1200&q=90`;
        }
        return url;
      };

      const proxiedUrl = getProxiedUrl(productImage);

      fabric.Image.fromURL(proxiedUrl, (img) => {
        if (!img) {
          console.error('Failed to load image into canvas:', proxiedUrl);
          return;
        }

        const scale = Math.min(
          600 / (img.width || 1),
          600 / (img.height || 1)
        );
        
        canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas), {
          scaleX: scale,
          scaleY: scale,
          originX: 'center',
          originY: 'center',
          top: 300,
          left: 300
        });
      }, { crossOrigin: 'anonymous' });
    }
  }, [canvas, productImage]);

  const addText = () => {
    if (canvas) {
      const text = new fabric.IText('YOUR TEXT', {
        left: 300,
        top: 300,
        fontFamily: 'Arial',
        fill: '#000000',
        fontSize: 40,
        fontWeight: 'bold',
        originX: 'center',
        originY: 'center',
      });
      canvas.add(text);
      canvas.setActiveObject(text);
      canvas.renderAll();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && canvas) {
      const reader = new FileReader();
      reader.onload = (f) => {
        const data = f.target?.result as string;
        fabric.Image.fromURL(data, (img) => {
          img.scaleToWidth(250);
          canvas.add(img);
          canvas.centerObject(img);
          canvas.setActiveObject(img);
          canvas.renderAll();
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteSelected = () => {
    if (canvas && activeObject) {
      canvas.remove(activeObject);
      canvas.renderAll();
    }
  };

  const handleSave = () => {
    if (canvas && onSave) {
      const json = canvas.toJSON();
      const preview = canvas.toDataURL({ format: 'png', multiplier: 2 });
      onSave(json, preview);
    }
  };

  const handleAddToCartClick = () => {
    if (canvas && onAddToCart) {
      const json = canvas.toJSON();
      const preview = canvas.toDataURL({ format: 'png', multiplier: 2 });
      onAddToCart(json, preview);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Canvas Area */}
      <div className="relative group">
        <div className="relative z-10 p-2 bg-gray-100 rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-200">
          <div className="bg-white rounded-xl overflow-hidden">
            <canvas ref={canvasRef} className="max-w-full h-auto" />
          </div>
        </div>

        {/* Selection Controls (Floating) */}
        <AnimatePresence>
          {activeObject && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex gap-4 z-20"
            >
              <button 
                onClick={deleteSelected}
                className="px-6 py-3 bg-red-500 text-white rounded-full flex items-center gap-2 shadow-lg hover:bg-red-600 transition-all font-medium"
              >
                <Trash2 size={18} />
                Delete
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Control Panel */}
      <div className="w-full max-w-2xl space-y-6">
        <div className="bg-white p-8 rounded-2xl border-2 border-gray-200 space-y-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Design Tools</h3>
            <div className="grid grid-cols-2 gap-4">
              <label className="h-16 bg-black text-white hover:bg-gray-800 rounded-xl flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-wide transition-all cursor-pointer">
                <Upload size={20} />
                Upload Image
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
              <button 
                onClick={addText}
                className="h-16 bg-gray-100 border-2 border-gray-300 text-gray-700 hover:bg-gray-200 rounded-xl flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-wide transition-all"
              >
                <Type size={20} />
                Add Text
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 grid grid-cols-2 gap-4">
            {onSave && (
              <Button 
                onClick={handleSave}
                className="h-14 bg-white border-2 border-black text-black hover:bg-black hover:text-white rounded-full font-bold text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Save Design
              </Button>
            )}
            {onAddToCart && (
              <Button 
                onClick={handleAddToCartClick}
                className="h-14 bg-black text-white hover:bg-gray-800 rounded-full font-bold text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                Add to Cart
              </Button>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">💡 Tip: Upload high-resolution images for best print quality</span>
          </div>
        </div>
      </div>
    </div>
  );
}
