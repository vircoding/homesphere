export default defineAppConfig({
  ui: {
    colors: {
      primary: 'indigo',
      neutral: 'zinc',
    },
    page: {
      slots: {
        root: 'flex flex-col lg:grid lg:grid-cols-12 lg:gap-10',
        left: 'lg:col-span-3',
        right: 'lg:col-span-2 order-first lg:order-last',
      },
      compoundVariants: [
        { left: true, right: true, class: { center: 'lg:col-span-7' } },
        { left: false, right: false, class: { center: 'lg:col-span-12' } },
      ],
    },
    dropdownMenu: {
      slots: {
        item: 'items-center',
      },
    },
  },
});
