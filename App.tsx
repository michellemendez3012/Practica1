import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {

  // Empieza vacío
  const [colorSeleccionado, setColorSeleccionado] = useState('');

  // Contador de veces seguidas
  const [contador, setContador] = useState(0);

  // Guardar el último color seleccionado
  const [ultimoColor, setUltimoColor] = useState('');

  const seleccionarColor = (color: string) => {

    // Si vuelve a presionar el mismo color
    if (color === ultimoColor) {
      setContador(contador + 1);
    } 
    // Si cambia de color
    else {
      setContador(1);
    }

    // Actualizar color seleccionado
    setColorSeleccionado(color);

    // Guardar el nuevo color
    setUltimoColor(color);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.texto}>
        Color seleccionado: {colorSeleccionado}
      </Text>

      <Text style={styles.texto}>
        Veces seleccionado: {contador}
      </Text>

      {/* FILA 1 */}
      <View style={styles.fila}>

        {/* Rosa */}
        <TouchableOpacity
          style={[styles.caja, { backgroundColor: 'pink' }]}
          onPress={() => seleccionarColor('Rosa')}
        />

        {/* Morado */}
        <TouchableOpacity
          style={[styles.caja, { backgroundColor: 'purple' }]}
          onPress={() => seleccionarColor('Morado')}
        />

      </View>

      {/* FILA 2 */}
      <View style={styles.fila}>

        {/* Azul */}
        <TouchableOpacity
          style={[styles.caja, { backgroundColor: 'skyblue' }]}
          onPress={() => seleccionarColor('Azul')}
        />

        {/* Celeste */}
        <TouchableOpacity
          style={[styles.caja, { backgroundColor: 'cyan' }]}
          onPress={() => seleccionarColor('Celeste')}
        />

      </View>

      {/* FILA 3 */}
      <View style={styles.fila}>

        {/* Lila */}
        <TouchableOpacity
          style={[styles.caja, { backgroundColor: '#C8A2C8' }]}
          onPress={() => seleccionarColor('Lila')}
        />

        {/* Verde clarito */}
        <TouchableOpacity
          style={[styles.caja, { backgroundColor: 'lightgreen' }]}
          onPress={() => seleccionarColor('Verde')}
        />

      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'teal',
    alignItems: 'center',
    justifyContent: 'center',
  },

  texto: {
    fontSize: 22,
    marginBottom: 15,
    fontWeight: 'bold',
  },

  fila: {
    flexDirection: 'row',
  },

  caja: {
    width: 90,
    height: 90,
    margin: 12,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#333',
  },

});