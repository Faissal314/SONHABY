import api from '../lib/api';

const login = async (username, password) => {
    const response = await api.post('/auth/login', {
        username,
        password,
    });

    const user = response.data;
    if (!user?.token) {
        throw new Error('Échec de l’authentification');
    }

    const normalizedRole = user.role?.startsWith('ROLE_') ? user.role.replace('ROLE_', '') : user.role;
    const savedUser = {
        ...user,
        role: normalizedRole,
    };

    localStorage.setItem('fleet_user', JSON.stringify(savedUser));
    return savedUser;
};

const logout = () => {
    localStorage.removeItem('fleet_user');
};

const getCurrentUser = () => {
    const userStr = localStorage.getItem('fleet_user');
    if (!userStr) return null;
    try {
        return JSON.parse(userStr);
    } catch (e) {
        return null;
    }
};

const isAuthenticated = () => {
    return localStorage.getItem('fleet_user') !== null;
};

const hasRole = (roles) => {
    const user = getCurrentUser();
    if (!user || !roles) return false;
    const normalizedRole = user.role?.toUpperCase();
    return Array.isArray(roles) ? roles.includes(normalizedRole) : normalizedRole === roles;
};

// Exportation de l'objet service centralisé
const authService = { 
    login, 
    logout, 
    getCurrentUser, 
    isAuthenticated,
    hasRole
};

export default authService;