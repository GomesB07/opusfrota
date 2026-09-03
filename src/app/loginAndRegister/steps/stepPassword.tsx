import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { StepsType, styles } from "../login/login";
import { Controller } from "react-hook-form";
import Feather from "@react-native-vector-icons/feather";
import { themes } from "@/theme/ThemeProvider";
import Animated from "react-native-reanimated";


const StepPassword = ({control, errors, setFocus, colorScheme, translateXExitToLeft, opacityExitToLeft, translateXEnterToRight, opacityEnterToRight, inputVisible}: StepsType) => {
  return (
    <Animated.View className={styles.viewInputAndLabel} style={{transform: [{translateX: inputVisible === 'password' ? translateXEnterToRight : translateXExitToLeft}], opacity: inputVisible === 'password' ? opacityEnterToRight : opacityExitToLeft}}>
      <Text className={`${styles.inputLabel} ${errors.password ? 'text-(--color-error)' : 'text-(--color-text-primary)'}`}>Senha</Text>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <TouchableOpacity
            className={`${styles.viewInput} ${errors.password ? 'border-(--color-error)' : ''}`}
            activeOpacity={1}
            onPress={() => setFocus('password')}>
            <View className={styles.viewIcon}>
              <Feather
                name="lock"
                size={20}
                color={errors.password ? themes.brand[colorScheme]["--color-error"] : themes.brand[colorScheme]['--color-icons-secondary']}
              />
            </View>
            <TextInput
              className={styles.input}
              placeholder="••••••••"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              ref={ref}
            />
          </TouchableOpacity>
        )}
        name="password"
      />
      {errors.password && <Text className='text-(--color-error)'>Este campo é obrigatório</Text>}
    </Animated.View>
  );
};

export default StepPassword;
