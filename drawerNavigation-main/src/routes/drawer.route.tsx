import { createDrawerNavigator } from '@react-navigation/drawer';
import { Feather, FontAwesome5, MaterialIcons } from '@expo/vector-icons';

import { MatematicaPage } from '../screens/matematica';
import { MobilePage } from '../screens/mobile';
import { QuimicaPage } from '../screens/quimica';
import { RedesPage } from '../screens/redes';

const Drawer = createDrawerNavigator();

export default function DrawerRoutes() { 
    return (
        <Drawer.Navigator>
            <Drawer.Screen 
                name='Matemática'
                component={MatematicaPage}
                options={{
                    drawerIcon: ({color, size}) => <FontAwesome5 name='calculator' color={color} size={size}/>,
                    drawerLabel: 'Matemática'
                }}
            />
            <Drawer.Screen 
                name='Mobile'
                component={MobilePage}
                options={{
                    drawerIcon: ({color, size}) => <FontAwesome5 name='mobile-alt' color={color} size={size}/>,
                    drawerLabel: 'Mobile'
                }}
            />
            <Drawer.Screen 
                name='Química'
                component={QuimicaPage}
                options={{
                    drawerIcon: ({color, size}) => <FontAwesome5 name='flask' color={color} size={size}/>,
                    drawerLabel: 'Química'
                }}
            />
            <Drawer.Screen 
                name='Redes'
                component={RedesPage}
                options={{
                    drawerIcon: ({color, size}) => <FontAwesome5 name='wifi' color={color} size={size}/>,
                    drawerLabel: 'Redes'
                }}
            />
        </Drawer.Navigator>
    )
}