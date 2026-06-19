const endpoints = {
  upload: {
    avatar: '/upload/avatar',
    property: '/upload/property',
  },
  auth: {
    register: '/auth/register',
    login: '/auth/login',
  },
  users: {
    profile: '/users/profile',
    changePassword: '/users/profile/password',
  },
  properties: {
    all: '/properties',
    mine: '/properties/mine',
    byId: (id) => `/properties/${id}`,
    toggleVisibility: (id) => `/properties/${id}/visibility`,
  },
};

export default endpoints;
