import { Text, TextInput, TouchableOpacity, View } from "react-native"
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons"
import { ColorIconsTheme, themes } from "@/theme/ThemeProvider"
import { useRef, useState } from "react"


const VehiclesList = () => {

    const colorIconsTheme = ColorIconsTheme()

    const inputRef = useRef<TextInput>(null)
    const [textInputChange, setTextInputChange] = useState<string>()
    const [isFocusedInput, setIsFocusedInput] = useState<boolean>(false)

    const [isFocusedVehicle, setIsFocusedVehicle] = useState<boolean>(false)

    return (
        <View className={styles.container}>
            <TouchableOpacity 
                className={styles.containerInput(isFocusedInput)}
                onPress={() => inputRef.current?.focus()}
                activeOpacity={1}
            >
                <MaterialDesignIcons name="car-search" size={20} color={colorIconsTheme} />
                <TextInput 
                    className="w-full h-full text-(--color-text-primary)" 
                    placeholder="Pesquisar veículo ou placa..." 
                    ref={inputRef}
                    onChangeText={setTextInputChange}
                    maxLength={20}
                    selectionColor={themes.brand.light['--color-primary']}
                    autoCorrect={false}
                    onFocus={() => setIsFocusedInput(true)}
                    onBlur={() => setIsFocusedInput(false)}
                />
            </TouchableOpacity>


            <View className={styles.containerVehicles}>

                <TouchableOpacity 
                    className={styles.viewVehicle(isFocusedVehicle)}
                    activeOpacity={1}
                    onPress={() => setIsFocusedVehicle(true)}
                >
                    <View className={styles.vehicleIcon}>
                        <View className={styles.borderIcon(isFocusedVehicle)}>
                            <MaterialDesignIcons name="van-utility" size={30} color={colorIconsTheme} />
                        </View>
                    </View>
                    <View className={styles.vehicleInfo}>
                        <Text className={styles.vehicleName}>Master Van</Text>
                        <Text className={styles.vehiclePlate}>EAR-9B68</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity 
                    className={styles.viewVehicle(isFocusedVehicle)}
                    activeOpacity={1}
                    onPress={() => setIsFocusedVehicle(true)}
                >
                    <View className={styles.vehicleIcon}>
                        <View className={styles.borderIcon(isFocusedVehicle)}>
                            <MaterialDesignIcons name="truck" size={30} color={colorIconsTheme} />
                        </View>
                    </View>
                    <View className={styles.vehicleInfo}>
                        <Text className={styles.vehicleName}>Master Baú</Text>
                        <Text className={styles.vehiclePlate}>ECV-4G32</Text>
                    </View>
                </TouchableOpacity>

            </View>


            <Text style={{color: '#fff'}}>VEHICLES LIST COMPONENT</Text>
        </View>
    )

}

export default VehiclesList

const styles = {
    container: 'w-full h-full',
    containerInput: (isFocused: boolean) =>
     `w-full h-[50px] justify-center items-center px-[30px] rounded-2xl border-2 flex-row gap-[10px] bg-(--color-background) ${isFocused ? 'border-(--color-primary)' : 'border-(--color-border-gray)'}`,
    containerVehicles: 'w-full h-full items-center mt-[20px] gap-[10px]',

    viewVehicle: (isFocusedVehicle: boolean) =>
        `w-[100%] h-[80px] rounded-2xl justify-center items-center flex-row border-2 ${isFocusedVehicle ? 'border-(--color-primary) bg-(--color-primary)/20' : 'border-(--color-border-gray)'}`,
    
    vehicleIcon: 'h-full w-[20%] rounded-s-xl justify-center items-center',

    borderIcon: (isFocusedVehicle: boolean) =>
        `w-[50px] h-[50px] rounded-xl justify-center items-center ${isFocusedVehicle ? 'bg-(--color-primary)' : 'bg-(--color-border-gray)'}`,
    
    vehicleInfo: 'h-full w-[80%] rounded-e-xl justify-center gap-[5px] pl-[10px]',
    vehicleName: 'font-bold text-(--color-text-primary)',
    vehiclePlate: 'text-(--color-text-primary)',
}