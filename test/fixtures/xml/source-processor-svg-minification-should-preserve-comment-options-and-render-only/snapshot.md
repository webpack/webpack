## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,50|41,49] open[50,57|51,56] text[57,63] close[63,71|65,70] close[71,82|73,81] comment[82,93|86,90|82,86]<!-- open[93,100|94,99] text[100,115] close[115,123|117,122] close[123,129|125,128] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,129] name="svg" name[1,4] content[40,123] startTag[0,40] endTag[123,129]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,82] name="metadata" name[41,49] content[50,71] startTag[40,50] endTag[71,82]
      childNodes: Element[50,71] name="style" name[51,56] content[57,63] startTag[50,57] endTag[63,71]
        childNodes: Text[57,63] value="drop{}"
    childNodes[1]: Comment[82,93] value="keep"
    childNodes[2]: Element[93,123] name="style" name[94,99] content[100,115] startTag[93,100] endTag[115,123]
      childNodes: Text[100,115] value="g { fill: red }"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><style>drop{}</style></metadata><!--keep--><style>g { fill: red }</style></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><style>drop{}</style></metadata><style>g { fill: red }</style></svg>
```

## prints {"xml":true,"mode":"minify","removeSvgMetadata":true,"transforms":{"comments":"all"},"renderEmbeddedSource":{"name":"answers","options":{"css":"g{fill:red}"}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><style>g{fill:red}</style></metadata><!--keep--><style>g{fill:red}</style></svg>
```

## prints {"xml":true,"mode":"minify","removeSvgMetadata":true,"transforms":{"comments":"all"},"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"drop{}" css/embedded-stylesheet:"g { fill: red }"
```
