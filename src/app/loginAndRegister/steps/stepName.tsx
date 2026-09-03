import { Controller } from 'react-hook-form';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StepsType, styles } from '../login/login';
import Feather from '@react-native-vector-icons/feather';
import { themes } from '@/theme/ThemeProvider';
import Animated from 'react-native-reanimated';



const StepName = ({control, errors, setFocus, colorScheme}: StepsType) => {


  return (
    <Animated.View className={styles.viewInputAndLabel}>
      <Text className={`${styles.inputLabel} ${errors.name ? 'text-(--color-error)' : 'text-(--color-text-primary)'}`}>Nome</Text>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <TouchableOpacity
            className={`${styles.viewInput} ${errors.name ? 'border-(--color-error)' : ''}`}
            activeOpacity={1}
            onPress={() => setFocus('name')}>
            <View className={styles.viewIcon}>
              <Feather
                name="user"
                size={20}
                color={errors.name ? themes.brand[colorScheme]['--color-error'] : themes.brand[colorScheme]['--color-icons-secondary']}
              />
            </View>
            <TextInput
              className={styles.input}
              placeholder="Ex: João da Silva"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              ref={ref}
              selectionColor={themes.brand[colorScheme]['--color-primary']}
            />
          </TouchableOpacity>
        )}
        name="name"
      />
      {errors.name && <Text className='text-(--color-error) ml-[5px]'>Este campo é obrigatório</Text>}
    </Animated.View>
  );
};

export default StepName;
