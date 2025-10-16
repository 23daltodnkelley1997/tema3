// Theme + RTL toggles with persistence
(function(){
  function getSavedTheme(){
    try{ return localStorage.getItem('ztds-theme'); }catch(e){ return null; }
  }
  function saveTheme(v){ try{ localStorage.setItem('ztds-theme', v); }catch(e){} }
  function applyTheme(v){ document.body.setAttribute('data-theme', v); }

  function getSavedDir(){ try{ return localStorage.getItem('ztds-dir'); }catch(e){ return null; } }
  function saveDir(v){ try{ localStorage.setItem('ztds-dir', v); }catch(e){} }
  function applyDir(v){ document.documentElement.setAttribute('dir', v); }

  function systemPrefersDark(){
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function init(){
    var theme = getSavedTheme() || (systemPrefersDark()? 'dark':'light');
    applyTheme(theme);
    var dir = getSavedDir() || 'ltr';
    applyDir(dir);

    var tgl = document.getElementById('themeToggle');
    if(tgl){ tgl.addEventListener('click', function(){
      theme = (document.body.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
      applyTheme(theme); saveTheme(theme);
      if(window.google && google.visualization){
        try{ if(typeof drawChart==='function'){ drawChart(); } if(typeof drawChart_se==='function'){ drawChart_se(); } }catch(e){}
      }
    }); }

    var rtl = document.getElementById('rtlToggle');
    if(rtl){ rtl.addEventListener('click', function(){
      dir = (document.documentElement.getAttribute('dir') === 'rtl') ? 'ltr' : 'rtl';
      applyDir(dir); saveDir(dir);
    }); }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();

