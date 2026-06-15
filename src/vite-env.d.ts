/// <reference types="vite/client" />

interface XLSXUtils {
  book_new: () => unknown;
  book_append_sheet: (wb: unknown, data: unknown[], name: string) => void;
  aoa_to_sheet: (data: unknown[][]) => unknown;
}

interface XLSXLib {
  utils: XLSXUtils;
  writeFile: (wb: unknown, filename: string) => void;
}

interface Window {
  XLSX?: XLSXLib;
}
