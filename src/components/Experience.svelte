<script>
    const education = [
        {
            date: '08.2024',
            role: 'Praktykant',
            company: 'D-TECH sp. z o.o.',
        },
        {
            date: '05.2025',
            role: 'Praktykant',
            company: 'D-TECH sp. z o.o.',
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