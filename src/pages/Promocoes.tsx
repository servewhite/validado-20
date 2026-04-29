import { ArrowLeft, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import StoreHeader from "@/components/StoreHeader";
import albumCover from "@/assets/album-cover.png";
import envelopesPack from "@/assets/envelopes-pack.png";

const combos = [
  {
    id: 1,
    title: "Combo 20 Envelopes",
    description: "20 envelopes para sua coleção!",
    price: 19.90,
    image: "https://i.postimg.cc/3R17VXQ9/20-ENVELOPES.png",
  },
  {
    id: 2,
    title: "Combo 50 Envelopes + 1 Carta Rara",
    description: "50 envelopes mais 1 carta rara exclusiva!",
    price: 29.90,
    image: "https://i.postimg.cc/qBcCBS46/20-ENVELOPES-(1).png",
  },
  {
    id: 3,
    title: "Combo 100 Envelopes + 2 Cartas Raras",
    description: "100 envelopes mais 2 cartas raras exclusivas!",
    price: 39.90,
    image: "https://i.postimg.cc/tCTC0MTR/20-ENVELOPES-(2).png",
  },
  {
    id: 4,
    title: "Combo 10 Cartas Ouro Raras",
    description: "10 cartas ouro raras para sua coleção!",
    price: 59.90,
    image: "https://i.postimg.cc/D0DV35jW/20-ENVELOPES-(3).png",
  },
];

const Promocoes = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <StoreHeader />
      <div className="max-w-7xl mx-auto pb-8">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-3 border-b border-border">
        <button onClick={() => navigate("/")} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Combos para você</h1>
      </div>

      {/* Combos Grid */}
      <div className="px-4 grid gap-4">
        {combos.map((combo) => (
          <div
            key={combo.id}
            className="border border-border rounded-xl overflow-hidden flex flex-col sm:flex-row"
          >
            <div className="bg-muted flex items-center justify-center p-4 sm:w-40 sm:min-h-[160px]">
              <img src={combo.image} alt={combo.title} className="h-28 object-contain" />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-foreground text-sm mb-1">{combo.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{combo.description}</p>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-extrabold text-foreground">
                    R$ {combo.price.toFixed(2).replace(".", ",")}
                  </p>
                </div>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg gap-1"
                  onClick={() => addItem({ id: combo.id, title: combo.title, price: combo.price, image: combo.image })}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Comprar
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Promocoes;
