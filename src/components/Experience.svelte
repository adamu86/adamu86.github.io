<script>
    const education = [
        {
            date: '05.2026',
            role: 'Praktyki zawodowe',
            company: 'D-TECH sp. z o.o., Białystok',
        },
        {
            date: '08.2024',
            role: 'Praktyki zawodowe',
            company: 'D-TECH sp. z o.o., Białystok',
        }
    ];
</script>

<section class="section">
    <h2 class="section-header">
        Doświadczenie
    </h2>
    <div class="section-body grid grid-cols-[auto_1fr] gap-6">
        {#each education as item}
            <span>{item.date}</span>
            <div>
                <p>{item.role}</p>
                <p>{item.company}</p>
            </div>
        {/each}
    </div>
</section>