## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,120] open[120,131|121,129|129,130]/ text[131,132] close[132,138|134,137] end=138
```

## parses: tree

```
Document[0,138]
  childNodes: Element[0,138] name="svg" name[1,4] content[40,132] startTag[0,40] endTag[132,138]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,120] value="<<<<<<<<<<<<<<<<<<<<"
    childNodes[1]: Element[120,131] name="metadata" selfClosing name[121,129] content[131,131] startTag[120,131]
    childNodes[2]: Text[131,132] value="b"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<metadata/>b</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<]]><metadata/>b</svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><![CDATA[<<<<<<<<<<<<<<<<<<<<b]]></svg>
```
