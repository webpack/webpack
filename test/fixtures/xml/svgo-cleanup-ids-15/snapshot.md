## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] attr[118,120|122,128|121,122|128,129]" attr[130,134|136,139|135,136|139,140]" attr[141,143|145,147|144,145|147,148]" attr[149,151|153,155|152,153|155,156]" attr[157,158|160,162|159,160|162,163]" open[110,165|111,117|163,164]/ text[165,170] attr[176,178|180,184|179,180|184,185]" attr[186,190|192,196|191,192|196,197]" attr[198,199|201,204|200,201|204,205]" attr[206,207|209,211|208,209|211,212]" attr[213,218|220,223|219,220|223,224]" attr[225,231|233,236|232,233|236,237]" open[170,239|171,175|237,238]/ text[239,244] attr[250,252|254,267|253,254|267,268]" attr[269,276|278,289|277,278|289,290]" open[244,292|245,249|290,291]/ text[292,297] attr[303,305|307,318|306,307|318,319]" attr[320,327|329,342|328,329|342,343]" open[297,345|298,302|343,344]/ text[345,346] close[346,352|348,351] text[352,353] end=353
```

## parses: tree

```
Document[0,353]
  childNodes: Element[0,352] name="svg" name[1,4] content[105,346] startTag[0,105] endTag[346,352]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 230 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,165] name="circle" selfClosing name[111,117] content[165,165] startTag[110,165]
      attributes[0]: Attribute[118,129] name="id" value="circle" name[118,120] value[122,128]
      attributes[1]: Attribute[130,140] name="fill" value="red" name[130,134] value[136,139]
      attributes[2]: Attribute[141,148] name="cx" value="60" name[141,143] value[145,147]
      attributes[3]: Attribute[149,156] name="cy" value="60" name[149,151] value[153,155]
      attributes[4]: Attribute[157,163] name="r" value="50" name[157,158] value[160,162]
    childNodes[2]: Text[165,170] value="\n    "
    childNodes[3]: Element[170,239] name="rect" selfClosing name[171,175] content[239,239] startTag[170,239]
      attributes[0]: Attribute[176,185] name="id" value="rect" name[176,178] value[180,184]
      attributes[1]: Attribute[186,197] name="fill" value="blue" name[186,190] value[192,196]
      attributes[2]: Attribute[198,205] name="x" value="120" name[198,199] value[201,204]
      attributes[3]: Attribute[206,212] name="y" value="10" name[206,207] value[209,211]
      attributes[4]: Attribute[213,224] name="width" value="100" name[213,218] value[220,223]
      attributes[5]: Attribute[225,237] name="height" value="100" name[225,231] value[233,236]
    childNodes[4]: Text[239,244] value="\n    "
    childNodes[5]: Element[244,292] name="view" selfClosing name[245,249] content[292,292] startTag[244,292]
      attributes[0]: Attribute[250,268] name="id" value="circle-suffix" name[250,252] value[254,267]
      attributes[1]: Attribute[269,290] name="viewBox" value="0 0 120 120" name[269,276] value[278,289]
    childNodes[6]: Text[292,297] value="\n    "
    childNodes[7]: Element[297,345] name="view" selfClosing name[298,302] content[345,345] startTag[297,345]
      attributes[0]: Attribute[303,319] name="id" value="rect-suffix" name[303,305] value[307,318]
      attributes[1]: Attribute[320,343] name="viewBox" value="110 0 120 120" name[320,327] value[329,342]
    childNodes[8]: Text[345,346] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 230 120"
>
    <circle id="circle" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="circle-suffix" viewBox="0 0 120 120"/>
    <view id="rect-suffix" viewBox="110 0 120 120"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg viewBox="0 0 230 120" xmlns="http://www.w3.org/2000/svg"><circle id="circle" fill="red" cx="60" cy="60" r="50"/><path id="rect" fill="blue" d="M120 10H220V110H120z"/><view id="circle-suffix" viewBox="0 0 120 120"/><view id="rect-suffix" viewBox="110 0 120 120"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <circle id="circle" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="circle-suffix" viewBox="0 0 120 120"/>
    <view id="rect-suffix" viewBox="110 0 120 120"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <circle id="circle" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="circle-suffix" viewBox="0 0 120 120"/>
    <view id="rect-suffix" viewBox="110 0 120 120"/>
</svg>

```
