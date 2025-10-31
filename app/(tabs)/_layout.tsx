// app/_layout.js or app/layout.js
import { Slot } from 'expo-router';
import React from 'react';

export default function Layout() {
  return <Slot />; // just renders the current screen, no tabs
}