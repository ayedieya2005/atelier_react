import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';

function AddArticle() {
  const navigate = useNavigate();
  const [reference, setReference] = useState('');
  const [designation, setDesignation] = useState('');
  const [marque, setMarque] = useState('');
  const [prixAchat, setPrixAchat] = useState('');
  const [prixVente, setPrixVente] = useState('');
  const [qtestock, setQtestock] = useState('');
  const [imageartpetitf, setImageartpetitf] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      reference,
      designation,
      marque,
      prixAchat: Number(prixAchat),
      prixVente: Number(prixVente),
      qtestock: Number(qtestock),
      imageartpetitf,
    };

    // Ajout dans la base (json-server génère l'id automatiquement)
    axios.post('http://localhost:3001/produits', newProduct)
      .then((res) => {
        console.log(res);
        navigate('/articles');
      })
      .catch((error) => {
        console.log(error);
        alert('Erreur ! Insertion non effectuée');
      });
  };

  return (
    <div className="container my-3">
      <h2>Ajout d'un produit</h2>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Référence"
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Désignation"
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Marque"
              type="text"
              value={marque}
              onChange={(e) => setMarque(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Prix Achat"
              type="number" step="0.01"
              value={prixAchat}
              onChange={(e) => setPrixAchat(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Prix Vente"
              type="number" step="0.01"
              value={prixVente}
              onChange={(e) => setPrixVente(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Quantité"
              type="number"
              value={qtestock}
              onChange={(e) => setQtestock(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Image (URL)"
              type="text"
              value={imageartpetitf}
              onChange={(e) => setImageartpetitf(e.target.value)}
              required
            />
          </div>
          <div className="col-12">
            {imageartpetitf ? <img src={imageartpetitf} alt="Aperçu" width="70" /> : null}
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-success">Valider</button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddArticle;
