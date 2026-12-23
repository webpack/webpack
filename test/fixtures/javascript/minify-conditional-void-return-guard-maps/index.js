function f(selector, yes, no) { if(selector()){if(yes())return;}else if(no())return; after(); }
