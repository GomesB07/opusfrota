import { Text, TouchableOpacity, useColorScheme, View } from "react-native"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Control, FieldErrors, useForm, UseFormSetFocus } from "react-hook-form"
import { useRef, useState } from "react"
import StepEmail from "../steps/stepEmail"
import StepPassword from "../steps/stepPassword"
import { useSharedValue, withTiming } from "react-native-reanimated"
import { SharedValue } from "react-native-gesture-handler/lib/typescript/v3/types"


const UserRegisterValidation = z.object({
    name: z.string().nonempty(),
    email: z.email().nonempty(),
    password: z.string().max(6).nonempty(),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas devem ser iguais',
    path: ["confirmPassword"]
})

export type UserRegisterValidationType = z.infer<typeof UserRegisterValidation>

export type StepsType = {
    control: Control<UserRegisterValidationType>,
    errors: FieldErrors<UserRegisterValidationType>,
    setFocus: UseFormSetFocus<UserRegisterValidationType>,
    colorScheme: "light" | "dark",

    translateXExitToLeft: SharedValue<number>,
    opacityExitToLeft: SharedValue<number>

    translateXEnterToRight: SharedValue<number>,
    opacityEnterToRight: SharedValue<number>,

    inputVisible: InputVisibleType
}

type InputVisibleType = 'email' | 'password'
type TitleButtonType = "Continuar" | "Entrar"

const Login = () => {
    const colorScheme = useColorScheme() === 'light' ? 'light' : 'dark'
    const emailData = useRef("")
    const passwordData = useRef("")
    const [inputVisible, setInputVisible] = useState<InputVisibleType>("email")
    const [titleButton, setTittleButton] = useState<TitleButtonType>("Continuar")

    // Animations
    const translateXExitToLeft = useSharedValue(0)
    const opacityExitToLeft = useSharedValue(1)

    const translateXEnterToRight = useSharedValue(200)
    const opacityEnterToRight = useSharedValue(0)




    const exitToLeftAnimation = () => {
        translateXExitToLeft.value = withTiming(translateXExitToLeft.value - 200, {duration: 200})
        opacityExitToLeft.value = withTiming(0, {duration: 200})
    }

    const enterToRightAnimation = () => {
        translateXEnterToRight.value = withTiming(translateXEnterToRight.value - 200, {duration: 200})
        opacityEnterToRight.value = withTiming(1, {duration: 200})
    }



    const {control, handleSubmit, formState: {errors}, setFocus, trigger, getValues} = useForm<UserRegisterValidationType>({
        resolver: zodResolver(UserRegisterValidation)
    })

    const onSubmit = (data: UserRegisterValidationType) => {
        console.log(data)        
    }


    const stepsInputs = async () => {

        if(inputVisible === 'email') {
            const isValidEmail = await trigger('email')

            if(isValidEmail) {
                const {email} = getValues()
                emailData.current = email
                exitToLeftAnimation()
                enterToRightAnimation()
                setInputVisible('password')
            }
        }
        
        if(inputVisible === 'password') {
            const isValidPassword = await trigger('password')
            if(isValidPassword) {
                const {password} = getValues()
                passwordData.current = password
                setTittleButton('Entrar')
            }

            console.log(isValidPassword)
            console.log('PASSWORD: ', passwordData)
        }
        
    }
    

    return (
        <View className={styles.container}>

            <Text className={styles.title}>Opus</Text>

            <View className={styles.viewModal}>
                <Text className={styles.titleViewModal}>Olá,</Text>
                <Text className={`${styles.titleViewModal} ml-[5px]`}>bom te ver novamente!</Text>
                <Text className={styles.subtitleViewModal}>Insira seus dados para entrar</Text>

                <View className={styles.viewContainerInput}>
                    {
                        inputVisible === 'email' ? (
                            <StepEmail 
                                control={control} 
                                errors={errors} 
                                setFocus={setFocus} 
                                colorScheme={colorScheme}
                                translateXExitToLeft={translateXExitToLeft}
                                opacityExitToLeft={opacityExitToLeft}
                                translateXEnterToRight={translateXEnterToRight}
                                opacityEnterToRight={opacityEnterToRight}
                                inputVisible={inputVisible}
                            />
                        ) : (
                            <StepPassword 
                                control={control} 
                                errors={errors} 
                                setFocus={setFocus} 
                                colorScheme={colorScheme}
                                translateXExitToLeft={translateXExitToLeft}
                                opacityExitToLeft={opacityExitToLeft}
                                translateXEnterToRight={translateXEnterToRight}
                                opacityEnterToRight={opacityEnterToRight}
                                inputVisible={inputVisible}
                            />
                        )
                    }
                    
                </View>

                <TouchableOpacity 
                    className={styles.buttonSubmit} 
                    onPress={() => stepsInputs()}
                >
                    <Text className="text-white">{titleButton}</Text>
                </TouchableOpacity>
            </View>


        </View>
    )
}

export const styles = {
    container: 'w-full h-full flex items-center bg-(--color-background)',
    title: 'mt-[100px] font-bold text-5xl text-white',
    viewModal: 'w-full h-[40%] absolute bottom-0 pt-[20px] rounded-t-4xl p-[10px] bg-(--color-background-view-login)',
    titleViewModal: 'font-bold text-3xl text-white',
    subtitleViewModal: 'font-medium text-base text-white mt-[20px]',
    viewContainerInput: 'mt-[5%]',



    viewInputAndLabel: 'w-full h-auto gap-[5px]',
    inputLabel: 'font-medium ml-[5px]',
    viewInput: 'w-full h-[50px] rounded-lg flex-row bg-(--color-background-input) border border-(--color-border-gray)',
    viewIcon: 'w-[15%] h-full items-center justify-center',
    input: 'w-[85%] h-full rounded-lg text-[#fff]',

    buttonSubmit: 'w-[80%] h-[50px] bg-(--color-primary) mt-[30px] flex-row items-center justify-center gap-[10px] rounded-lg ml-[10%]'

}

export default Login