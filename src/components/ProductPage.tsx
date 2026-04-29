import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import albumCover from "@/assets/album-cover.png";
import envelopesPack from "@/assets/envelopes-pack.png";

const ProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const navigate = useNavigate();
  const { addItem } = useCart();

  const images = [albumCover, envelopesPack];
  const price = 69.90;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <nav className="px-4 py-3 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors">Home</a>
      </nav>

      {/* Product Title */}
      <div className="px-4 pb-4">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
          Álbum Capa dura da Copa do Mundo 2026 mais 20 Envelopes
        </h1>
        <Badge className="mt-3 bg-badge-green text-badge-green-foreground hover:bg-badge-green border-0 rounded-full px-4 py-1 text-sm font-semibold">
          Pré-venda
        </Badge>
      </div>

      {/* Product Images */}
      <div className="px-4 pb-6">
        <div className="bg-muted rounded-xl p-6 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
          <img
            src={images[selectedImage]}
            alt="Produto"
            className="max-h-[350px] object-contain transition-all duration-300"
          />
        </div>
        <div className="flex gap-3 mt-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(i)}
              className={`w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
                selectedImage === i ? "border-brand-red shadow-md" : "border-border"
              }`}
            >
              <img src={img} alt={`Imagem ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      {/* Breadcrumb */}
      <nav className="px-4 py-3 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors">Home</a>
      </nav>

      {/* Price & Add to Cart */}
      <div className="px-4 py-6 border-t border-border">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm text-muted-foreground line-through">R$ 119,90</span>
          <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-semibold">-25%</span>
        </div>
        <p className="text-3xl font-extrabold text-foreground mb-1">
          R$ {price.toFixed(2).replace(".", ",")}
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          ou 3x de R$ {(price / 3).toFixed(2).replace(".", ",")} sem juros
        </p>

        <Button
          onClick={() => {
            addItem({ id: 0, title: "Álbum Capa dura da Copa do Mundo 2026 mais 20 Envelopes", price, image: albumCover });
            navigate("/promocoes");
          }}
          className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
        >
          Comprar Agora
        </Button>
      </div>

      {/* Features */}
      <div className="px-4 py-6 grid grid-cols-3 gap-3 border-t border-border">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Truck className="w-5 h-5 text-brand-red" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Frete Grátis</span>
        </div>
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Shield className="w-5 h-5 text-brand-red" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Compra Segura</span>
        </div>
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <RotateCcw className="w-5 h-5 text-brand-red" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Troca Fácil</span>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 py-6 border-t border-border">
        <h2 className="text-lg font-bold text-foreground mb-3">Descrição do Produto</h2>
        <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
          <p>
            As emoções do maior espetáculo esportivo do mundo eternizadas no maior álbum de figurinhas de todos os tempos! Uma coleção completa, com todas as seleções classificadas, cromos especiais e todos os detalhes para você acompanhar de pertinho a disputa pela taça da Copa do Mundo da FIFA 2026™!
          </p>
          <p>
            O álbum tem 980 cromos, sendo 68 deles especiais, e contempla as 48 seleções que participam do Mundial de 2026, que acontece entre junho e julho no México, nos Estados Unidos e no Canadá.
          </p>
          <p className="font-bold text-foreground">FICHA TÉCNICA</p>
          <p>
            Álbum brochura formato fechado: 232 x 270 mm, 112 páginas + capa / Miolo e capa: 4 cores / Álbum capa dura formato fechado: 232 x 27 mm, 112 páginas + capa / Miolo e capa: 4 cores ou versão com acabamento metalizado / 980 cromos formato 49 x 65 mm (912 em couché, 68 especiais em papel metalizado). Envelopes no formato 80 x 100 mm com 7 cromos.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-brand-dark text-background px-4 py-6 mt-4">
        <p className="text-center text-sm opacity-70">
          Panini Brasil Ltda. CNPJ 58.732.058/0001-00. Alameda Caiapós, 425. Tamboré/SP. 06460-110
        </p>
      </footer>
    </div>
  );
};

export default ProductPage;
