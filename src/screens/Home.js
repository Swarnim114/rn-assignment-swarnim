import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
const STORAGE_KEY = '@todo_tasks';
import TaskItem from '../components/TaskItem';
const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState('');

    useEffect(() => {
        loadTasks();
    }, []);

    useEffect(() => {
        saveTasks(tasks);
    }, [tasks]);

    const loadTasks = async () => {
        try {
            const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);
            if (storedTasks) {
                setTasks(JSON.parse(storedTasks));
            }
        } catch (e) {
            console.error('Failed to load tasks', e);
        }
    };

    const saveTasks = async (newTasks) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
        } catch (e) {
            console.error('Failed to save tasks', e);
        }
    };

    const addTask = () => {
        if (text.trim().length === 0) return;

        const newTask = {
            id: Date.now().toString(),
            text: text.trim(),
            completed: false,
        };

        setTasks([...tasks, newTask]);
        setText('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1 px-5 pt-5"
            >
                <View className="mb-6 mt-4">
                    <Text className="text-3xl font-bold text-gray-900">My Tasks</Text>
                    <Text className="text-gray-500 mt-1">{tasks.length} tasks today</Text>
                </View>

                <FlatList
                    data={tasks}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <TaskItem
                            task={item}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                        />
                    )}
                    contentContainerStyle={{ paddingBottom: 100 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View className="items-center justify-center mt-20">
                            <Text className="text-gray-400 text-lg">No tasks yet. Add one below!</Text>
                        </View>
                    }
                />

                <View className="absolute bottom-10 left-5 right-5 flex-row items-center">
                    <TextInput
                        className="flex-1 bg-white p-4 rounded-l-xl shadow-lg border border-gray-100 text-base"
                        placeholder="Write a task"
                        value={text}
                        onChangeText={setText}
                        onSubmitEditing={addTask}
                    />
                    <TouchableOpacity
                        className="bg-blue-500 p-4 rounded-r-xl shadow-lg h-full items-center justify-center w-16"
                        onPress={addTask}
                    >
                        <Text className="text-white text-2xl font-bold">+</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default Home;
