import { useState } from 'react';

import { StyleSheet, View, FlatList } from 'react-native';

import GoalItem from './components/GoalItem.js';
import GoalIput from './components/GoalInput.js';
export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);

  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, key: Math.random().toString() },
    ]);
  }

  function deleteGoalHandler() {
    console.log('DELETE');
  }
  return (
    <View style={styles.appContainer}>
      <GoalIput onAddGoal={addGoalHandler} />
      <View style={styles.goalsContainer}>
        <FlatList
          data={courseGoals}
          renderItem={(itemItem) => {
            return (
              <GoalItem
                text={itemItem.item.text}
                onDeleteItem={deleteGoalHandler}
              />
            );
          }}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  appContainer: {
    backgroundColor: 'white',
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  goalsContainer: {
    flex: 5,
  },
});
