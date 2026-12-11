export const THEME_STORAGE_KEY = "linknamu-theme";

/**
 * 페이지가 그려지기 전에 실행되어, 저장된 테마(없으면 시스템 설정)를 <html>에 적용합니다.
 * 이렇게 해야 어두운 화면을 고른 사용자에게 밝은 화면이 잠깐 보이는 깜빡임이 생기지 않습니다.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}})();`;
