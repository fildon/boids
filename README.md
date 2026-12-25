# Boids

[![.github/workflows/deploy.yml](https://github.com/fildon/boids/actions/workflows/deploy.yml/badge.svg)](https://github.com/fildon/boids/actions/workflows/deploy.yml)
[![.github/workflows/test.yml](https://github.com/fildon/boids/actions/workflows/test.yml/badge.svg)](https://github.com/fildon/boids/actions/workflows/test.yml)

Boids is an implementation of an artificial life program originally developed in the 1980s.

The concept is simple, flocking can be simulated with just three fundamental rules:

- Separation (avoid crashing into other birds)
- Alignment (travel in the same direction as nearby birds)
- Cohesion (get close to nearby birds)

Switch each rule on and off with its button, or with the 1, 2 and 3 keys, and watch what it does to the flock.

You can view the currently deployed simulation here:
[Boids](https://rupertmckay.com/boids/)

## Local Development

```shell
pnpm install
pnpm dev
```

Then open http://localhost:8003

## Testing

Unit tests and test coverage are provided by Jest

```shell
pnpm test
pnpm test --coverage
```
