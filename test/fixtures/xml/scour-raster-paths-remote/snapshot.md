## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,90|93,121|92,93|121,122]" attr[123,128|130,133|129,130|133,134]" attr[135,141|143,146|142,143|146,147]" open[39,148|40,43] text[148,150] open[150,153|151,152] text[153,156] attr[162,163|165,167|164,165|167,168]" attr[169,170|172,174|171,172|174,175]" open[156,176|157,161] text[176,195] close[195,202|197,201] text[202,205] attr[212,213|215,217|214,215|217,218]" attr[219,220|222,224|221,222|224,225]" attr[226,231|233,236|232,233|236,237]" attr[238,244|246,248|245,246|248,249]" attr[250,260|262,342|261,262|342,343]" open[205,345|206,211|343,344]/ text[345,348] attr[355,356|358,360|357,358|360,361]" attr[362,363|365,367|364,365|367,368]" attr[369,374|376,379|375,376|379,380]" attr[381,387|389,391|388,389|391,392]" attr[393,403|405,486|404,405|486,487]" open[348,489|349,354|487,488]/ text[489,491] close[491,495|493,494] text[495,496] close[496,502|498,501] end=502
```

## parses: tree

```
Document[0,502]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,502] name="svg" name[40,43] content[148,496] startTag[39,148] endTag[496,502]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,122] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[79,90] value[93,121]
    attributes[2]: Attribute[123,134] name="width" value="170" name[123,128] value[130,133]
    attributes[3]: Attribute[135,147] name="height" value="270" name[135,141] value[143,146]
    childNodes[0]: Text[148,150] value="\n "
    childNodes[1]: Element[150,495] name="g" name[151,152] content[153,491] startTag[150,153] endTag[491,495]
      childNodes[0]: Text[153,156] value="\n  "
      childNodes[1]: Element[156,202] name="text" name[157,161] content[176,195] startTag[156,176] endTag[195,202]
        attributes[0]: Attribute[162,168] name="x" value="10" name[162,163] value[165,167]
        attributes[1]: Attribute[169,175] name="y" value="20" name[169,170] value[172,174]
        childNodes: Text[176,195] value="Files from internet"
      childNodes[2]: Text[202,205] value="\n  "
      childNodes[3]: Element[205,345] name="image" selfClosing name[206,211] content[345,345] startTag[205,345]
        attributes[0]: Attribute[212,218] name="x" value="10" name[212,213] value[215,217]
        attributes[1]: Attribute[219,225] name="y" value="30" name[219,220] value[222,224]
        attributes[2]: Attribute[226,237] name="width" value="150" name[226,231] value[233,236]
        attributes[3]: Attribute[238,249] name="height" value="50" name[238,244] value[246,248]
        attributes[4]: Attribute[250,343] name="xlink:href" value="http://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png" name[250,260] value[262,342]
      childNodes[4]: Text[345,348] value="\n  "
      childNodes[5]: Element[348,489] name="image" selfClosing name[349,354] content[489,489] startTag[348,489]
        attributes[0]: Attribute[355,361] name="x" value="10" name[355,356] value[358,360]
        attributes[1]: Attribute[362,368] name="y" value="90" name[362,363] value[365,367]
        attributes[2]: Attribute[369,380] name="width" value="150" name[369,374] value[376,379]
        attributes[3]: Attribute[381,392] name="height" value="50" name[381,387] value[389,391]
        attributes[4]: Attribute[393,487] name="xlink:href" value="https://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png" name[393,403] value[405,486]
      childNodes[6]: Text[489,491] value="\n "
    childNodes[2]: Text[495,496] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink"
  width="170" height="270"
>
 <g>
  <text x="10" y="20">Files from internet</text>
  <image
  x="10" y="30" width="150" height="50"
  xlink:href="http://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"
/>
  <image
  x="10" y="90" width="150" height="50"
  xlink:href="https://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"
/>
 </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="170" height="270">
 <g>
  <text x="10" y="20">Files from internet</text>
  <image x="10" y="30" width="150" height="50" xlink:href="http://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="https://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/>
 </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="270" width="170" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><text x="10" y="20">Files from internet</text><image height="50" width="150" x="10" y="30" xlink:href="http://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/><image height="50" width="150" x="10" y="90" xlink:href="https://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="170" height="270">
 <g>
  <text x="10" y="20">Files from internet</text>
  <image x="10" y="30" width="150" height="50" xlink:href="http://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="https://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/>
 </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink" width="170" height="270">
 <g>
  <text x="10" y="20">Files from internet</text>
  <image x="10" y="30" width="150" height="50" xlink:href="http://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/>
  <image x="10" y="90" width="150" height="50" xlink:href="https://raw.githubusercontent.com/scour-project/scour/master/unittests/raster.png"/>
 </g>
</svg>
```
