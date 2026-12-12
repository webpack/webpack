## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,61|48,49|61,62]" open[0,63|1,4] text[63,66] open[66,73|67,72] text[73,137] close[137,145|139,144] text[145,148] attr[153,160|162,173|161,162|173,174]" attr[175,194|196,209|195,196|209,210]" open[148,211|149,152] text[211,216] attr[222,223|225,342|224,225|342,343]" open[216,345|217,221|343,344]/ text[345,348] close[348,354|350,353] text[354,355] close[355,361|357,360] text[361,362] end=362
```

## parses: tree

```
Document[0,362]
  childNodes: Element[0,361] name="svg" name[1,4] content[63,355] startTag[0,63] endTag[355,361]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,62] name="viewBox" value="-1 -1 202 40" name[40,47] value[49,61]
    childNodes[0]: Text[63,66] value="\n  "
    childNodes[1]: Element[66,145] name="style" name[67,72] content[73,137] startTag[66,73] endTag[137,145]
      childNodes: Text[73,137] value="\n      [preserveAspectRatio] { fill: yellow; stroke: black; }\n  "
    childNodes[2]: Text[145,148] value="\n  "
    childNodes[3]: Element[148,354] name="svg" name[149,152] content[211,348] startTag[148,211] endTag[348,354]
      attributes[0]: Attribute[153,174] name="viewBox" value="0 0 100 100" name[153,160] value[162,173]
      attributes[1]: Attribute[175,210] name="preserveAspectRatio" value="xMidYMid meet" name[175,194] value[196,209]
      childNodes[0]: Text[211,216] value="\n    "
      childNodes[1]: Element[216,345] name="path" selfClosing name[217,221] content[345,345] startTag[216,345]
        attributes: Attribute[222,343] name="d" value="M50,10 A40,40,1,1,1,50,90 A40,40,1,1,1,50,10 M30,40 Q36,35,42,40 M58,40 Q64,35,70,40 M30,60 Q50,75,70,60 Q50,75,30,60" name[222,223] value[225,342]
      childNodes[2]: Text[345,348] value="\n  "
    childNodes[4]: Text[354,355] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 202 40">
  <style>
      [preserveAspectRatio] { fill: yellow; stroke: black; }
  </style>
  <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
    <path
  d="M50,10 A40,40,1,1,1,50,90 A40,40,1,1,1,50,10 M30,40 Q36,35,42,40 M58,40 Q64,35,70,40 M30,60 Q50,75,70,60 Q50,75,30,60"
/>
  </svg>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="-1 -1 202 40" xmlns="http://www.w3.org/2000/svg"><style>[preserveAspectRatio]{fill:#ff0;stroke:#000}</style><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"><path d="M50 10a40 40 1 110 80 40 40 1 110-80m-20 30q6-5 12 0m16 0q6-5 12 0m-40 20q20 15 40 0-20 15-40 0"/></svg></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 202 40">
  <style>
      [preserveAspectRatio] { fill: yellow; stroke: black; }
  </style>
  <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
    <path d="M50,10 A40,40,1,1,1,50,90 A40,40,1,1,1,50,10 M30,40 Q36,35,42,40 M58,40 Q64,35,70,40 M30,60 Q50,75,70,60 Q50,75,30,60"/>
  </svg>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 202 40">
  <style>
      [preserveAspectRatio] { fill: yellow; stroke: black; }
  </style>
  <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
    <path d="M50,10 A40,40,1,1,1,50,90 A40,40,1,1,1,50,10 M30,40 Q36,35,42,40 M58,40 Q64,35,70,40 M30,60 Q50,75,70,60 Q50,75,30,60"/>
  </svg>
</svg>

```
