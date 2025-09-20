import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, Alert } from "react-native";
import { globalStyles } from '../styles/globalStyles'; 

export default function Formulario() {
    const [nome, setNome] = useState('');
    const [datNasc, setDataNasc] = useState('');
    const [cpf, setCpf] = useState('');
    const [telefoneFixo, setTelefoneFixo] = useState('');
    const [celular, setCelular] = useState('');
    
    const [nomeError, setNomeError] = useState('');
    const [dataNascError, setDataNascError] = useState('');
    const [cpfError, setCpfError] = useState('');
    const [telefoneFixoError, setTelefoneFixoError] = useState('');
    const [celularError, setCelularError] = useState('');

    // Função de validação
    const validateForm = () => {
        let isValid = true;

        // Validação do nome
        if (!nome.trim()) {
            setNomeError("Nome é obrigatório.");
            isValid = false;
        } else {
            setNomeError("");
        }

        
        if (!datNasc.trim()) {
            setDataNascError("Data de nascimento é obrigatória.");
            isValid = false;
        } else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(datNasc)) {
            setDataNascError("Data de nascimento inválida. Use o formato DD/MM/AAAA.");
            isValid = false;
        } else {
            setDataNascError("");
        }

        
        if (!cpf.trim()) {
            setCpfError("CPF é obrigatório.");
            isValid = false;
        } else if (!/^\d{11}$/.test(cpf)) {
            setCpfError("CPF inválido. Use apenas números e 11 dígitos.");
            isValid = false;
        } else {
            setCpfError("");
        }

        // Validação do telefone fixo (formato: (XX) XXXX-XXXX)
        if (!telefoneFixo.trim()) {
            setTelefoneFixoError("Telefone fixo é obrigatório.");
            isValid = false;
        } else if (!/^\(\d{2}\)\d{4}-\d{4}$/.test(telefoneFixo)) {
            setTelefoneFixoError("Telefone fixo inválido. Use o formato (XX) XXXX-XXXX.");
            isValid = false;
        } else {
            setTelefoneFixoError("");
        }

        // Validação do celular (formato: (XX) 9XXXX-XXXX)
        if (!celular.trim()) {
            setCelularError("Celular é obrigatório.");
            isValid = false;
        } else if (!/^\(\d{2}\) 9\d{4}-\d{4}$/.test(celular)) {
            setCelularError("Celular inválido. Use o formato (XX) 9XXXX-XXXX.");
            isValid = false;
        } else {
            setCelularError("");
        }

        return isValid;
    };

    const handleSubmit = () => {
        if (validateForm()) {
            const dados = { nome, datNasc, cpf, telefoneFixo, celular };
            console.log("Dados do formulário válidos:", dados);
            Alert.alert("Sucesso", "Formulário enviado com sucesso!");
            
            
            setNome('');
            setDataNasc('');
            setCpf('');
            setTelefoneFixo('');
            setCelular('');
        } else {
            Alert.alert("Erro", "Existem erros no formulário.");
        }
    };

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Formulário de Cadastro</Text>

            <View style={globalStyles.inputContainer}>
                {/* Nome */}
                <TextInput
                    style={[globalStyles.input, nomeError && globalStyles.inputError]}
                    placeholder="Nome Completo"
                    value={nome}
                    onChangeText={setNome}
                />
                {nomeError ? <Text style={globalStyles.errorText}>{nomeError}</Text> : null}

                {/* Data de Nascimento */}
                <TextInput
                    style={[globalStyles.input, dataNascError && globalStyles.inputError]}
                    placeholder="Data de Nascimento (DD/MM/AAAA)"
                    value={datNasc}
                    onChangeText={setDataNasc}
                    keyboardType="numeric"
                />
                {dataNascError ? <Text style={globalStyles.errorText}>{dataNascError}</Text> : null}

                {/* CPF */}
                <TextInput
                    style={[globalStyles.input, cpfError && globalStyles.inputError]}
                    placeholder="CPF (somente números)"
                    value={cpf}
                    onChangeText={setCpf}
                    keyboardType="numeric"
                />
                {cpfError ? <Text style={globalStyles.errorText}>{cpfError}</Text> : null}

                {/* Telefone Fixo */}
                <TextInput
                    style={[globalStyles.input, telefoneFixoError && globalStyles.inputError]}
                    placeholder="Telefone Fixo (XX) XXXX-XXXX"
                    value={telefoneFixo}
                    onChangeText={setTelefoneFixo}
                    keyboardType="numeric"
                />
                {telefoneFixoError ? <Text style={globalStyles.errorText}>{telefoneFixoError}</Text> : null}

                {/* Celular */}
                <TextInput
                    style={[globalStyles.input, celularError && globalStyles.inputError]}
                    placeholder="Celular (XX) 9XXXX-XXXX"
                    value={celular}
                    onChangeText={setCelular}
                    keyboardType="numeric"
                />
                {celularError ? <Text style={globalStyles.errorText}>{celularError}</Text> : null}

                {/* Botão de Enviar */}
                <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
                    <Text style={globalStyles.buttonText}>Enviar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
