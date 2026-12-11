import { Component } from "react";

// The one class component. Tap it to flip between "enrolled" year and "standing" year.
class StatusBadge extends Component {
  state = { showStanding: false };

  toggle = () => this.setState((prev) => ({ showStanding: !prev.showStanding }));

  render() {
    const { showStanding } = this.state;
    const { school } = this.props;

    return (
      <button
        type="button"
        className="mb-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-accent-2 px-3.5 py-1.5 font-mono text-xs text-accent-2"
        onClick={this.toggle}
        aria-pressed={showStanding}
        title="Tap to flip"
      >
        <span className="size-2 rounded-full bg-current" aria-hidden="true" />
        {showStanding ? "3rd year · by standing" : "4th year · enrolled"} · {school}
      </button>
    );
  }
}

export default StatusBadge;
