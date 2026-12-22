## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[47,48|50,74|49,50|74,75]" open[41,77|42,46|75,76]/ text[77,78] attr[84,85|87,127|86,87|127,128]" open[78,130|79,83|128,129]/ text[130,131] attr[137,138|140,182|139,140|182,183]" open[131,185|132,136|183,184]/ text[185,186] attr[192,193|195,247|194,195|247,248]" open[186,250|187,191|248,249]/ text[250,251] attr[257,258|260,338|259,260|338,339]" open[251,341|252,256|339,340]/ text[341,342] attr[348,349|351,398|350,351|398,399]" open[342,401|343,347|399,400]/ text[401,402] close[402,408|404,407] text[408,409] end=409
```

## parses: tree

```
Document[0,409]
  childNodes: Element[0,408] name="svg" name[1,4] content[40,402] startTag[0,40] endTag[402,408]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,77] name="path" selfClosing name[42,46] content[77,77] startTag[41,77]
      attributes: Attribute[47,75] name="d" value="M1.3 1.7C1.3 1.7 2 3 4 5" name[47,48] value[50,74]
    childNodes[2]: Text[77,78] value="\n"
    childNodes[3]: Element[78,130] name="path" selfClosing name[79,83] content[130,130] startTag[78,130]
      attributes: Attribute[84,128] name="d" value="M.5 .5C1.1 1.2 1.3 1.4 2 2c.7 .6 1 1 2 2" name[84,85] value[87,127]
    childNodes[4]: Text[130,131] value="\n"
    childNodes[5]: Element[131,185] name="path" selfClosing name[132,136] content[185,185] startTag[131,185]
      attributes: Attribute[137,183] name="d" value="M.5 .5C1.1 1.2 1.3 1.4 2 2C2.7 2.6 3 3 4 4" name[137,138] value[140,182]
    childNodes[6]: Text[185,186] value="\n"
    childNodes[7]: Element[186,250] name="path" selfClosing name[187,191] content[250,250] startTag[186,250]
      attributes: Attribute[192,248] name="d" value="M.5 .5C1.1 1.2 1.3 1.4 2 2s.7 .6 1 1C3.3 3.4 4 4 5 5" name[192,193] value[195,247]
    childNodes[8]: Text[250,251] value="\n"
    childNodes[9]: Element[251,341] name="path" selfClosing name[252,256] content[341,341] startTag[251,341]
      attributes: Attribute[257,339] name="d" value="M199.8 408.3C193.3 394.1 192.9 390 207.2 385.2C221.5 380.4 232.8 377.2 250 400" name[257,258] value[260,338]
    childNodes[10]: Text[341,342] value="\n"
    childNodes[11]: Element[342,401] name="path" selfClosing name[343,347] content[401,401] startTag[342,401]
      attributes: Attribute[348,399] name="d" value="M0 0C0 0 33554432 10 1 0C-33554430 -10 0 20 2 0" name[348,349] value[351,398]
    childNodes[12]: Text[401,402] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M1.3 1.7C1.3 1.7 2 3 4 5"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2c.7 .6 1 1 2 2"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2C2.7 2.6 3 3 4 4"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2s.7 .6 1 1C3.3 3.4 4 4 5 5"/>
<path
  d="M199.8 408.3C193.3 394.1 192.9 390 207.2 385.2C221.5 380.4 232.8 377.2 250 400"
/>
<path d="M0 0C0 0 33554432 10 1 0C-33554430 -10 0 20 2 0"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M1.3 1.7C1.3 1.7 2 3 4 5"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2c.7 .6 1 1 2 2"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2C2.7 2.6 3 3 4 4"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2s.7 .6 1 1C3.3 3.4 4 4 5 5"/>
<path d="M199.8 408.3C193.3 394.1 192.9 390 207.2 385.2C221.5 380.4 232.8 377.2 250 400"/>
<path d="M0 0C0 0 33554432 10 1 0C-33554430 -10 0 20 2 0"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M1.3 1.7C1.3 1.7 2 3 4 5"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2c.7 .6 1 1 2 2"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2C2.7 2.6 3 3 4 4"/>
<path d="M.5 .5C1.1 1.2 1.3 1.4 2 2s.7 .6 1 1C3.3 3.4 4 4 5 5"/>
<path d="M199.8 408.3C193.3 394.1 192.9 390 207.2 385.2C221.5 380.4 232.8 377.2 250 400"/>
<path d="M0 0C0 0 33554432 10 1 0C-33554430 -10 0 20 2 0"/>
</svg>

```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"collapseWhitespace":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M1.3 1.7S2 3 4 5"/><path d="M.5.5C1.1 1.2 1.3 1.4 2 2s1 1 2 2"/><path d="M.5.5C1.1 1.2 1.3 1.4 2 2s1 1 2 2"/><path d="M.5.5C1.1 1.2 1.3 1.4 2 2s.7.6 1 1 1 1 2 2"/><path d="M199.8 408.3C193.3 394.1 192.9 390 207.2 385.2 221.5 380.4 232.8 377.2 250 400"/><path d="M0 0s33554432 10 1 0C-33554430-10 0 20 2 0"/></svg>
```
