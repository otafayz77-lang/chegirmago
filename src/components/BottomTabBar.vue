<template>
  <Card>
    <div
      class="flex items-center justify-between px-6 gap-8 bg-white h-25 rounded-tl-3xl rounded-tr-3xl"
    >
      <RouterLink class="text-slate-500" to="/">
        <House class="text-inherit w-6.5 h-6.5" />
      </RouterLink>

      <RouterLink class="text-slate-500" to="/saved">
        <Bookmark class="text-inherit w-6.5 h-6.5" />
      </RouterLink>
      <RouterLink class="text-slate-500" to="/scan">
        <ScanLine class="text-inherit w-6.5 h-6.5" />
      </RouterLink>

      <RouterLink class="text-slate-500" to="/history">
        <History class="text-inherit w-6.5 h-6.5" />
      </RouterLink>

      <RouterLink class="text-slate-500" to="/profile">
        <User class="text-inherit w-6.5 h-6.5" />
      </RouterLink>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import card from "./ui/card/Card.vue";
import { House, Bookmark, ScanLine, History, User } from "lucide-vue-next";
</script>

<style></style>
