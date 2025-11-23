import React, { useEffect, useState } from "react";
import { auth, db } from "../config/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function Locais() {
  const [nomelocal, setNomelocal] = useState("");
  const [locais, setLocais] = useState([]);

  const colecaoLocais = collection(db, "locais");

  const addLocal = async () => {
    if (!nomelocal) return;

    let descricao;
    try {
      descricao = `Descrição automática para: ${nomelocal}`;
    } catch (error) {
      console.error("Erro ao gerar descrição:", error);
      descricao = "Descrição não disponível";
    }

    await addDoc(colecaoLocais, {
      name: nomelocal,
      descricao: descricao,
      user: auth.currentUser.uid,
    });

    setNomelocal("");

    const data = await getDocs(colecaoLocais);
    setLocais(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    const fetchLocais = async () => {
      const data = await getDocs(colecaoLocais);
      setLocais(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };

    fetchLocais();
  }, []);

  return (
    <div>
      <h2>Locais</h2>

      <input
        type="text"
        placeholder="Nome do local"
        value={nomelocal}
        onChange={(e) => setNomelocal(e.target.value)}
      />

      <button onClick={addLocal}>Adicionar</button>

      <ul>
        {locais.map((local) => (
          <li key={local.id}>
            <strong>{local.name}</strong>: {local.descricao || "Sem descrição"}
          </li>
        ))}
      </ul>
    </div>
  );
}
