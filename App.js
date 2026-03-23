import {StyleSheet, Text, View , FlatList, TextInput} from 'react-native';


export default function App() {

  const minhaLista = [
    {id: 1, nome: 'João', cpf: '123.456.789.00'},
    {id: 2, nome: 'Maria', cpf: '223.456.789.00'},
    {id: 3, nome: 'Pedro', cpf: '323.456.789.00'}
  ]
  
  return (
    <View style={styles.container}>

        <Text> Meus contatos</Text>

        <TextInput
        placeholder='Digite seu nome'
        value=''
        onChangeText={}
        />

      <FlatList
        data={minhaLista}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <Text>item.nome</Text>}
      />

    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

