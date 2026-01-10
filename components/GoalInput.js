import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Button } from 'react-native';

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
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInput}
        placeholder="당신의 목표!!"
        onChangeText={golaInputHandler}
        value={enteredGoalText}
      />
      <Button title="목표 추가!" onPress={addGoalHandler}></Button>
    </View>
  );
}

export default GoalIput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8,
  },
});
