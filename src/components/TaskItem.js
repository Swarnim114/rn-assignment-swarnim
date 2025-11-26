import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const TaskItem = ({ task, onToggle, onDelete }) => {
    return (
        <View className="flex-row items-center justify-between p-4 bg-white rounded-lg mb-3 shadow-sm border border-gray-100">
            <TouchableOpacity
                className="flex-1 flex-row items-center"
                onPress={() => onToggle(task.id)}
            >
                <View className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                    {task.completed && <Text className="text-white text-xs font-bold">✓</Text>}
                </View>
                <Text className={`text-base ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                    {task.text}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => onDelete(task.id)}
                className="p-2"
            >
                <Text className="text-red-500 font-bold">Delete</Text>
            </TouchableOpacity>
        </View>
    );
};

export default TaskItem;
