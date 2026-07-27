import TabCustom from "@/components/tabCustom";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";

const TabsLayout = () => {

    const colorScheme = useColorScheme() === 'dark' ? '#181818' : '#dddddd'

    return (
        <Tabs 
            screenOptions={{headerShown: false, sceneStyle: {backgroundColor: colorScheme}}}
            tabBar={(props) => <TabCustom {...props} />}
        >
            <Tabs.Screen name="index" options={{title: 'Home'}} />
            <Tabs.Screen name="finance" options={{title: 'Finance'}} />
            <Tabs.Screen name="new" options={{title: 'New'}} />
            <Tabs.Screen name="reports" options={{title: 'Reports'}} />
            <Tabs.Screen name="profile" options={{title: 'Profile'}} />
        </Tabs>
    )
}

export default TabsLayout