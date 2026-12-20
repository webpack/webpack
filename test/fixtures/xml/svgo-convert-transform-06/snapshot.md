## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,65] attr[71,72|74,76|73,74|76,77]" attr[78,87|89,116|88,89|116,117]" open[65,118|66,70] text[118,121] close[121,128|123,127] text[128,131] attr[137,138|140,142|139,140|142,143]" attr[144,153|155,180|154,155|180,181]" open[131,182|132,136] text[182,185] close[185,192|187,191] text[192,195] attr[201,202|204,206|203,204|206,207]" attr[208,217|219,305|218,219|305,306]" open[195,307|196,200] text[307,310] close[310,317|312,316] text[317,320] attr[326,327|329,332|328,329|332,333]" attr[334,343|345,378|344,345|378,379]" open[320,380|321,325] text[380,383] close[383,390|385,389] text[390,391] close[391,397|393,396] text[397,398] end=398
```

## parses: tree

```
Document[0,398]
  childNodes: Element[0,397] name="svg" name[1,4] content[62,391] startTag[0,62] endTag[391,397]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 256 256" name[40,47] value[49,60]
    childNodes[0]: Text[62,65] value="\n  "
    childNodes[1]: Element[65,128] name="text" name[66,70] content[118,121] startTag[65,118] endTag[121,128]
      attributes[0]: Attribute[71,77] name="y" value="32" name[71,72] value[74,76]
      attributes[1]: Attribute[78,117] name="transform" value="matrix(1.0000002 0 0 1 0 0)" name[78,87] value[89,116]
      childNodes: Text[118,121] value="uwu"
    childNodes[2]: Text[128,131] value="\n  "
    childNodes[3]: Element[131,192] name="text" name[132,136] content[182,185] startTag[131,182] endTag[185,192]
      attributes[0]: Attribute[137,143] name="y" value="64" name[137,138] value[140,142]
      attributes[1]: Attribute[144,181] name="transform" value="matrix(1 0 0 1 0.00002 0)" name[144,153] value[155,180]
      childNodes: Text[182,185] value="uwu"
    childNodes[4]: Text[192,195] value="\n  "
    childNodes[5]: Element[195,317] name="text" name[196,200] content[307,310] startTag[195,307] endTag[310,317]
      attributes[0]: Attribute[201,207] name="y" value="96" name[201,202] value[204,206]
      attributes[1]: Attribute[208,306] name="transform" value="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)" name[208,217] value[219,305]
      childNodes: Text[307,310] value="uwu"
    childNodes[6]: Text[317,320] value="\n  "
    childNodes[7]: Element[320,390] name="text" name[321,325] content[380,383] startTag[320,380] endTag[383,390]
      attributes[0]: Attribute[326,333] name="y" value="128" name[326,327] value[329,332]
      attributes[1]: Attribute[334,379] name="transform" value="matrix(1.0000002 0 0 1 0.00002 0)" name[334,343] value[345,378]
      childNodes: Text[380,383] value="uwu"
    childNodes[8]: Text[390,391] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <text y="32" transform="matrix(1.0000002 0 0 1 0 0)">uwu</text>
  <text y="64" transform="matrix(1 0 0 1 0.00002 0)">uwu</text>
  <text
  y="96"
  transform="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)"
>uwu</text>
  <text y="128" transform="matrix(1.0000002 0 0 1 0.00002 0)">uwu</text>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"><text transform="scale(1.0000002 1)" y="32">uwu</text><text transform="translate(.00002)" y="64">uwu</text><text transform="matrix(.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 .9999999847691 0 0)" y="96">uwu</text><text transform="matrix(1.0000002 0 0 1 .00002 0)" y="128">uwu</text></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <text y="32" transform="matrix(1.0000002 0 0 1 0 0)">uwu</text>
  <text y="64" transform="matrix(1 0 0 1 0.00002 0)">uwu</text>
  <text y="96" transform="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)">uwu</text>
  <text y="128" transform="matrix(1.0000002 0 0 1 0.00002 0)">uwu</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <text y="32" transform="matrix(1.0000002 0 0 1 0 0)">uwu</text>
  <text y="64" transform="matrix(1 0 0 1 0.00002 0)">uwu</text>
  <text y="96" transform="matrix(0.9999999847691 1.745329243133368e-4 -1.745329243133368e-4 0.9999999847691 0 0)">uwu</text>
  <text y="128" transform="matrix(1.0000002 0 0 1 0.00002 0)">uwu</text>
</svg>

```
