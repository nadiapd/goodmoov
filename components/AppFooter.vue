<template>
    <footer class="flex p-6 sm:p-8 lg:p-10 bg-surface text-white">
        <div class="flex flex-col justify-end gap-6 container mx-auto">
            <div class="flex justify-end">
                <img src="@/assets/images/logo.svg" alt="GoodMoov Logo" class="w-auto h-6 sm:h-8 md:h-9">
            </div>
            <div class="grid grid-cols-2 justify-end">
                <div class="flex flex-col justify-end gap-0.5 mb-1">
                    <p class="text-xs sm:text-sm md:text-base text-muted">&copy; 2025 goodmoov</p>
                    <p class="text-xs sm:text-sm md:text-base text-muted">All right reserved</p>
                </div>
                <div>
                    <ul class="flex flex-col justify-end items-end gap-1.5 text-right">
                        <li>
                            <a href="/privacy"
                                class="text-xs sm:text-sm md:text-base text-white hover:text-primary transition-colors duration-300">
                                Privacy Policy
                            </a>
                        </li>
                        <li>
                            <a href="/legal"
                                class="text-xs sm:text-sm md:text-base text-white hover:text-primary transition-colors duration-300">
                                Legal Information
                            </a>
                        </li>
                        <li>
                            <a href="/about"
                                class="text-xs sm:text-sm md:text-base text-white hover:text-primary transition-colors duration-300">
                                About
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </footer>
</template>