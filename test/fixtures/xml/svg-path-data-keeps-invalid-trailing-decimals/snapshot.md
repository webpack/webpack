## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[71,72|74,94|73,74|94,95]" attr[96,100|102,105|101,102|105,106]" open[65,108|66,70|106,107]/ text[108,111] attr[117,118|120,138|119,120|138,139]" attr[140,144|146,150|145,146|150,151]" open[111,153|112,116|151,152]/ text[153,156] attr[162,163|165,184|164,165|184,185]" attr[186,190|192,198|191,192|198,199]" open[156,201|157,161|199,200]/ text[201,204] attr[210,211|213,232|212,213|232,233]" attr[234,238|240,245|239,240|245,246]" open[204,248|205,209|246,247]/ text[248,251] attr[257,258|260,276|259,260|276,277]" attr[278,282|284,290|283,284|290,291]" open[251,293|252,256|291,292]/ text[293,294] close[294,300|296,299] text[300,301] end=301
```

## parses: tree

```
Document[0,301]
  childNodes: Element[0,300] name="svg" name[1,4] content[62,294] startTag[0,62] endTag[294,300]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 100 100" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,108] name="path" selfClosing name[66,70] content[108,108] startTag[65,108]
      attributes[0]: Attribute[71,95] name="d" value="M10. 10L40 10L40 40z" name[71,72] value[74,94]
      attributes[1]: Attribute[96,106] name="fill" value="red" name[96,100] value[102,105]
    childNodes[2]: Text[108,111] value="\n  "
    childNodes[3]: Element[111,153] name="path" selfClosing name[112,116] content[153,153] startTag[111,153]
      attributes[0]: Attribute[117,139] name="d" value="M10 55H40. V85H10z" name[117,118] value[120,138]
      attributes[1]: Attribute[140,151] name="fill" value="blue" name[140,144] value[146,150]
    childNodes[4]: Text[153,156] value="\n  "
    childNodes[5]: Element[156,201] name="path" selfClosing name[157,161] content[201,201] startTag[156,201]
      attributes[0]: Attribute[162,185] name="d" value="M55 10H85.e0V40H55z" name[162,163] value[165,184]
      attributes[1]: Attribute[186,199] name="fill" value="purple" name[186,190] value[192,198]
    childNodes[6]: Text[201,204] value="\n  "
    childNodes[7]: Element[204,248] name="path" selfClosing name[205,209] content[248,248] startTag[204,248]
      attributes[0]: Attribute[210,233] name="d" value="M55 55H8.5e1V85H55z" name[210,211] value[213,232]
      attributes[1]: Attribute[234,246] name="fill" value="green" name[234,238] value[240,245]
    childNodes[8]: Text[248,251] value="\n  "
    childNodes[9]: Element[251,293] name="path" selfClosing name[252,256] content[293,293] startTag[251,293]
      attributes[0]: Attribute[257,277] name="d" value="M55.0.5H85V5H55z" name[257,258] value[260,276]
      attributes[1]: Attribute[278,291] name="fill" value="orange" name[278,282] value[284,290]
    childNodes[10]: Text[293,294] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M10. 10L40 10L40 40z" fill="red"/>
  <path d="M10 55H40. V85H10z" fill="blue"/>
  <path d="M55 10H85.e0V40H55z" fill="purple"/>
  <path d="M55 55H8.5e1V85H55z" fill="green"/>
  <path d="M55.0.5H85V5H55z" fill="orange"/>
</svg>
```

## prints {"mode":"minify","shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M10. 10L40 10L40 40z" fill="red"/>
  <path d="M10 55H40. V85H10z" fill="blue"/>
  <path d="M55 10H85.e0V40H55z" fill="purple"/>
  <path d="M55 55H85V85H55" fill="green"/>
  <path d="M55 .5H85V5H55" fill="orange"/>
</svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"svgPrecision":2}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M10. 10L40 10L40 40z" fill="red"/>
  <path d="M10 55H40. V85H10z" fill="blue"/>
  <path d="M55 10H85.e0V40H55z" fill="purple"/>
  <path d="m55 55h30v30H55" fill="green"/>
  <path d="m55 .5h30V5H55" fill="orange"/>
</svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M10. 10L40 10L40 40z" fill="red"/>
  <path d="M10 55H40. V85H10z" fill="blue"/>
  <path d="M55 10H85.e0V40H55z" fill="purple"/>
  <path d="M55 55H85V85H55" fill="green"/>
  <path d="M55 .5H85V5H55" fill="orange"/>
</svg>
```

## prints {"mode":"minify","shortenSvgPathData":true,"removeOffCanvasSvgPaths":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M10. 10L40 10L40 40z" fill="red"/>
  <path d="M10 55H40. V85H10z" fill="blue"/>
  <path d="M55 10H85.e0V40H55z" fill="purple"/>
  <path d="M55 55H85V85H55" fill="green"/>
  <path d="M55 .5H85V5H55" fill="orange"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M10. 10L40 10L40 40z" fill="red"/>
  <path d="M10 55H40. V85H10z" fill="blue"/>
  <path d="M55 10H85.e0V40H55z" fill="purple"/>
  <path d="M55 55H8.5e1V85H55z" fill="green"/>
  <path d="M55.0.5H85V5H55z" fill="orange"/>
</svg>

```
