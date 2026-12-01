import {
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where
} from 'firebase/firestore';
import { db } from '../Data/data.js';

const COLLECTION_NAME = 'products';

// trae todos los productos de la coleccion
export const obtenerProductos = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
        return querySnapshot.docs.map((documento) => ({
            id: documento.id,
            ...documento.data()
        }));
    } catch (error) {
        console.error('Error obteniendo la coleccion products:', error);
        throw error;
    }
};

// busca un producto por su id de documento
export const obtenerPorId = async (idDocumento) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, idDocumento);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return null;
        }

        return {
            id: docSnap.id,
            ...docSnap.data()
        };
    } catch (error) {
        console.error(`Error obteniendo el documento con ID ${idDocumento}:`, error);
        throw error;
    }
};

// filtra productos por categoria
export const buscarPorConsulta = async (valor) => {
    try {
        const q = query(
            collection(db, COLLECTION_NAME),
            where('categoria', '==', valor)
        );
        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map((documento) => ({
            id: documento.id,
            ...documento.data()
        }));
    } catch (error) {
        console.error('Error realizando la consulta en products:', error);
        throw error;
    }
};

// crea un nuevo producto y devuelve su id junto con los datos
export const crearProducto = async (nuevoProducto) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), nuevoProducto);
        return {
            id: docRef.id,
            ...nuevoProducto
        };
    } catch (error) {
        console.error('Error creando el producto en products:', error);
        throw error;
    }
};

// actualiza campos de un producto existente por id
export const actualizarProducto = async (idDocumento, datosActualizados) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, idDocumento);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return null;
        }

        await updateDoc(docRef, datosActualizados);

        const actualizadoSnap = await getDoc(docRef);
        return {
            id: actualizadoSnap.id,
            ...actualizadoSnap.data()
        };
    } catch (error) {
        console.error(`Error actualizando el documento con ID ${idDocumento}:`, error);
        throw error;
    }
};

// elimina un producto por id (devuelve null si no existia)
export const eliminarProducto = async (idDocumento) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, idDocumento);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return null;
        }

        await deleteDoc(docRef);
        return idDocumento;
    } catch (error) {
        console.error(`Error eliminando el documento con ID ${idDocumento}:`, error);
        throw error;
    }
};