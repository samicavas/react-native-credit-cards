
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginVertical: 8,
  },
  inputCVC: {
    justifyContent: "flex-end",
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginVertical: 8,
    width: 80,
    textAlign: 'center',
  },
  inputMMYY: {

    borderWidth: 1,
    textAlign: 'center',
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginVertical: 8,
    width: 80,
  },
  disabledInput: {
    backgroundColor: '#F3F6FB',
  },
  errorInput: {
    borderColor: '#A30034',
    borderWidth: 0.5,
  },
  errorText: {
    color: '#A30034',
    fontSize: 10,
    marginBottom: 4,
  },
});

