import { Link, useLocalSearchParams } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { Platform, Text, View } from "react-native"
import MaterialDesignIcons  from '@react-native-vector-icons/material-design-icons'
import VehiclesList from "@/components/vehiclesList"
import { ColorIconsTheme } from "@/theme/ThemeProvider"

type ModalDefaultProps = {
    children?: React.ReactNode
}

const contentMap = {
    vehicles: {title: 'Selecionar Veículo', component: <VehiclesList />},
}

const ModalDefault = ({children}: ModalDefaultProps) => {

    return (
        <View className={styles.container}>
            <View className={styles.containerGrabber}>
                <View className={styles.sheetGrabberCustom}></View>
            </View>
            <View className={styles.containerContent}>
                {children}
            </View>
            <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
        </View>
    )
}


const ContentError = () => {
    return (
        <Text style={{color: '#fff'}}>Error no Modal</Text>
    )
}

const Content = () => {

    const {type} = useLocalSearchParams<{ type: keyof typeof contentMap}>()

    const entry = contentMap[type]

    if(!entry) {
        return (
            <ModalDefault>
                <ContentError />
            </ModalDefault>
        )
    }

    const {title, component} = entry

    const colorIconsTheme = ColorIconsTheme()


    return (
        <>
            <View className={styles.containerTitleAndClose}>
                <Text className={styles.title}>{title}</Text>
                <Link href="../">
                    <MaterialDesignIcons name="close" size={25} color={colorIconsTheme} />
                </Link>
            </View>

            <View className={styles.containerContent}>
                {component}
            </View>
        </>
    )
}

const Modal = () => {

    return (
        <ModalDefault>
            <Content />
        </ModalDefault>
    )
}

export default Modal

const styles = {
    container: 'w-full h-full bg-(--color-background)',
    containerGrabber: 'w-full h-[40]',
    sheetGrabberCustom: 'w-[20%] h-[5] bg-(--color-primary) rounded absolute self-center top-[10]',
    containerContent: 'w-full h-full p-[10]',
    containerTitleAndClose: 'w-full h-[5%] flex-row items-center justify-between px-[10]',
    title: 'text-2xl font-bold text-(--color-text-primary)'
}