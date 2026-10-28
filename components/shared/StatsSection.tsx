export default function StatsSection() {
  const stats = [
    { label: 'Talents Managed', value: '50+' },
    { label: 'Commercial Projects', value: '200+' },
    { label: 'Years of Excellence', value: '10' },
    { label: 'Global Partners', value: '30+' },
  ];

  return (
    <section className="bg-card py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">{stat.value}</p>
              <p className="text-muted-foreground text-sm uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
