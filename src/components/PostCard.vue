<template>
  <div class="grid grid-cols-2 gap-4.5 justify-between w-full">
    <Card
      @click="() => router.push(/postcard/${post.id})"
      v-for="post in props.posts"
      :key="post-id-${post.id}"
      class="relative h-70 mb-4 p-0"
    >
      <div
        class="flex justify-center items-center h-1/2 w-full rounded-tl-xl rounded-tr-xl"
        :style="{ backgroundColor: post.color  '#f00' }"
      >
        <img :src="post.image" alt="" class="w-10" />
      </div>
      <div class="h-1/2 relative rounded-xl">
        <div class="absolute z-10 -top-8 w-full h-3.5 overflow-hidden">
          <div class="w-full h-full coupon-dots"></div>
        </div>

        <div class="flex flex-col gap-2 p-3 justify-between h-full">
          <p class="text-slate-950 font-semibold truncate">{{ post.title }}</p>
          <p class="text-slate-800 text-xs">{{ post.brand_name }}</p>
          <div class="flex items-center justify-between gap-2">
            <Button
              variant="outline"
              class="w-[70%]"
              :style="{borderColor: post.color  '#f00', color: post.color  '#f00'}"
              >Batafsil</Button
            >
            <Button
              variant="outline"
              class="w-[25%]"
              :style="{borderColor: post.color  '#f00', color: post.color || '#f00'}"
            >
              <Bookmark></Bookmark>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

let router = useRouter();

import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-vue-next";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
let props = defineProps({
  posts: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.coupon-dots {
  background-image: radial-gradient(circle, white 50%, transparent 50%);
  background-size: 20px 20px;
  background-position: top center;
  background-repeat: repeat-x;
}
</style>
