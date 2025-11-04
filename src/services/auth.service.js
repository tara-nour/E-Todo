import { supabase } from '../utils/Supabase'

export const authService = {
    async registerUser(firstName, lastName, email, birthdate, region, password, phoneNumber) {                
        console.log('🔍 Service reçoit:', { firstName, lastName, email, password: password?.length ? `${password.length} chars` : 'vide', birthdate, region, phoneNumber });
        if (password.length < 6) throw new Error('Mot de passe trop court');
        if (!firstName || !lastName) throw new Error('Nom et/ou prénom requis');
    
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName,
                    phone_number: phoneNumber || null,
                    birthdate: birthdate || null,
                    region: region || null
                }
            }
        });

        console.log('📬 Réponse Supabase:', { data, error });

        if (error) {
            console.error('❌ Erreur Supabase:', error);
            throw error;
        }

        console.log('✅ Data retournée:', data);
        return data;
    },
    
    async loginUser(email, password) {
        if(!email || !password) throw new Error('Email et/ou mot de passe requis');
    
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
    
        if (error) throw error;
        
        return data;
    },
    
    async logoutUser() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },

    async getCurrentUser() {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error) throw error;
        return user;
    }
}