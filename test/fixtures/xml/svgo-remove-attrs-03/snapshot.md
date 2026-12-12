## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[53,57|59,71|58,59|71,72]" attr[73,85|87,88|86,87|88,89]" attr[90,107|109,110|108,109|110,111]" attr[112,114|116,118|115,116|118,119]" attr[120,122|124,126|123,124|126,127]" attr[128,129|131,133|130,131|133,134]" open[45,136|46,52|134,135]/ text[136,141] attr[149,153|155,158|154,155|158,159]" attr[160,166|168,172|167,168|172,173]" attr[174,186|188,189|187,188|189,190]" attr[191,208|210,211|209,210|211,212]" attr[213,227|229,230|228,229|230,231]" attr[232,234|236,238|235,236|238,239]" attr[240,242|244,246|243,244|246,247]" attr[248,249|251,253|250,251|253,254]" open[141,256|142,148|254,255]/ text[256,261] attr[269,275|277,289|276,277|289,290]" attr[291,303|305,306|304,305|306,307]" attr[308,325|327,328|326,327|328,329]" attr[330,344|346,347|345,346|347,348]" attr[349,351|353,355|352,353|355,356]" attr[357,359|361,363|360,361|363,364]" attr[365,366|368,370|367,368|370,371]" open[261,373|262,268|371,372]/ text[373,378] attr[384,388|390,393|389,390|393,394]" attr[395,401|403,406|402,403|406,407]" attr[408,409|411,507|410,411|507,508]" open[378,510|379,383|508,509]/ text[510,511] close[511,517|513,516] text[517,518] end=518
```

## parses: tree

```
Document[0,518]
  childNodes: Element[0,517] name="svg" name[1,4] content[40,511] startTag[0,40] endTag[511,517]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,136] name="circle" selfClosing name[46,52] content[136,136] startTag[45,136]
      attributes[0]: Attribute[53,72] name="fill" value="currentColor" name[53,57] value[59,71]
      attributes[1]: Attribute[73,89] name="stroke-width" value="6" name[73,85] value[87,88]
      attributes[2]: Attribute[90,111] name="stroke-dashoffset" value="5" name[90,107] value[109,110]
      attributes[3]: Attribute[112,119] name="cx" value="60" name[112,114] value[116,118]
      attributes[4]: Attribute[120,127] name="cy" value="60" name[120,122] value[124,126]
      attributes[5]: Attribute[128,134] name="r" value="50" name[128,129] value[131,133]
    childNodes[2]: Text[136,141] value="\n    "
    childNodes[3]: Element[141,256] name="circle" selfClosing name[142,148] content[256,256] startTag[141,256]
      attributes[0]: Attribute[149,159] name="fill" value="red" name[149,153] value[155,158]
      attributes[1]: Attribute[160,173] name="stroke" value="#000" name[160,166] value[168,172]
      attributes[2]: Attribute[174,190] name="stroke-width" value="6" name[174,186] value[188,189]
      attributes[3]: Attribute[191,212] name="stroke-dashoffset" value="5" name[191,208] value[210,211]
      attributes[4]: Attribute[213,231] name="stroke-opacity" value="0" name[213,227] value[229,230]
      attributes[5]: Attribute[232,239] name="cx" value="60" name[232,234] value[236,238]
      attributes[6]: Attribute[240,247] name="cy" value="60" name[240,242] value[244,246]
      attributes[7]: Attribute[248,254] name="r" value="50" name[248,249] value[251,253]
    childNodes[4]: Text[256,261] value="\n    "
    childNodes[5]: Element[261,373] name="circle" selfClosing name[262,268] content[373,373] startTag[261,373]
      attributes[0]: Attribute[269,290] name="stroke" value="currentColor" name[269,275] value[277,289]
      attributes[1]: Attribute[291,307] name="stroke-width" value="6" name[291,303] value[305,306]
      attributes[2]: Attribute[308,329] name="stroke-dashoffset" value="5" name[308,325] value[327,328]
      attributes[3]: Attribute[330,348] name="stroke-opacity" value="0" name[330,344] value[346,347]
      attributes[4]: Attribute[349,356] name="cx" value="60" name[349,351] value[353,355]
      attributes[5]: Attribute[357,364] name="cy" value="60" name[357,359] value[361,363]
      attributes[6]: Attribute[365,371] name="r" value="50" name[365,366] value[368,370]
    childNodes[6]: Text[373,378] value="\n    "
    childNodes[7]: Element[378,510] name="path" selfClosing name[379,383] content[510,510] startTag[378,510]
      attributes[0]: Attribute[384,394] name="fill" value="red" name[384,388] value[390,393]
      attributes[1]: Attribute[395,407] name="stroke" value="red" name[395,401] value[403,406]
      attributes[2]: Attribute[408,508] name="d" value="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z" name[408,409] value[411,507]
    childNodes[8]: Text[510,511] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle
  fill="currentColor" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60"
  r="50"
/>
    <circle
  fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5"
  stroke-opacity="0" cx="60" cy="60" r="50"
/>
    <circle
  stroke="currentColor" stroke-width="6" stroke-dashoffset="5"
  stroke-opacity="0" cx="60" cy="60" r="50"
/>
    <path
  fill="red" stroke="red"
  d="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" fill="currentColor" r="50"/><circle cx="60" cy="60" fill="red" r="50" stroke="#000" stroke-dashoffset="5" stroke-opacity="0" stroke-width="6"/><circle cx="60" cy="60" r="50" stroke="currentColor" stroke-dashoffset="5" stroke-opacity="0" stroke-width="6"/><path fill="red" stroke="red" d="M100 200l200 200h-200v-100c0-200 150-200 150-100s150 100 150 0q0-150 200 100t400 0z"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle fill="currentColor" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle stroke="currentColor" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <path fill="red" stroke="red" d="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <circle fill="currentColor" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <circle stroke="currentColor" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
    <path fill="red" stroke="red" d="M100,200 300,400 H100 V300 C100,100 250,100 250,200 S400,300 400,200 Q400,50 600,300 T1000,300 z"/>
</svg>

```
