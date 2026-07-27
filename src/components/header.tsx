import { Text, View } from "react-native"


const Header = () => {

    return (
        <View className={styles.container}>
            <Text>Header!!!</Text>
        </View>
    )
}

export default Header

const styles = {
    container: 'w-full h-[30%] bg-red-600'
}