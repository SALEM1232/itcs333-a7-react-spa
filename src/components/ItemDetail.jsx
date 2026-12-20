
import React from 'react';

export default function ItemDetail({ item }) {
  if (!item) return null;
  return (
    <div>
      <h2>{item.name}</h2>
      <p>Price: ${item.price ?? 0}</p>
    </div>
  );
}
