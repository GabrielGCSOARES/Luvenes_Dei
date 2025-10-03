import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 26,
    marginBottom: 30
  },
  card:{
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 1,
    shadowRadius: 5,
    height: 700,
    width: 700,
    gap: 16
    },
  santoNome:{
    fontSize: 22,
    fontWeight: "bold",
  },
  santoFrase:{
    fontSize: 16,
    fontStyle: 'italic'
  },
  image: {
    width: 350,
    height: 350,
    borderRadius: 12,
    marginBottom: 15,
  },
   button: {
    backgroundColor: '#007AFF',
    width: 250,
    padding: 10,
    borderRadius: 8,
    marginTop:20
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center'
  },
});
export default styles;