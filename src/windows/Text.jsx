import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const Text = () => {
  const { windows } = useWindowStore();
  const data = windows.txtfile?.data;

  if (!data) return null;

  const { name, image, subtitle, description } = data;
  const paragraphs = Array.isArray(description) ? description : [];

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <h2>{name}</h2>
      </div>

      <div className="bg-white p-6 space-y-4 max-w-2xl text-black">
        {image && (
          <div className="w-full overflow-hidden rounded-xl border border-black/5">
            <img src={image} alt={name} className="w-full object-cover" />
          </div>
        )}

        {subtitle && (
          <p className="text-sm uppercase tracking-wide text-gray-500">{subtitle}</p>
        )}

        {paragraphs.length > 0 && (
          <div className="space-y-3">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="text-sm leading-relaxed text-gray-700">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const TextWindow = WindowWrapper(Text, "txtfile");

export default TextWindow;
