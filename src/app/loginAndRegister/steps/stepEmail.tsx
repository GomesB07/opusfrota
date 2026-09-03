import Feather from "@react-native-vector-icons/feather";
import { Controller } from "react-hook-form";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { StepsType, styles } from "../login/login";
import { themes } from "@/theme/ThemeProvider";
import Animated from "react-native-reanimated";


const StepEmail = ({control, errors, setFocus, colorScheme, translateXExitToLeft, opacityExitToLeft, translateXEnterToRight, opacityEnterToRight, inputVisible}: StepsType) => {
  return (
    <Animated.View className={styles.viewInputAndLabel} style={{transform: [{translateX: inputVisible === 'email' ? translateXExitToLeft : translateXEnterToRight}], opacity: inputVisible === 'email' ? opacityExitToLeft : opacityEnterToRight}}>
      <Text className={`${styles.inputLabel} ${errors.email ? 'text-(--color-error)' : 'text-(--color-text-primary)'}`}>E-mail</Text>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <TouchableOpacity
            className={`${styles.viewInput} ${errors.email ? 'border-(--color-error)' : ''}`}
            activeOpacity={1}
            onPress={() => setFocus('email')}>
            <View className={styles.viewIcon}>
              <Feather
                name="mail"
                size={20}
                color={themes.brand[colorScheme]['--color-icons-secondary']}
              />
            </View>
            <TextInput
              className={styles.input}
              placeholder="seu@email.com"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              ref={ref}
            />
          </TouchableOpacity>
        )}
        name="email"
      />
      {errors.email && <Text className={errors.email && 'text-(--color-error)'}>Este campo é obrigatório</Text>}
    </Animated.View>
  );
};

export default StepEmail;
