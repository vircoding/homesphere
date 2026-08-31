<script setup lang="ts">
import { Shader, Pixelate, Plasma, SineWave } from 'shaders/vue';

const colorMode = useColorMode();
const isDark = computed(() => colorMode.value === 'dark');

const colorA = computed(() => (isDark.value ? '#818cf8' : '#4338ca'));
const colorB = computed(() => (isDark.value ? '#09090b' : '#fafafa'));
const contrast = computed(() => (isDark.value ? 1.6 : 2.2));
</script>

<template>
  <Shader>
    <Pixelate
      :gap="{
        type: 'map',
        curve: 0.35,
        source: 'idmmbhthud5inxgebqc',
        channel: 'alphaInverted',
        inputMax: 1,
        inputMin: 0,
        outputMax: 1,
        outputMin: 0.16,
      }"
      :roundness="0.2"
      :scale="68"
      :transform="{ rotation: 180 }"
    >
      <Plasma
        :balance="57"
        :color-a="colorA"
        :color-b="colorB"
        :contrast="contrast"
        :density="3.3"
        :intensity="1.8"
        :visible="true"
      />
    </Pixelate>
    <SineWave
      id="idmmbhthud5inxgebqc"
      :amplitude="0.1"
      :position="{
        x: 0.5,
        y: 1,
      }"
      :softness="0.8"
      :thickness="0.7"
      :visible="false"
    />
  </Shader>
</template>
