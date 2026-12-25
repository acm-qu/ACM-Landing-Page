import { useEffect } from "react";

const DEFAULT_TITLE = document.title; // the one in index.html

export const usePageTitle = (title:string) => {
  useEffect(() => {
    document.title = title;
    return () => { document.title = DEFAULT_TITLE; };
  }, [title]);
};
