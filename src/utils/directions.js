/**
 * Opens directions to a location in the user's preferred maps app
 * Works on iOS (Apple Maps), Android (Google Maps), and Desktop (Google Maps)
 */
export const openDirections = (coordinates, destinationName) => {
  const { lat, lng } = coordinates;
  const encodedName = encodeURIComponent(destinationName);

  // Detect iOS devices
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  if (isIOS) {
    // Open in Apple Maps on iOS
    window.open(`maps://maps.apple.com/?daddr=${lat},${lng}&q=${encodedName}`, '_blank');
  } else {
    // Open in Google Maps for Android and Desktop
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodedName}`, '_blank');
  }
};
