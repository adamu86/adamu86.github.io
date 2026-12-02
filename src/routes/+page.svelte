<script>
  import AboutMe from "../components/AboutMe.svelte";
  import Contact from "../components/Contact.svelte";
  import Education from "../components/Education.svelte";
  import Experience from "../components/Experience.svelte";
  import Projects from "../components/Projects.svelte";
  import Skills from "../components/Skills.svelte";
</script>

<main class="min-w-100 max-w-210 mx-auto p-4 grid gap-6">
    <nav class="grid place-items-center gap-4">
        <img src="https://avatars.githubusercontent.com/u/103129308?v=4" alt="Zdjęcie" class="w-56 h-56 rounded-full shadow-xl">
        <div class="w-fit">
            <h1 class="text-3xl text-center font-bold">
                Adam Grzeszczuk
            </h1>

            <h2 class="text-right italic px-1 font-extrabold bg-gradient-to-r from-blue-400 via-cyan-500 to-indigo-400 text-transparent bg-clip-text">
                FRONTEND DEVELOPER
            </h2>
        </div>
    </nav>    
    <ul class="grid gap-6">
        <Projects/>
        <Skills/>
        <Experience/>
        <AboutMe/>
        <Education/>
        <Contact/>
    </ul>
</main>