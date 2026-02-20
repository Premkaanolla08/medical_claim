import { PDFViewer } from "@react-pdf/renderer";
import PdfDocument from "./PdfDocument";
import data from "./data/data.json";

function App() {
  return (
    <div className="h-dvh w-dvw flex bg-slate-100">

      <div className="w-1/2 h-full">
        <div className="h-full rounded-xl shadow bg-white overflow-hidden">
          <PDFViewer className="w-full h-full">
            <PdfDocument data={data} />
          </PDFViewer>
        </div>
      </div>

      <div className="w-1/2 h-full">
        <div className="h-full rounded-xl shadow bg-slate-900 text-slate-100 flex flex-col">
          
          <div className="px-[16px] py-[12px] border-b border-slate-700">
            <h2 className="text-lg font-semibold">JSON Data</h2>
          </div>

          <div className="flex-1 overflow-auto p-[16px]">
            <pre className="text-xs leading-relaxed whitespace-pre-wrap break-words">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;