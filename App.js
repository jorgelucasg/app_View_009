/*AULA002 - COMPONENTE VIEW
  AUTOR: JORGE LUCAS
  DATA: 26/02/2026
*/
// importar a biblioteca geral do React
import React from 'react';
// importar os componentes NECESSÁRIOS
import { View, Text } from 'react-native';

function App() {
  return (
      //Aqui vai o conteudo a ser apresentado na tela do dispositivo
    <View style={{flex: 1,marginBottom: 50, flexDirection: 'column', backgroundColor: 'orange', justifyContent: 'center'}}>
      <View style={{backgroundColor: 'powderblue',height: 70, width: 70}}>
      </View>
      <View style={{backgroundColor: 'skyblue',height: 70, width: 70}}>
      </View>
      <View style={{backgroundColor: 'steelblue',height: 70, width: 70}}>
      </View>
    </View>
  );
}
export default App;
