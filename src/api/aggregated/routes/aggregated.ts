export default {
  routes: [
    {
      method: 'GET',
      path: '/aggregated',
      handler: 'aggregated.getAggregated',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};