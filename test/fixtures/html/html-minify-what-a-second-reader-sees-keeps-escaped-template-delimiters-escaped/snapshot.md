## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[24,29|31,41|30,31|41,42]" attr[43,48|50,58|49,50|58,59]" open[21,60|22,23] text[60,116] close[116,120|118,119] open[120,125|121,124] open[125,132|126,131] text[132,160] close[160,168|162,167] close[168,174|170,173] attr[177,182|184,220|183,184|220,221]" open[174,222|175,176] text[222,223] close[223,227|225,226] attr[235,242|244,276|243,244|276,277]" open[227,278|228,234] text[278,279] close[279,288|281,287] end=288
```

## parses: tree

```
Document[0,288]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,288] name="body" name[16,20] content[21,288] startTag[15,21]
      childNodes[0]: Element[21,120] name="p" name[22,23] content[60,116] startTag[21,60] endTag[116,120]
        attributes[0]: Attribute[24,42] name="title" value="{{x}}" name[24,29] value[31,41]
        attributes[1]: Attribute[43,59] name="class" value="${y}" name[43,48] value[50,58]
        childNodes: Text[60,116] value="{{a}} {{b}} {{c}} ${d} {% e %}"
      childNodes[1]: Element[120,174] name="svg" svg name[121,124] content[125,168] startTag[120,125] endTag[168,174]
        childNodes: Element[125,168] name="style" svg name[126,131] content[132,160] startTag[125,132] endTag[160,168]
          childNodes: Text[132,160] value=".b{content:\"<%= 3 %>\"}"
      childNodes[2]: Element[174,227] name="p" name[175,176] content[222,223] startTag[174,222] endTag[223,227]
        attributes: Attribute[177,221] name="style" value="content : \"<%= 1 %>\"" name[177,182] value[184,220]
        childNodes: Text[222,223] value="s"
      childNodes[3]: Element[227,288] name="button" name[228,234] content[278,279] startTag[227,278] endTag[279,288]
        attributes: Attribute[235,277] name="onclick" value="f(\"<%= 2 %>\")  ;" name[235,242] value[244,276]
        childNodes: Text[278,279] value="b"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body
  ><p title="&#123;{x}}" class="&#36;{y}"
    >&#123;{a}} &lbrace;{b}} {&#123;c}} &#36;{d} &#123;% e %}</p
  ><svg><style>.b{content:"&lt;%= 3 %&gt;"}</style></svg
  ><p style="content : &quot;&lt;%= 1 %&gt;&quot;">s</p
  ><button onclick="f(&quot;&lt;%= 2 %&gt;&quot;)  ;">b</button></body
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><p title=&#123;{x}} class=&#36;{y}>&#123;{a}} &#123;{b}} &#123;{c}} &#36;{d} &#123;% e %}</p><svg><style>.b{content:"&lt;%= 3 %>"}</style></svg><p style='content : "&lt;%= 1 %>"'>s</p><button onclick='f("&lt;%= 2 %>")  ;'>b</button></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><p title="&#123;{x}}" class="&#36;{y}">&#123;{a}} &lbrace;{b}} {&#123;c}} &#36;{d} &#123;% e %}</p><svg><style>.b{content:"&lt;%= 3 %&gt;"}</style></svg><p style="content : &quot;&lt;%= 1 %&gt;&quot;">s</p><button onclick="f(&quot;&lt;%= 2 %&gt;&quot;)  ;">b</button>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"as-written"}: code

```
<!doctype html><body><p title=&#123;{x}} class=&#36;{y}>&#123;{a}} &#123;{b}} &#123;{c}} &#36;{d} &#123;% e %}</p><svg><style>.b{content:"&lt;%= 3 %>"}</style></svg><p style="content : &quot;&lt;%= 1 %&gt;&quot;">s</p><button onclick='f("&lt;%= 2 %>")  ;'>b</button></body>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"fixture":"packsScripts"}}: code

```
<!doctype html><body><p title=&#123;{x}} class=&#36;{y}>&#123;{a}} &#123;{b}} &#123;{c}} &#36;{d} &#123;% e %}</p><svg><style>.b{content:"&lt;%= 3 %>"}</style></svg><p style="content : &quot;&lt;%= 1 %&gt;&quot;">s</p><button onclick='f("&lt;%= 2 %>")  ;'>b</button></body>
```
