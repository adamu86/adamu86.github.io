<section class="section" id="projects">
    <h2 class="section-header">
        Projekty
    </h2>
    <ul class="section-body grid gap-6 list-['–'] pl-4">
        <li class="pl-4">
            Aplikacja webowa do zdalnego monitorowania i zarządzania serwerami z systemem Linux, stworzona podczas praktyk w firmie D-TECH. Zbiera dane o obciążeniu CPU, RAM i dysków, zapisuje je cyklicznie w bazie danych oraz umożliwia jednoczesne wykonywanie poleceń na wielu serwerach. Projekt jest obecnie rozwijany m.in. poprzez stopniową migrację do architektury Clean Architecture.
            <div class="mt-2 flex flex-wrap gap-2 text-sm">
                {#each ['C#', '.NET', 'Blazor', 'SSH.NET', 'Entity Framework', 'PostgreSQL', 'Docker'] as tech}
                    <span class="chip">{tech}</span>
                {/each}
            </div>
        </li>
        <li class="pl-4">
            System rekomendacji utworów muzycznych, czyli moja praca magisterska. Zbadałem w niej algorytmy rekomendacyjne na realnych, dużych zbiorach danych i sprawdziłem, czy jakość rekomendacji generowanych przez wytrenowane modele da się poprawić dzięki zaproponowanej modyfikacji procesu rekomendacyjnego.
            <div class="mt-2 flex flex-wrap gap-2 text-sm">
                {#each ['Python', 'PyTorch', 'Pandas', 'Docker'] as tech}
                    <span class="chip">{tech}</span>
                {/each}
            </div>
        </li>
        <li class="pl-4">
            Internetowa gra logiczna polegająca na rozwiązywaniu nonogramów, stworzona jako praca inżynierska. Mój największy dotychczasowy projekt.
            <div class="mt-2 flex flex-wrap gap-2 text-sm">
                {#each ['JavaScript', 'Vue.js', 'Tailwind CSS', 'Express.js', 'Sequelize', 'PostgreSQL'] as tech}
                    <span class="chip">{tech}</span>
                {/each}
            </div>
        </li>
        <li class="pl-4">
            Aplikacja forum internetowego wykorzystująca architekturę mikroserwisową i programowanie aspektowe.
            <div class="mt-2 flex flex-wrap gap-2 text-sm">
                {#each ['C#', '.NET', 'PostSharp', 'Entity Framework', 'PostgreSQL', 'Docker'] as tech}
                    <span class="chip">{tech}</span>
                {/each}
            </div>
        </li>
    </ul>
</section>