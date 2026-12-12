## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] open[88,91|89,90] text[91,100] attr[107,117|119,129|118,119|129,130]" attr[131,136|138,141|137,138|141,142]" attr[143,149|151,154|150,151|154,155]" open[100,157|101,106|155,156]/ text[157,166] attr[173,183|185,195|184,185|195,196]" attr[197,202|204,207|203,204|207,208]" attr[209,215|217,220|216,217|220,221]" open[166,223|167,172|221,222]/ text[223,232] attr[239,249|251,261|250,251|261,262]" attr[263,268|270,273|269,270|273,274]" attr[275,281|283,286|282,283|286,287]" open[232,289|233,238|287,288]/ text[289,298] attr[305,315|317,327|316,317|327,328]" attr[329,334|336,339|335,336|339,340]" attr[341,347|349,352|348,349|352,353]" open[298,355|299,304|353,354]/ text[355,360] close[360,364|362,363] text[364,365] close[365,371|367,370] text[371,372] end=372
```

## parses: tree

```
Document[0,372]
  childNodes: Element[0,371] name="svg" name[1,4] content[83,365] startTag[0,83] endTag[365,371]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,364] name="g" name[89,90] content[91,360] startTag[88,91] endTag[360,364]
      childNodes[0]: Text[91,100] value="\n        "
      childNodes[1]: Element[100,157] name="image" selfClosing name[101,106] content[157,157] startTag[100,157]
        attributes[0]: Attribute[107,130] name="xlink:href" value="raster.jpg" name[107,117] value[119,129]
        attributes[1]: Attribute[131,142] name="width" value="100" name[131,136] value[138,141]
        attributes[2]: Attribute[143,155] name="height" value="100" name[143,149] value[151,154]
      childNodes[2]: Text[157,166] value="\n        "
      childNodes[3]: Element[166,223] name="image" selfClosing name[167,172] content[223,223] startTag[166,223]
        attributes[0]: Attribute[173,196] name="xlink:href" value="raster.png" name[173,183] value[185,195]
        attributes[1]: Attribute[197,208] name="width" value="100" name[197,202] value[204,207]
        attributes[2]: Attribute[209,221] name="height" value="100" name[209,215] value[217,220]
      childNodes[4]: Text[223,232] value="\n        "
      childNodes[5]: Element[232,289] name="image" selfClosing name[233,238] content[289,289] startTag[232,289]
        attributes[0]: Attribute[239,262] name="xlink:href" value="raster.gif" name[239,249] value[251,261]
        attributes[1]: Attribute[263,274] name="width" value="100" name[263,268] value[270,273]
        attributes[2]: Attribute[275,287] name="height" value="100" name[275,281] value[283,286]
      childNodes[6]: Text[289,298] value="\n        "
      childNodes[7]: Element[298,355] name="image" selfClosing name[299,304] content[355,355] startTag[298,355]
        attributes[0]: Attribute[305,328] name="xlink:href" value="raster.svg" name[305,315] value[317,327]
        attributes[1]: Attribute[329,340] name="width" value="100" name[329,334] value[336,339]
        attributes[2]: Attribute[341,353] name="height" value="100" name[341,347] value[349,352]
      childNodes[8]: Text[355,360] value="\n    "
    childNodes[2]: Text[364,365] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
    <g>
        <image xlink:href="raster.jpg" width="100" height="100"/>
        <image xlink:href="raster.png" width="100" height="100"/>
        <image xlink:href="raster.gif" width="100" height="100"/>
        <image xlink:href="raster.svg" width="100" height="100"/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><image height="100" width="100" xlink:href="raster.jpg"/><image height="100" width="100" xlink:href="raster.png"/><image height="100" width="100" xlink:href="raster.gif"/><image height="100" width="100" xlink:href="raster.svg"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g>
        <image xlink:href="raster.jpg" width="100" height="100"/>
        <image xlink:href="raster.png" width="100" height="100"/>
        <image xlink:href="raster.gif" width="100" height="100"/>
        <image xlink:href="raster.svg" width="100" height="100"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g>
        <image xlink:href="raster.jpg" width="100" height="100"/>
        <image xlink:href="raster.png" width="100" height="100"/>
        <image xlink:href="raster.gif" width="100" height="100"/>
        <image xlink:href="raster.svg" width="100" height="100"/>
    </g>
</svg>

```
