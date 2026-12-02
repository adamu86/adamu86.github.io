<script>
    const education = [
        {
            degree: 'Informatyka, studia magisterskie',
            school: 'Politechnika Białostocka',
            years: '02.2025 – 10.2026',
            note: 'Praca: System rekomendacji utworów muzycznych generujący wyniki w postaci playlist'
        },
        {
            degree: 'Informatyka, studia inżynierskie',
            school: 'Politechnika Białostocka',
            years: '10.2021 – 02.2025',
            note: 'Praca: Gra logiczna w aplikacji internetowej opartej o framework JavaScript'
        }
    ];
</script>

<section class="section">
    <h2 class="section-header">
        Wykształcenie
    </h2>
    <div class="section-body grid grid-cols-[auto_1fr] gap-6">
        {#each education as item}
            <span>{item.years}</span>
            <div>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
                <p>{item.note}</p>
            </div>
        {/each}
    </div>
</section>