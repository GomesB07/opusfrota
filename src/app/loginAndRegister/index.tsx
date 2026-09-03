import { themes } from "@/theme/ThemeProvider"
import { useState } from "react"
import { Text, TextInput, TouchableOpacity, useColorScheme, View } from "react-native"
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"
import { SafeAreaView } from "react-native-safe-area-context"
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {Controller, useForm} from 'react-hook-form'
import Feather from "@react-native-vector-icons/feather"
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons"

const UserRegisterValidation = z.object({
    name: z.string().nonempty(),
    email: z.email().nonempty(),
    password: z.string().max(6).nonempty(),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas devem ser iguais',
    path: ["confirmPassword"]
})


const LoginAndRegister = () => {
    const colorScheme = useColorScheme() === 'light' ? 'light' : 'dark'
    const positionXLogin = useSharedValue(0)
    const positionXRegister = useSharedValue(0)
    const [buttonLogin, setButtonLogin] = useState(true)
    const [termsAccept, setTermsAccept] = useState(false)

    type UserDataType = z.infer<typeof UserRegisterValidation>

    const animatedStyles = useAnimatedStyle(() => ({
        transform: [{translateX: buttonLogin ? withSpring(positionXLogin.value) : withSpring(positionXRegister.value)}]
    }))    

    const {control, handleSubmit, formState: {errors}, setFocus} = useForm({
        resolver: zodResolver(UserRegisterValidation)
    })

    const onSubmit = (data: UserDataType) => console.log(data)

    return (
        <SafeAreaView style={{display: 'flex', alignItems: 'center', backgroundColor: themes.brand[colorScheme]["--color-background"]}}>
            <View className={styles.container}>

                <View className={styles.viewChooseLoginOrRegister}>
                    <Animated.View 
                        className={styles.animationViewButtonChoose}
                        style={animatedStyles}
                    >
                    </Animated.View>
                    <TouchableOpacity 
                        className={styles.buttonChooseLoginAndRegister}
                        activeOpacity={1} 
                        onPress={() => setButtonLogin(true)}
                        onLayout={(e) => {
                            const {x} = e.nativeEvent.layout
                            positionXLogin.value = x
                        }}
                    >
                        <Text className={styles.textButtonChoose}>Login</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        className={styles.buttonChooseLoginAndRegister}
                        activeOpacity={1}
                        onPress={() => setButtonLogin(false)}
                        onLayout={(e) => {
                            const {x} = e.nativeEvent.layout
                            positionXRegister.value = x
                        }}
                    >
                        <Text className={styles.textButtonChoose}>Register</Text>
                    </TouchableOpacity>
                </View>


                <View className={styles.viewTerms}>
                    <TouchableOpacity 
                        className={`${styles.squareTerms} ${termsAccept ? "bg-(--color-primary)" : "border border-(--color-border-gray)"}`}
                        onPress={() => setTermsAccept(!termsAccept)}
                    >
                        {termsAccept && (
                            <Feather name="check" size={15} color="#fff" />
                        )}
                    </TouchableOpacity>
                    <Text className="text-(--color-text-primary)">Aceito os <Text className="underline underline-offset-1 decoration-(--color-primary)">Termos e condições </Text>de uso.</Text>
                </View>

                <TouchableOpacity
                    className={styles.buttonSubmit}
                    onPress={handleSubmit(onSubmit)}
                >
                    <Text className="text-(--color-text-primary) font-bold">Cadastrar</Text>
                    <MaterialDesignIcons name="arrow-right-bold-hexagon-outline" size={20} color={themes.brand[colorScheme]["--color-icons-primary"]} />
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    )
}

const styles = {
    container: 'bg-(--color-background-view-login) w-[95%] h-full rounded-2xl items-center pt-[100px]',
    viewChooseLoginOrRegister: 'w-[60%] h-[50px] bg-(--color-background) mt-[20px] flex flex-row justify-between rounded-xl',
    buttonChooseLoginAndRegister: 'w-[50%] h-full rounded-xl flex items-center justify-center',
    animationViewButtonChoose: 'bg-(--color-primary) h-full w-[50%] absolute rounded-xl',
    textButtonChoose: 'text-(--color-text-primary)',
    viewForm: 'w-[85%] h-auto mt-[30px] gap-[20px]',
    viewInputAndLabel: 'w-full h-auto gap-[5px]',
    inputLabel: 'text-(--color-text-primary) font-medium',
    viewInput: 'w-full h-[50px] rounded-lg flex-row border border-(--color-border-gray) bg-(--color-background-input)',
    viewIcon: 'w-[15%] h-full items-center justify-center',
    input: 'w-[85%] h-full rounded-lg text-[#fff]',
    viewTerms: 'w-[70%] h-auto mt-[30px] flex-row gap-[5px] items-center',
    squareTerms: 'w-[20px] h-[20px] rounded items-center justify-center',
    buttonSubmit: 'w-[80%] h-[50px] bg-(--color-primary) mt-[30px] flex-row items-center justify-center gap-[10px]'
}

export default LoginAndRegister