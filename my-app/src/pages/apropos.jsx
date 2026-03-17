import React from 'react';
import image from '../assets/comp.png';

const Apropos = () => {

    const entrepriseInfos = [

        { label: "Nom", value: "Ma Société" },
        { label: "Fonction", value: "Fournisseur de solutions informatiques" },
        { label: "Services", value: "Développement de logiciels, Maintenance, Consultation" }

    ]
    return (
        <div className="container mt-5">
            <div className="card shadow-sm mx-auto" style={{ maxWidth: '700px', borderRadius: '15px' }}>
                <div className="card-body">

                    <h2 className="text-center mb-4 fw-bold">À propos de l'entreprise</h2>

                    <div className="row align-items-center mt-4">

                        <div className="col-md-4 text-center">
                            <img
                                src={image}
                                alt="Company Logo"
                                className="img-fluid rounded-circle border p-2 bg-light"
                                style={{ width: '150px', height: '150px', objectFit: 'contain' }}
                            />
                        </div>


                        <div className="col-md-8">

                            {entrepriseInfos.map((item, index) => (
                                <p key={index} className='mb-2 text-secondary' >
                                    <strong className="text-dark">{item.label}:</strong> {item.value}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Apropos;
