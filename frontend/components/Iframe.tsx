export default function Iframe({ poolUUID }: IframeProps) {
  if (!poolUUID) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-500">
        Chart not available
      </div>
    );
  }

  // No encoding needed - poolUUID is now a clean UUID like "5572e9aa-8f08-45b1-965d-0c6d9a79b239"
  const url = `https://www.geckoterminal.com/aptos/pools/${poolUUID}?embed=1&info=0&swaps=0&chart=1`;

  return (
    <div className="w-full h-full">
      <iframe
        src={url}
        width="100%"
        height="600"
        style={{ border: "0", borderRadius: "1rem" }}
        allowFullScreen
        loading="lazy"
        title="GeckoTerminal Chart"
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
    </div>
  );
}
