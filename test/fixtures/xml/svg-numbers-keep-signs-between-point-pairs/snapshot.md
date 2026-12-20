## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[50,56|58,70|57,58|70,71]" open[41,73|42,49|71,72]/ text[73,74] attr[83,89|91,104|90,91|104,105]" open[74,107|75,82|105,106]/ text[107,108] attr[118,124|126,135|125,126|135,136]" open[108,138|109,117|136,137]/ text[138,139] attr[149,155|157,185|156,157|185,186]" open[139,188|140,148|186,187]/ text[188,189] close[189,195|191,194] text[195,196] end=196
```

## parses: tree

```
Document[0,196]
  childNodes: Element[0,195] name="svg" name[1,4] content[40,189] startTag[0,40] endTag[189,195]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,73] name="polygon" selfClosing name[42,49] content[73,73] startTag[41,73]
      attributes: Attribute[50,71] name="points" value="1 2+03 4 5 1" name[50,56] value[58,70]
    childNodes[2]: Text[73,74] value="\n"
    childNodes[3]: Element[74,107] name="polygon" selfClosing name[75,82] content[107,107] startTag[74,107]
      attributes: Attribute[83,105] name="points" value="1.0 2-3 4 5 1" name[83,89] value[91,104]
    childNodes[4]: Text[107,108] value="\n"
    childNodes[5]: Element[108,138] name="polyline" selfClosing name[109,117] content[138,138] startTag[108,138]
      attributes: Attribute[118,136] name="points" value="1.0+2 3 4" name[118,124] value[126,135]
    childNodes[6]: Text[138,139] value="\n"
    childNodes[7]: Element[139,188] name="polyline" selfClosing name[140,148] content[188,188] startTag[139,188]
      attributes: Attribute[149,186] name="points" value="20 ,10 50 40 30.5-10 , 20 10" name[149,155] value[157,185]
    childNodes[8]: Text[188,189] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<polygon points="1 2+03 4 5 1"/>
<polygon points="1.0 2-3 4 5 1"/>
<polyline points="1.0+2 3 4"/>
<polyline points="20 ,10 50 40 30.5-10 , 20 10"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<polygon points="1 2+03 4 5 1"/>
<polygon points="1.0 2-3 4 5 1"/>
<polyline points="1.0+2 3 4"/>
<polyline points="20 10 50 40 30.5 -10 20 10"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<polygon points="1 2+03 4 5 1"/>
<polygon points="1.0 2-3 4 5 1"/>
<polyline points="1.0+2 3 4"/>
<polyline points="20 ,10 50 40 30.5-10 , 20 10"/>
</svg>

```
