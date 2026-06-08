import { forwardRef } from "react";
import { ASPECT_SIZES } from "../types";
import type { TemplateState } from "../types";
import type { TemplateDef } from "../templates";

type Props = {
  template: TemplateDef;
  state: TemplateState;
};

const Preview = forwardRef<HTMLDivElement, Props>(({ template, state }, ref) => {
  const size = ASPECT_SIZES[state.aspect];
  const aspectRatio = size.w / size.h;

  return (
    <div className="flex-1 flex items-center justify-center p-6 md:p-10 bg-[radial-gradient(ellipse_at_center,#161616_0%,#0a0a0a_70%)] overflow-auto">
      <div className="w-full max-w-[min(85vh,640px)] flex items-center justify-center">
        <div className="relative w-full" style={{ aspectRatio }}>
          <div className="absolute inset-0 shadow-[0_40px_100px_rgba(0,0,0,0.7)]"></div>
          <div
            ref={ref}
            className="absolute inset-0 overflow-hidden"
            style={{ containerType: "size" }}
          >
            {template.render(state)}
          </div>
        </div>
      </div>
    </div>
  );
});

Preview.displayName = "Preview";
export default Preview;
