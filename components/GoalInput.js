import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Button, Modal } from 'react-native';

function GoalIput(props) {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  function golaInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    props.onAddGoal(enteredGoalText);
    setEnteredGoalText('');
  }
  return (
    <Modal visible={props.visible} animationType="slide">
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="당신의 목표!!"
          onChangeText={golaInputHandler}
          value={enteredGoalText}
        />
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title="목표 추가!" onPress={addGoalHandler}></Button>
          </View>
          <View style={styles.button}>
            <Button title="취소" onPress={props.onCancel}></Button>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default GoalIput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '100%',
    padding: 8,
  },
  buttonContainer: {
    marginTop: 16,
    flexDirection: 'row',
  },
  button: {
    width: '30%',
    marginHorizontal: 8,
  },
});
