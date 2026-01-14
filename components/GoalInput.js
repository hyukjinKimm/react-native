import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
  Modal,
  Image,
} from 'react-native';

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
        {/* <Image
          style={styles.image}
          source={require('..//assets/images/goal.png')}
        /> */}
        <TextInput
          style={styles.textInput}
          placeholder="당신의 목표!!"
          onChangeText={golaInputHandler}
          value={enteredGoalText}
        />
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button
              title="목표 추가!"
              onPress={addGoalHandler}
              color="#867b94ff"
            ></Button>
          </View>
          <View style={styles.button}>
            <Button
              title="취소"
              onPress={() => {
                setEnteredGoalText('');
                props.onCancel();
              }}
              color="#f31282"
            ></Button>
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
    padding: 16,
    backgroundColor: '#311b6b',
  },
  image: {
    width: 100,
    hegith: 100,
    margin: 20,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e4d0ff',
    backgroundColor: '#e4d0ff',
    color: '#120438',
    borderRadius: 6,
    width: '100%',
    padding: 16,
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
