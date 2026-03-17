import React, { useState } from 'react';

const ListDeparts = () => {
    const [depart, setDepart] = useState([{ id: 1, nom: "IT" }, { id: 2, nom: "RH" }, { id: 3, nom: "LVR" }]);
    const [inpvalue, setInpuvalue] = useState('');
    const [editng, setEditing] = useState(-1);


    const handleCambios = (e) => {
        setInpuvalue(e.target.value)

    }

    const handleEditStart = (index,nom) => {
        setInpuvalue(nom);
        setEditing(index)
    }
    const HandleAjout = (e) => {
        e.preventDefault();

        if (inpvalue) {
            if (editng > -1) {
                var list = depart.map((e)=> e.id === editng ?{ ...e, nom: inpvalue} :e );
            
                setDepart(list);
                setEditing(-1);

            } else {
                const newdep = { id: depart[depart.length - 1].id + 1, nom: inpvalue }
                setDepart([...depart, newdep]);


            }
            setInpuvalue('');
        }


    }

    const handleEliminar = (aEliminar) => {

        const newList = depart.filter((item) => item.id !== aEliminar);
        setDepart(newList)
    }





    return (
        <div className="container mt-5">
            <div className="card shadow-sm mx-auto" style={{ maxWidth: '700px', borderRadius: '15px' }}>
                <div className="card-body">

                    <h2 className="text-center mb-4 fw-bold">Liste des départements</h2>

                    <div className="mb-4 shadow-sm p-3 bg-light rounded border">
                        <form onSubmit={HandleAjout} className="input-group">
                            <input type="text" onChange={handleCambios} value={inpvalue} className="form-control" />
                            <button className={`btn ${editng > -1 ? 'btn-success' : 'btn-primary'}`} type='submit'>{editng > -1 ? 'modifier' : 'Ajouter'}</button>
                        </form>
                    </div>
                    <table className="table table-hover w-100 mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>
                                    ID
                                </th>
                                <th>
                                    Département
                                </th>
                                <th>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {depart && depart.map((e, i) => (
                                <tr key={i}>

                                    <td>{e.id}</td>
                                    <td>{e.nom}</td>
                                    <td><button className='btn btn-warning' onClick={() => handleEditStart(e.id,e.nom)}>Éditer</button> <button className='btn btn-danger' onClick={() => handleEliminar(e.id)}>X</button></td>
                                </tr>
                            ))}

                        </tbody>
                    </table>



                </div>
            </div>
        </div>
    );
}

export default ListDeparts;
