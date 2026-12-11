import { PresenceContext, setTarget, visualElementStore, type VisualElement } from "motion/react";
import { useLayoutEffect, type ReactNode } from "react";

let holding = false;

export const holdFirstView = () => {
  holding = true;
};

const presence = {
  id: "first-view",
  isPresent: true,
  register: () => () => {},
  onExitComplete: () => {},
  get initial() {
    return holding ? (false as const) : undefined;
  },
};

export function FirstView({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    if (!holding) return;
    holding = false;
    const fold = innerHeight;
    for (const el of document.querySelectorAll("#root *")) {
      const node = visualElementStore.get(el);
      const start = node && hiddenStart(node);
      if (!start || el.getBoundingClientRect().top < fold) continue;
      for (const label of Array.isArray(start) ? start : [start]) setTarget(node, label);
    }
  }, []);
  return <PresenceContext.Provider value={presence}>{children}</PresenceContext.Provider>;
}

function hiddenStart(node: VisualElement) {
  let { initial } = node.props;
  if (node.props.whileInView === undefined) {
    if (!node.props.variants || node.props.inherit === false) return null;
    let owner = node.parent;
    while (owner && owner.props.whileInView === undefined) owner = owner.parent;
    if (!owner || typeof owner.props.whileInView !== "string") return null;
    initial ??= owner.props.initial;
  }
  return initial && typeof initial !== "boolean" ? initial : null;
}
