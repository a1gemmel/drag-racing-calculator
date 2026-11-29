## About

This is an experimental tool for estimating drag racing performance of a vehicle based on its power and other characteristics - or for estimating horsepower based on quarter mile times. A calculator is no substitute for taking your car to the track, but it can be helpful for visualizing incremental changes or testing ideas.

The best way to calibrate this tool for your car is to start with a timeslip of a known setup. Enter your car's information and dial in the parameters until the simulation matches your real-world results - from there, any incremental changes to the car will yield fairly accurate differences in the simulated result.

This program runs 100% in your web browser, does not depend on any servers, and does not save data on your computer. You can save your results (and share them with your friends) by clicking the "Copy Link" button and saving your link somewhere safe. You can even download the whole tool for use offline - it's just one HTML file.


## FAQ

### The calculator times are way off my real results - what gives?

This tool is just one way to estimate performance. It may not give accurate results for every case! That being said, here are a few reasons why your results may be inaccurate:

1. Density Altitude - by default, the sim uses standard sea-level air. If you race at high elevation or on hot/humid days, your real timeslips will be noticeably slower. Try looking up the DA at your home track and setting it in the calculator.
2. Dyno correction factors - Chassis dynos are a great way to measure horsepower, but results are dependent on the type of dyno and the atmospheric correction factor the operator uses. Sometimes the numbers are inflated compared to observed power at the track.
3. Have you weighed your car? Manufacturer curb weights are often optimistically low. I have seen many cars be 100-200lbs heavier than rated. Add in your weight, any racing gear, etc., and the weight may be higher than you expect.
4. Aerodynamics - The faster you go, the more this matters. The presets in the sim are pretty close to a few categories of cars, but if you have something drastically different like a racing wing or a lifted truck, expect to change those numbers.
5. 60 foot - the calculator estimates a reasonable 60 foot based on the parameters you input, but small variations at the 60 foot lead to big differences in the ET. If you have known results, you can get better simulations by setting the 60 foot to a number you know your car achieves.

### How does the simulation work?

This calculator uses real physics-based frame-by-frame simulation of a run, using force vectors from the power curve of the engine and modeled features such as tire grip, torque converter loss, aerodynamics, rolling resistance, etc. This is calibrated by a suite of tests against published real quarter mile results as well as traditional Hale's Formula ET calculators.

Is it perfect? No, far from it. Even at this level of detail, simulation is fairly rudimentary and models a very simplified version of a real quarter mile pass. But the accuracy is good enough to be useful as a tuning tool for the average hobby drag racer.

### Does this use AI?

The program was built using Claude Code to generate the source code. However, the program itself does not use AI; it runs entirely on classic physical simulation.

### My transmission is missing from the list, can you add it?

Sure - open an issue against the GitHub repository, or just shoot me a message/email on whatever platform you found me on. In the meantime, the sim does support custom transmission configurations, so you can enter your gear ratios and parameters directly.

### I have a bug to report / a feature to request?

Open an issue against the GitHub repository, or shoot me a message/email. I'm always happy to get feedback.

### Can I modify the sim?

Sure, just fork the repo and do whatever you want with it (within the bounds of GPLv3).