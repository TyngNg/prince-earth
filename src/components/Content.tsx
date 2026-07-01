import { cn } from '../utils/cn';

const Content = () => {
  const data = [
    {
      prefix: 'fact #',
      items: [
        {
          id: 1,
          title: 'living breathing earth',
          description:
            "Earth is geologically alive, its surface constantly reshaped by plate tectonics. These plates move, driven by Earth's internal heat, creating mountains, valleys, and even causing earthquakes and volcanic eruptions. This dynamic process makes Earth unique, continually reforming its landscapes over millions of years.",
        },
        {
          id: 2,
          title: 'the blue planet',
          description:
            "Earth is often called the Blue Planet due to its abundant water - about 71% of the surface is covered by oceans. This water is crucial for life, influencing climate and weather patterns. Earth's unique position in the solar system allows for liquid water, a key ingredient for sustaining life.",
        },
        {
          id: 3,
          title: 'life supporting',
          description:
            "Earth's atmosphere, a mixture of gases including nitrogen, oxygen, and carbon dioxide, is essential for life. It provides breathable air, shields us from harmful solar radiation, and helps regulate temperature. This delicate balance makes Earth the only known planet to support life.",
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-80">
      {data.map((group) =>
        group.items.map((item, i) => (
          <div
            key={item.id}
            className={cn(
              'flex flex-col items-center justify-center',
              i === 0 && 'sm:items-start',
              i === 1 && 'sm:items-end',
              i !== 2 && 'px-6 md:px-12',
              i === 2 &&
                'items-center text-center pb-24 bg-[linear-gradient(to_bottom,transparent_0%,black_40%,black_100%)]',
            )}
          >
            <section
              key={item.id}
              className={cn(
                '  max-lg:backdrop-blur-[19px] max-lg:bg-black/46 max-lg:border-[0.5px] max-lg:border-white max-lg:rounded-2xl max-lg:p-4 ',
              )}
            >
              <div className="flex flex-col">
                <span
                  className={cn(
                    'rounded-full border border-white/30 bg-white/5 px-6 py-2 uppercase backdrop-blur-md mr-auto',
                    i === 2 && 'mx-auto',
                  )}
                >
                  {group.prefix}
                  {item.id}
                </span>

                <h2
                  className={cn(
                    'my-4 text-5xl font-semibold  uppercase max-sm:text-[2rem] text-[3rem] leading-tight text-white',
                    i === 0 && 'text-wrap lg:w-[20ch] ',
                  )}
                >
                  {i === 0 ? 'living,\n breathing earth' : item.title}
                </h2>
                <p className="text-[1.25rem] max-w-[45ch] leading-snug text-gray-300">
                  {item.description}
                </p>
              </div>
            </section>
          </div>
        )),
      )}
    </div>
  );
};

export default Content;
