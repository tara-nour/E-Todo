import React, { useState } from "react";
import AuthInput from "./shared/AuthInput";
import AuthButton from "./shared/AuthButton";
import { useAuth } from "../../hooks/useAuth";

const Register = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [birthdate, setBirthdate] = useState('');
    const [region, setRegion] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    
    const { register } = useAuth();
    
    const submitAndSend = async (e) => {
        e.preventDefault();

        console.log('📤 Envoi des données:', {
            firstName,
            lastName,
            email,
            birthdate,
            region,
            password: '***',
            phoneNumber
        });

        try {
            const result = await register(firstName, lastName, email, birthdate,
                            region, password, phoneNumber);
            console.log('✅ Inscription réussie:', result);
        } catch (err) {
            console.error('❌ Erreur inscription:', err.message);
        }
    };

    return (
        <section id="register" className="min-h-screen flex items-start justify-center overflow-hidden pt-28">
            <div className="w-full max-w-md">
                <h1 className="text-black text-[32px] font-semibold text-center mb-8 tracking-tight">
                Sign up to a new Trellux Account
                </h1>

                <div className="relative h-[200px] mb-6">
                    <form className="space-y-4" onSubmit={submitAndSend}>
                        <div className="grid grid-cols-2 gap-4">
                            <AuthInput
                                type="text"
                                placeholder="First Name"
                                value={firstName}
                                autoFocus
                                showArrow={false}
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                            <AuthInput
                                type="text"
                                placeholder="Last Name"
                                value={lastName}
                                showArrow={false}
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>
                        <AuthInput
                            type="text"
                            placeholder="Email"
                            value={email}
                            showArrow={false}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <AuthInput
                            type="birthdate"
                            placeholder="Test"
                            value={birthdate}
                            showArrow={false}
                            onChange={(e) => setBirthdate(e.target.value)}
                        />
                        <AuthInput
                            type="region"
                            value={region}
                            showArrow={false}
                            onChange={(e) => setRegion(e.target.value)}

                        />
                        <AuthInput
                            type="password"
                            placeholder="Password"
                            value={password}
                            showArrow={false}
                            showTick={true}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <AuthInput
                            type="password"
                            placeholder="Password confirmation"
                            showArrow={false}
                        />
                        <AuthInput
                            type="phone"
                            placeholder="Phone"
                            value={phoneNumber}
                            showArrow={false}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                        <AuthButton type="submit">
                            Continue
                        </AuthButton>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Register;