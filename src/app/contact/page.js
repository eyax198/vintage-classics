'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' });
  const [envoye, setEnvoye] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis :', form);
    setEnvoye(true);
  };

  return (
    <>
      {/* EN-TÊTE */}
      <header className="page-header">
        <div className="container">
          <p className="eyebrow">Nous écrire</p>
          <h1>Contact</h1>
          <div className="chrome-line" />
          <p className="page-desc">
            Une question sur une pièce, un modèle, ou juste l&apos;envie d&apos;échanger
            avec des passionnés ? On vous lit.
          </p>
        </div>
      </header>

      {/* SECTION */}
      <section className="contact-section">
        <div className="contact-grid">

          {/* Infos */}
          <aside className="contact-infos">
            <div>
              <span className="info-label">Localisation</span>
              <p>Atelier VintageClassics<br />12 Rue des Carrossiers<br />75015 Paris</p>
            </div>
            <div>
              <span className="info-label">Horaires</span>
              <p>Lundi – Vendredi<br />9h00 – 18h00</p>
            </div>
            <div>
              <span className="info-label">Email</span>
              <p>contact@vintageclassics.fr</p>
            </div>
            <div>
              <span className="info-label">Téléphone</span>
              <p>+33 1 45 67 89 00</p>
            </div>
          </aside>

          {/* Formulaire / Confirmation */}
          <div>
            {envoye ? (
              <div className="confirmation">
                <div className="confirmation-icone">✓</div>
                <h3>Message envoyé</h3>
                <p>Merci {form.nom}, nous reviendrons vers vous dans les plus brefs délais.</p>
                <button
                  className="btn-primary"
                  onClick={() => {
                    setEnvoye(false);
                    setForm({ nom: '', email: '', sujet: '', message: '' });
                  }}
                >
                  Nouveau message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="formulaire">
                <div className="champ-groupe">
                  <div className="champ">
                    <label htmlFor="nom">Nom complet</label>
                    <input type="text" id="nom" name="nom" value={form.nom}
                      onChange={handleChange} placeholder="Jean Dupont" required />
                  </div>
                  <div className="champ">
                    <label htmlFor="email">Adresse email</label>
                    <input type="email" id="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="jean@exemple.fr" required />
                  </div>
                </div>

                <div className="champ">
                  <label htmlFor="sujet">Sujet</label>
                  <select id="sujet" name="sujet" value={form.sujet} onChange={handleChange} required>
                    <option value="">Choisissez un sujet</option>
                    <option value="acquisition">Acquisition d&apos;un véhicule</option>
                    <option value="estimation">Estimation de collection</option>
                    <option value="restauration">Projet de restauration</option>
                    <option value="autre">Autre question</option>
                  </select>
                </div>

                <div className="champ">
                  <label htmlFor="message">Votre message</label>
                  <textarea id="message" name="message" value={form.message}
                    onChange={handleChange} placeholder="Décrivez votre demande..." rows={6} required />
                </div>

                <button type="submit" className="btn-primary">Envoyer le message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}