export function login(email,name){if(!email?.trim())throw new Error('Email is required');return {email:email.trim().toLowerCase(),name:name?.trim()||email.split('@')[0]};}
export function register(email,name){return login(email,name);}
export function logout(){return null;}
