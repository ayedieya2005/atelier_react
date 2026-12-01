import React from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useShoppingCart } from 'use-shopping-cart';

const PdfCart = () => {
  const { cartDetails, totalPrice } = useShoppingCart();

  const generatePDF = (tableRows, columns, isLandscape) => {
    const doc = new jsPDF({
      orientation: isLandscape ? "landscape" : 'portrait',
    });

    autoTable(doc, {
      head: columns,
      body: tableRows,
      startY: 20, // marge du haut
      headStyles: {
        fillColor: [241, 196, 15],
        fontSize: 12,
        halign: 'center',
      },
      columnStyles: {
        0: { cellWidth: 30, cellHeight: 20, halign: 'center' },
        1: { cellWidth: 'auto', halign: 'center', fontStyle: 'bold' },
        2: { cellWidth: 30, halign: 'center' },
        3: { cellWidth: 30, halign: 'center' },
        4: { cellWidth: 30, halign: 'center' },
      },
      styles: {
        valign: 'middle',
      },

      // Personnaliser les cellules avant leur affichage
      didParseCell: function (data) {
        if (data.section === 'body') {
          data.row.height = 20;
        }
        if (data.column.dataKey === 'image') {
          data.cell.text = ''; // l'image est dessinée dans didDrawCell
          data.cell.raw = `${data.cell.raw}`;
        }
      },

      // Ajouter l'image après le dessin de la cellule
      // (seulement si l'image est en base64 : une simple URL ne peut pas être insérée)
      didDrawCell: function (data) {
        if (data.row.section === 'body' && data.column.dataKey === 'image'
          && data.cell.raw && data.cell.raw.startsWith('data:image')) {
          doc.addImage(
            data.cell.raw,
            'PNG',
            data.cell.x + 5,
            data.cell.y + 2,
            13,
            16
          );
        }
      },
    });

    const date = Date().split(" ");
    // on utilise la date pour générer le nom du fichier
    const dateStr = date[0] + date[1] + date[2] + date[3] + date[4];
    // total
    doc.text(`Total : ${totalPrice.toFixed(3)} TND`, 14, 15);
    // nom du fichier PDF
    doc.save(`report_${dateStr}.pdf`);
  };

  const columnsPDF = [{
    image: "image",
    title: "Désignation",
    quantity: "Quantité",
    price: "Prix",
    STotal: "S/Total",
  }];

  return (
    <>
      <button
        style={{ color: "yellow", backgroundColor: "teal", height: 70, position: 'fixed', top: 150, left: 150, cursor: 'pointer' }}
        onClick={() => generatePDF(Object.values(cartDetails).map(item => ({
          image: item.image,
          title: item.title,
          quantity: item.quantity,
          price: item.price,
          STotal: (item.price * item.quantity).toFixed(3),
        })), columnsPDF, true)}
      >
        DOWNLOAD PDF
      </button>
    </>
  );
};

export default PdfCart;
