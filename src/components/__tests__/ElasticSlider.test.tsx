import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ElasticSlider from "@/components/ElasticSlider";

describe("<ElasticSlider />", () => {
  it("exposes accessible slider ARIA attributes and updates via keyboard navigation", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const handleChangeEnd = vi.fn();

    render(
      <ElasticSlider
        defaultValue={50}
        startingValue={0}
        maxValue={100}
        stepSize={5}
        isStepped
        ariaLabel="Music volume"
        formatValue={(v) => `${Math.round(v)}%`}
        onChange={handleChange}
        onChangeEnd={handleChangeEnd}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Music volume" });
    expect(slider).toHaveAttribute("aria-valuemin", "0");
    expect(slider).toHaveAttribute("aria-valuemax", "100");
    expect(slider).toHaveAttribute("aria-valuenow", "50");
    expect(slider).toHaveAttribute("aria-valuetext", "50%");

    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(handleChange).toHaveBeenCalledWith(55);
    expect(handleChangeEnd).toHaveBeenCalledWith(55);
    expect(slider).toHaveAttribute("aria-valuenow", "55");

    await user.keyboard("{Home}");
    expect(handleChange).toHaveBeenLastCalledWith(0);
    expect(slider).toHaveAttribute("aria-valuenow", "0");

    await user.keyboard("{End}");
    expect(handleChange).toHaveBeenLastCalledWith(100);
    expect(slider).toHaveAttribute("aria-valuenow", "100");
  });

  it("disables interaction when disabled prop is true", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <ElasticSlider
        value={40}
        disabled
        ariaLabel="Disabled volume"
        onChange={handleChange}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Disabled volume" });
    expect(slider).toHaveAttribute("aria-disabled", "true");
    expect(slider).toHaveAttribute("tabindex", "-1");

    await user.keyboard("{ArrowRight}");
    expect(handleChange).not.toHaveBeenCalled();
  });
});
