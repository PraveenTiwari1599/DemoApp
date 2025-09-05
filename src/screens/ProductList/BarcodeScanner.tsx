import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, SafeAreaView } from 'react-native';
// import { Camera, useCameraDevices } from 'react-native-vision-camera';
// import {
//   useBarcodeScanner,
//   CameraHighlights,
// } from '@mgcrea/vision-camera-barcode-scanner';
import { styles } from './styles';
import BackHeader from '../../Components/BackHeader';
import { goBack, navigate } from '../../navigation/RouterServices';
import ScreenNames from '../../navigation/ScreenNames';
import { CartModal } from '../Cart';
import { useRoute } from '@react-navigation/native';
export default function BarcodeScanner() {
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const { params } = useRoute<any>();
  // const devices: any = useCameraDevices();
  // const device = devices.back;

  // const { props: cameraProps, highlights } = useBarcodeScanner({
  //   fps: 5,
  //   barcodeTypes: ['qr', 'ean-13'],
  //   onBarcodeScanned: barcodes => {
  //     'worklet';
  //     console.log('Scanned values:', barcodes.map(b => b.value).join(', '));
  //   },
  // });

  const handleBackPress = () => {
    goBack();
  };

  useEffect(() => {
    setTimeout(() => {
      setCartModalVisible(true);
    }, 1000);
  }, []);

  // if (!device)
  //   return (
  //     <SafeAreaView
  //       style={[styles.container]} >
  //       <BackHeader
  //         title="Scanner"
  //         onBackPress={handleBackPress}
  //       />
  //       <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
  //         <Text>Loading camera...</Text>
  //       </View>
  //     </SafeAreaView>
  //   );

  const handleCloseCartModal = () => {
    // setCartModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackHeader title="Scanner" onBackPress={handleBackPress} />
      {/* <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive
        {...cameraProps}
      />
      <CameraHighlights highlights={highlights} color="peachpuff" /> */}
      <CartModal
        visible={cartModalVisible}
        onClose={handleCloseCartModal}
        product={params?.product}
      />
    </SafeAreaView>
  );
}
