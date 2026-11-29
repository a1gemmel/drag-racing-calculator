import { describe, expect, it } from "vitest";
import { rpmForSpeed, speedMph, totalRatio } from "./calculations";

describe("drivetrain calculations", () => {
  it("matches the representative first-gear case", () => {
    expect(speedMph(6000, 26, 3.27, 4.1)).toBeCloseTo(34.6, 1);
  });

  it("multiplies the transmission and axle ratios", () => {
    expect(totalRatio(3.27, 4.1)).toBeCloseTo(13.407);
  });

  it("converts speed back to the same rpm", () => {
    expect(rpmForSpeed(speedMph(6000, 26, 1.98, 3.73), 26, 1.98, 3.73)).toBeCloseTo(6000, 6);
  });

  it("rejects non-positive ratios and tire sizes, and negative rpm or speed", () => {
    expect(() => totalRatio(0, 4.1)).toThrow(/positive/);
    expect(() => speedMph(6000, 0, 3.27, 4.1)).toThrow(/positive/);
    expect(() => speedMph(-1, 26, 3.27, 4.1)).toThrow(/negative/);
    expect(() => rpmForSpeed(-1, 26, 3.27, 4.1)).toThrow(/negative/);
  });
});
