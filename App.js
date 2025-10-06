import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, CheckBox, Picker } from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [tamanho, setTamanho] = useState("");
  const [sabores, setSabores] = useState({
    mussarela: false,
    calabresa: false,
    portuguesa: false,
    frango: false,
  });
  const [borda, setBorda] = useState("");
  const [obs, setObs] = useState("");

  const enviar = () => {
    alert("Pedido enviado com sucesso! 🍕");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pedido de Pizza 🍕</Text>

      <Text style={styles.label}>Nome do Cliente:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: João Silva"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Telefone:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: (11) 99999-9999"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Endereço:</Text>
      <TextInput
        style={styles.textarea}
        placeholder="Rua, número, bairro, etc"
        value={endereco}
        onChangeText={setEndereco}
        multiline
      />

      <Text style={styles.label}>Tamanho da pizza:</Text>
      {["Pequena", "Média", "Grande"].map((item) => (
        <TouchableOpacity
          key={item}
          style={styles.radioContainer}
          onPress={() => setTamanho(item)}
        >
          <View style={styles.radio}>
            {tamanho === item && <View style={styles.radioSelected} />}
          </View>
          <Text>{item}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Sabores:</Text>
      {Object.keys(sabores).map((sabor) => (
        <View key={sabor} style={styles.checkboxContainer}>
          <CheckBox
            value={sabores[sabor]}
            onValueChange={(value) =>
              setSabores((prev) => ({ ...prev, [sabor]: value }))
            }
          />
          <Text style={{ textTransform: "capitalize" }}>
            {sabor === "frango" ? "Frango com catupiry" : sabor}
          </Text>
        </View>
      ))}

      <Text style={styles.label}>Borda:</Text>
      <View style={styles.picker}>
        <Picker selectedValue={borda} onValueChange={(v) => setBorda(v)}>
          <Picker.Item label="Selecione" value="" />
          <Picker.Item label="Sem borda" value="Sem borda" />
          <Picker.Item label="Tradicional" value="Tradicional" />
          <Picker.Item label="Recheada" value="Recheada" />
          <Picker.Item label="Extra recheada" value="Extra recheada" />
        </Picker>
      </View>

      <Text style={styles.label}>Observações:</Text>
      <TextInput
        style={styles.textarea}
        placeholder="Ex: Sem cebola, borda extra recheada"
        value={obs}
        onChangeText={setObs}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={enviar}>
        <Text style={styles.buttonText}>Enviar pedido</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginTop: 5,
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginTop: 5,
    minHeight: 60,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  radio: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#333",
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "red",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 3,
  },
  picker: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    marginTop: 5,
  },
  button: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});