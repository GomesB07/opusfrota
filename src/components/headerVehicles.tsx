import { ColorIconsTheme, themes } from "@/theme/ThemeProvider"
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons"
import { Link } from "expo-router"
import { Text, View } from "react-native"


const HeaderVehicles = () => {

    const colorIconsTheme = ColorIconsTheme()

    return (
        <Link href="/modal?type=vehicles">
            <View className={styles.container}>

                <View className={styles.viewIconAndVehicle}>
                    <MaterialDesignIcons name="cube-outline" size={35} color={colorIconsTheme} />
                    
                        <Text className={styles.vehicleName}>Master Van</Text>
                    <MaterialDesignIcons name="arrow-down-bold-hexagon-outline" size={20} color={themes.brand.light["--color-primary"]} />
                </View>

                <View className={styles.viewPlateVehicle}>
                    <View className={styles.borderPlate}>
                        <Text className={styles.plate}>EAR-9B68</Text>
                    </View>
                </View>

            </View>
        </Link>
    )
}

export default HeaderVehicles

const styles = {
    container: 'w-full h-[30%] flex-row bg-(--color-background)',
    viewIconAndVehicle: 'w-[50%] h-full items-center flex-row pl-[10] gap-[10]',
    vehicleName: 'font-bold text-lg text-(--color-text-primary)',
    viewPlateVehicle: 'w-[50%] h-full justify-center items-end pr-[10]',
    borderPlate: 'w-[50%] h-[50%] rounded-full justify-center items-center border-2 border-(--color-text-primary)',
    plate: 'text-md font-medium text-(--color-text-primary)'
}