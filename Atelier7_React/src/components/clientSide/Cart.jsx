import React from 'react';
import { useShoppingCart } from 'use-shopping-cart';
import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';
import Plus from '@mui/icons-material/AddAlarm';
import Minus from '@mui/icons-material/RemoveCircle';
import Delete from '@mui/icons-material/Delete';
import StripeCheckout from 'react-stripe-checkout';

// Coller ici votre clé publique Stripe (pk_test_...)
const STRIPE_KEY = "Coller ici votre pk_test";

const Cart = () => {
  const { cartDetails, removeItem, clearCart, totalPrice,
    cartCount, incrementItem, decrementItem } = useShoppingCart();

  const navigate = useNavigate();
  const [payment, setpayment] = React.useState(false);

  const onToken = (token) => {
    // pour finaliser la transaction vous pouvez aussi envoyer le token au backend
    console.log(token);
    // vider le cart
    clearCart();
    // naviguer vers la page d'accueil
    navigate('/');
  };

  const commander = () => {
    if (STRIPE_KEY.startsWith("Coller")) {
      alert("Collez d'abord votre clé publique Stripe (pk_test_...) dans Cart.jsx");
      return;
    }
    setpayment(true);
  };

  const more = () => {
    navigate('/');
  };

  const clear = () => {
    clearCart();
  };

  const imprimer = () => {
    navigate('/pdfCart');
  };

  if (cartCount === 0) return <h1 className="container my-4">Cart Empty</h1>;

  return (
    <div>
      {payment ? (
        <StripeCheckout
          token={onToken}
          stripeKey={STRIPE_KEY}
          amount={Math.round(totalPrice * 100)} // Montant en centimes
          currency="USD" // Devise
        />
      ) : null}

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-8">
            {cartDetails && Object.values(cartDetails).map((item) => (
              <div key={item.id}>
                <img
                  alt={item.title}
                  style={{ margin: "0 auto", maxHeight: "100px" }}
                  src={item.image}
                  className="img-fluid d-block"
                />
                <h5>{item.title}</h5>
                <p>Prix: {item.price} TND</p>
                <p>Qté: {item.quantity}</p>
                <button
                  onClick={() => {
                    if (item.quantity < item.qtestock) {
                      incrementItem(item.id);
                    } else {
                      alert("Quantité stock indisponible");
                    }
                  }}
                >
                  <Plus color="success" />
                </button>
                {item.quantity > 1 && (
                  <button onClick={() => decrementItem(item.id)}>
                    <Minus color="warning" />
                  </button>
                )}
                {item.quantity === 1 && (
                  <button onClick={() => removeItem(item.id)}>
                    <Delete color="error" />
                  </button>
                )}
                <hr />
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <Button color="error" variant="outlined" onClick={more}>
              Ajouter des articles
            </Button>
            <p>Total Articles</p>
            <h4>{cartCount}</h4>
            <p>Total Payement</p>
            <h3>{totalPrice.toFixed(3)} TND</h3>
            <hr />
            <div>
              <Button color="secondary" variant="outlined" onClick={imprimer}>
                Imprimer PDF
              </Button>
              <Button color="warning" variant="outlined" onClick={commander}>
                Commander
              </Button>
              <Button color="info" variant="outlined" onClick={clear}>
                Annuler
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
