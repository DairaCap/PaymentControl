import React from 'react';
import './Modal.css';

/*
 * @author: Daira
 * @date: 2026-01-22, Jan 22, 2026
 * @description: Modal Window para registrar gastos
 */


interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const Modal  = ({ isOpen, onClose }: ModalProps) => {
    if (!isOpen) return null;

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        console.log("Spending saved!");
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>Registrar Gasto</h2>
                <form className="modal-form" onSubmit={handleSubmit}>
                    <input type="text" placeholder="Nombre del gasto" required />
                    <input type="number" placeholder="Monto ($)" required />
                    <select required>
                        <option value="">Selecciona Categoría</option>
                        <option value="comida">Comida</option>
                        <option value="transporte">Transporte</option>
                        <option value="ocio">Ocio</option>
                    </select>
                    <textarea placeholder="Descripción"></textarea>

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn-cancel">
                            Cancelar
                        </button>
                        <button type="submit" className="btn-save">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Modal;
