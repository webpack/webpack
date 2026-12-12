## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] attr[71,73|75,76|74,75|76,77]" open[63,78|64,70] text[78,83] attr[99,111|113,114|112,113|114,115]" open[83,117|84,98|115,116]/ text[117,120] close[120,129|122,128] text[129,132] attr[135,144|146,189|145,146|189,190]" attr[191,196|198,212|197,198|212,213]" open[132,214|133,134] text[214,219] attr[225,226|228,292|227,228|292,293]" attr[294,299|301,315|300,301|315,316]" open[219,318|220,224|316,317]/ text[318,321] close[321,325|323,324] text[325,326] close[326,332|328,331] text[332,333] end=333
```

## parses: tree

```
Document[0,333]
  childNodes: Element[0,332] name="svg" name[1,4] content[60,326] startTag[0,60] endTag[326,332]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 88 88" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,129] name="filter" name[64,70] content[78,120] startTag[63,78] endTag[120,129]
      attributes: Attribute[71,77] name="id" value="a" name[71,73] value[75,76]
      childNodes[0]: Text[78,83] value="\n    "
      childNodes[1]: Element[83,117] name="feGaussianBlur" selfClosing name[84,98] content[117,117] startTag[83,117]
        attributes: Attribute[99,115] name="stdDeviation" value="1" name[99,111] value[113,114]
      childNodes[2]: Text[117,120] value="\n  "
    childNodes[2]: Text[129,132] value="\n  "
    childNodes[3]: Element[132,325] name="g" name[133,134] content[214,321] startTag[132,214] endTag[321,325]
      attributes[0]: Attribute[135,190] name="transform" value="matrix(0.6875,0,0,0.6875,20.34375,66.34375)" name[135,144] value[146,189]
      attributes[1]: Attribute[191,213] name="style" value="filter:url(#a)" name[191,196] value[198,212]
      childNodes[0]: Text[214,219] value="\n    "
      childNodes[1]: Element[219,318] name="path" selfClosing name[220,224] content[318,318] startTag[219,318]
        attributes[0]: Attribute[225,293] name="d" value="M 33.346591,-83.471591 L -10.744318,-36.471591 L -10.49989,-32.5" name[225,226] value[228,292]
        attributes[1]: Attribute[294,316] name="style" value="fill-opacity:1" name[294,299] value[301,315]
      childNodes[2]: Text[318,321] value="\n  "
    childNodes[4]: Text[325,326] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88">
  <filter id="a">
    <feGaussianBlur stdDeviation="1"/>
  </filter>
  <g
  transform="matrix(0.6875,0,0,0.6875,20.34375,66.34375)" style="filter:url(#a)"
>
    <path
  d="M 33.346591,-83.471591 L -10.744318,-36.471591 L -10.49989,-32.5"
  style="fill-opacity:1"
/>
  </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg"><filter id="a"><feGaussianBlur stdDeviation="1"/></filter><g style="filter:url(#a)" transform="matrix(.6875 0 0 .6875 20.34375 66.34375)"><path d="M33.346591-83.471591-10.744318-36.471591-10.49989-32.5"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88">
  <filter id="a">
    <feGaussianBlur stdDeviation="1"/>
  </filter>
  <g transform="matrix(0.6875,0,0,0.6875,20.34375,66.34375)" style="filter:url(#a)">
    <path d="M 33.346591,-83.471591 L -10.744318,-36.471591 L -10.49989,-32.5" style="fill-opacity:1"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88">
  <filter id="a">
    <feGaussianBlur stdDeviation="1"/>
  </filter>
  <g transform="matrix(0.6875,0,0,0.6875,20.34375,66.34375)" style="filter:url(#a)">
    <path d="M 33.346591,-83.471591 L -10.744318,-36.471591 L -10.49989,-32.5" style="fill-opacity:1"/>
  </g>
</svg>

```
