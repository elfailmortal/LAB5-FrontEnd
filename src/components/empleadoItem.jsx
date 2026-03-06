import React from 'react';
const EmpleadoItem = ({ empleado, onDelete, onEdit }) => {
    return (
        <div className="empleado-item">
            <div className="empleado-info">
                <h3>{empleado.nombre}</h3>
                <p><strong>Empresa:</strong> {empleado.empresa || 'No especificada'}</p>
                <p><strong>Edad:</strong> {empleado.edad || 'No especificada'}</p>
                <p><strong>Rol:</strong> {empleado.rol || 'No especificada'}</p>
                <p><strong>Correo:</strong> {empleado.correo || 'No especificada'}</p>
            </div>
            <div className="empleado-actions">
                <button onClick={onEdit} className="edit-btn">Editar</button>
                <button onClick={onDelete} className="delete-btn">Eliminar</button>
            </div>
        </div>
    );
};
export default EmpleadoItem;