import { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { Text, TouchableOpacity, View } from 'react-native';
import Feather from '@react-native-vector-icons/feather';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { type Href, Link } from 'expo-router';
import { usePathname } from 'expo-router';

import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { useEffect, useRef, useState } from 'react';
import { themes } from '@/theme/ThemeProvider';

type TabCustomProps = {
  state: BottomTabBarProps['state'];
  descriptors: BottomTabBarProps['descriptors'];
};

const TabCustom = (props: TabCustomProps) => {
  const { state, descriptors } = props;
  const routes = state.routes;
  const pathname = usePathname();

  // ANIMAÇÕES
  const [tabAnimated, setTabAnimated] = useState<boolean>(false);
  const opacityIconsTab = useSharedValue(1);
  const heightContainer = useSharedValue(80);
  const opacitySelectContent = useSharedValue(0);
  const [iconPositions, setIconPositions] = useState<Record<string, number>>({});
  const positionXFocusedCircle = useSharedValue(0);
  const hasInitializedCircle = useRef(false);

  useEffect(() => {
    if (hasInitializedCircle.current) return;
    const focusedRoute = routes.find(
      (route) => pathname === (route.name === 'index' ? '/' : `/${route.name}`)
    );
    if (!focusedRoute) return;
    const x = iconPositions[focusedRoute.key];
    if (x !== undefined) {
      positionXFocusedCircle.value = x;
      hasInitializedCircle.current = true;
    }
  }, [iconPositions, pathname, routes, positionXFocusedCircle]);

  const touchPlusButton = () => {
    heightContainer.value = withSpring(heightContainer.value + 100);
    setTabAnimated(true);
    opacityIconsTab.value = withSpring(0);
    opacitySelectContent.value = withDelay(150, withSpring(1));
  };

  const cancelChooseAction = () => {
    heightContainer.value = withSpring(heightContainer.value - 100);
    setTabAnimated(false);
    opacitySelectContent.value = withSpring(0);
    opacityIconsTab.value = withSpring(1);
  };

  const moveFocusedCircle = (routeKey: string) => {
    positionXFocusedCircle.value = withSpring(iconPositions[routeKey]);
  };

  const getFeather = (routeName: string) => {
    switch (routeName) {
      case 'index':
        return 'home';
      case 'new':
        return 'plus';
      case 'reports':
        return 'pie-chart';
      case 'profile':
        return 'user';
      default:
        return 'home';
    }
  };

  const getMaterialDesignIcons = (routeName: string) => {
    switch (routeName) {
      case 'finance':
        return 'hand-coin-outline';
      default:
        return 'home';
    }
  };

  const tabBarDefaultContent = () => {
    return (
      <>
        {routes.map((route) => {
          const focused = pathname === (route.name === 'index' ? '/' : `/${route.name}`);

          const hrefTypeRoute = `/${route.name === 'index' ? '' : route.name}` as Href;

          if (route.name === 'new') {
            return (
              <Animated.View
                className={styles.containerButtonPlus}
                key={route.key}
                style={{ opacity: opacityIconsTab }}>
                <LinearGradient
                  colors={[
                    'rgba(111, 99, 242, 1)',
                    'rgba(112, 99, 243, 1)',
                    'rgba(122, 96, 244, 1)',
                    'rgba(158, 120, 253, 1)',
                  ]}
                  start={{ x: 0.1, y: 1 }}
                  end={{ x: 0.1, y: 0.1 }}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 10,
                    width: '100%',
                  }}>
                  <TouchableOpacity onPress={() => touchPlusButton()} className={styles.buttonPlus}>
                    <Feather
                      name={getFeather(route.name)}
                      size={25}
                      color={themes.brand.light['--color-icons-tabbar']}
                    />
                  </TouchableOpacity>
                </LinearGradient>
              </Animated.View>
            );
          } else {
            return (
              <Animated.View
                key={route.key}
                className={styles.buttonIcon}
                style={{ opacity: opacityIconsTab }}
                onLayout={(event) => {
                  const { x } = event.nativeEvent.layout;
                  setIconPositions((prev) => ({ ...prev, [route.key]: x }));
                }}>
                <Link href={hrefTypeRoute} onPress={() => moveFocusedCircle(route.key)}>
                  <View className="flex h-full w-full items-center justify-center">
                    {route.name !== 'finance' ? (
                      <Feather
                        style={{ top: 3 }}
                        name={getFeather(route.name)}
                        size={25}
                        color={
                          focused
                            ? themes.brand.light['--color-primary']
                            : themes.brand.light['--color-icons-tabbar']
                        }
                      />
                    ) : (
                      <View>
                        <MaterialDesignIcons
                          name={getMaterialDesignIcons(route.name)}
                          size={30}
                          color={
                            focused
                              ? themes.brand.light['--color-primary']
                              : themes.brand.light['--color-icons-tabbar']
                          }
                        />
                      </View>
                    )}
                  </View>
                </Link>
              </Animated.View>
            );
          }
        })}
        <Animated.View
          className={styles.containerFocusedCircle}
          style={{ opacity: opacityIconsTab, left: positionXFocusedCircle }}>
          <View className={styles.focusedCircle}></View>
        </Animated.View>
      </>
    );
  };

  const tabBarChooseActionContent = () => {
    return (
      <Animated.View
        className={styles.containerChooseAction}
        style={{ opacity: opacitySelectContent }}>
        <TouchableOpacity
          className={styles.buttonChooseAction}
          style={{ backgroundColor: themes.brand.light['--color-primary'] }}
        >          
          <MaterialDesignIcons
            name="map-marker-distance"
            size={20}
            color={themes.brand.light['--color-icons-tabbar']}
          />
          <Text className={styles.textButtonChoose}>Nova Rota</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className={styles.buttonChooseAction}
          style={{ backgroundColor: '#000', borderWidth: 1, borderColor: themes.brand.light['--color-border-gray'] }}>
          <MaterialDesignIcons
            name="car"
            size={20}
            color={themes.brand.light['--color-icons-tabbar']}
          />
          <Text className={styles.textButtonChoose}>Novo Veículo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={styles.buttonChooseActionCancel}
          onPress={() => cancelChooseAction()}>
          <MaterialDesignIcons
            name="close"
            size={20}
            color={themes.brand.light['--color-text-cancel']}
          />
          <Text className={styles.textButtonChooseCancel}>Cancelar</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <Animated.View className={styles.container} style={{ height: heightContainer }}>
      {!tabAnimated ? tabBarDefaultContent() : tabBarChooseActionContent()}
    </Animated.View>
  );
};

export default TabCustom;

const styles = {
  container:
    'w-[95%] bg-[#1B1B1B] absolute bottom-[40] left-[2.5%] rounded-2xl flex flex-row justify-around items-center border border-(--color-border-gray)',
  buttonIcon: 'w-[15%] h-[80%] flex justify-center items-center rounded-xl',
  containerButtonPlus: 'w-[60px] h-[60px] top-[-20]',
  buttonPlus: 'h-full w-full justify-center items-center',
  containerChooseAction: 'w-full h-full rounded-2xl flex justify-center items-center gap-y-[5]',
  buttonChooseAction:
    'w-[80%] h-[50] flex items-center justify-center rounded-xl flex-row gap-2 bg-gray-700',
  buttonChooseActionCancel:
    'w-[80%] h-[50] bg-(--color-error) flex items-center justify-center rounded-xl flex-row gap-2',
  textButtonChoose: 'text-(--color-text-icons) font-semibold',
  textButtonChooseCancel: 'font-semibold text-(--color-text-cancel)',
  containerFocusedCircle: 'w-[15%] h-[5px] absolute bottom-[15px] items-center',
  focusedCircle: 'w-[5px] bg-(--color-primary) h-[5px] rounded-full',
};
