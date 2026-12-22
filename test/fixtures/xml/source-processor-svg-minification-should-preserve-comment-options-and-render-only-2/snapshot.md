## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,50|41,49] attr[56,61|63,91|62,63|91,92]" attr[93,96|98,102|97,98|102,103]" attr[104,108|110,116|109,110|116,117]" open[50,119|51,55|117,118]/ close[119,130|121,129] comment[130,141|134,138|130,134]<!-- open[141,148|142,147] text[148,163] close[163,171|165,170] close[171,177|173,176] end=177
```

## parses: tree

```
Document[0,177]
  childNodes: Element[0,177] name="svg" name[1,4] content[40,171] startTag[0,40] endTag[171,177]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,130] name="metadata" name[41,49] content[50,119] startTag[40,50] endTag[119,130]
      childNodes: Element[50,119] name="link" selfClosing name[51,55] content[119,119] startTag[50,119]
        attributes[0]: Attribute[56,92] name="xmlns" value="http://www.w3.org/1999/xhtml" name[56,61] value[63,91]
        attributes[1]: Attribute[93,103] name="rel" value="help" name[93,96] value[98,102]
        attributes[2]: Attribute[104,117] name="href" value="a.html" name[104,108] value[110,116]
    childNodes[1]: Comment[130,141] value="keep"
    childNodes[2]: Element[141,171] name="style" name[142,147] content[148,163] startTag[141,148] endTag[163,171]
      childNodes: Text[148,163] value="g { fill: red }"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><link xmlns="http://www.w3.org/1999/xhtml" rel="help" href="a.html"/></metadata><!--keep--><style>g { fill: red }</style></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata><link xmlns="http://www.w3.org/1999/xhtml" rel="help" href="a.html"/></metadata><style>g { fill: red }</style></svg>
```

## prints {"xml":true,"mode":"minify","removeSvgMetadata":true,"transforms":{"comments":"all"},"renderEmbeddedSource":{"name":"answers","options":{"css":"g{fill:red}"}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><!--keep--><style>g{fill:red}</style></svg>
```

## prints {"xml":true,"mode":"minify","removeSvgMetadata":true,"transforms":{"comments":"all"},"renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><!--keep--><style>g { fill: red }</style></svg>
```

## prints {"xml":true,"mode":"minify","removeSvgMetadata":true,"transforms":{"comments":"all"},"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"g { fill: red }"
```
