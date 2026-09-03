import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { StepsType, styles } from "../login/login";
import { Controller } from "react-hook-form";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";
import { themes } from "@/theme/ThemeProvider";


const StepConfirmPassword = ({control, errors, setFocus, colorScheme}: StepsType) => {


  return (
    <View className={styles.viewInputAndLabel}>
      <Text className={`${styles.inputLabel} ${errors.confirmPassword ? 'text-(--color-error)' : 'text-(--color-text-primary)'}`}>Confirmar Senha</Text>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <TouchableOpacity
            className={`${styles.viewInput} ${errors.confirmPassword ? 'border-(--color-error)' : ''}`}
            activeOpacity={1}
            onPress={() => setFocus('confirmPassword')}>
            <View className={styles.viewIcon}>
              <MaterialDesignIcons
                name="lock-reset"
                size={20}
                color={errors.confirmPassword ? themes.brand[colorScheme]["--color-error"] : themes.brand[colorScheme]['--color-icons-secondary']}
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
        name="confirmPassword"
      />
      {errors.confirmPassword && <Text className="text-(--color-error)">Este campo é obrigatório</Text>}
    </View>
  );
};

export default StepConfirmPassword;
