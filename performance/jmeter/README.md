# Performance Testing Sample — JMeter

A lightweight public demo of performance-test design using Apache JMeter.

## Scenario
Target: `https://jsonplaceholder.typicode.com/posts/1`

The sample test plan:
- starts multiple virtual users;
- sends repeated GET requests;
- checks HTTP 200;
- records summary statistics.

## What I Review
- Average response time
- Median / percentiles
- Error percentage
- Throughput
- Failed assertions

## Important
This is a demonstration plan, not a production load-test claim. Real performance testing requires agreed SLAs, controlled environments, realistic traffic models, and monitoring of server-side resources.
